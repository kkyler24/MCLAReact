// X pads short Morse codes to four symbols. Each side reads only its own marks.
const shapes = { ".": "circle", "_": "dash", X: "square" };
const glyphs = { ".": "•", "_": "—", X: "□" };
const names = { ".": "dot", "_": "dash", X: "space" };
const cells = Array.from(document.querySelectorAll("[data-cell]"));
const marks = Array(cells.length).fill(null);
// Rows read left to right; columns and diagonals read from top to bottom.
const lines = [
  [0, 1, 2, 3], [4, 5, 6, 7], [8, 9, 10, 11], [12, 13, 14, 15],
  [0, 4, 8, 12], [1, 5, 9, 13], [2, 6, 10, 14], [3, 7, 11, 15],
  [0, 5, 10, 15], [3, 6, 9, 12]
];
const sides = {
  player: { letters: document.getElementById("collectionbox"), codes: document.getElementById("displayBox"), score: document.getElementById("player-score"), progress: [] },
  computer: { letters: document.getElementById("computer-letters"), codes: document.getElementById("computer-codes"), score: document.getElementById("computer-score"), progress: [] }
};
const status = document.getElementById("letter-status");
const clearButton = document.getElementById("clear-board");
const againButton = document.getElementById("play-again");
const boardFullDialog = document.getElementById("board-full");
const freshBoardButton = document.getElementById("fresh-board");
let boardResetTimer = null;

const resultDialog = document.getElementById("round-result");
const resultReplay = document.getElementById("result-replay");
const resultDismiss = document.getElementById("result-dismiss");
const controls = Object.entries(shapes).map(([symbol, shape]) => [symbol, document.getElementById(shape + "Button")]);
const markClasses = Object.values(shapes).flatMap((shape) => [shape, shape + "P"]);
function previewLine(side) {
  const plans = plansFor(side);
  const bestPlan = plans.reduce((best, plan) => !best || plan.moves.length < best.moves.length ? plan : best, null);
  let line = bestPlan?.line;
  if (!line) {
    // Show an unblocked attempt, even if its shapes don't yet match a target code.
    let bestCount = 0;
    for (const candidate of lines) {
      if (candidate.some((index) => marks[index] && marks[index].side !== side)) continue;
      const count = candidate.filter((index) => marks[index]?.side === side).length;
      if (count > bestCount) {
        line = candidate;
        bestCount = count;
      }
    }
  }
  const code = (line ?? []).map((index) => marks[index]?.side === side ? marks[index].symbol : "").join("");
  return { code: formatCode(code) || "None yet", count: code.length };
}
const formatCode = (code) => Array.from(code, (symbol) => glyphs[symbol]).join("");
let targetWord;
let selectedSymbol = ".";
let winner = null;
let lastScore = null;
const scorePanel = document.getElementById("letter-confirmation");
const scoreDetail = document.getElementById("earned-letter-detail");
const nextLetter = document.getElementById("next-letter");
const strikeOverlay = document.getElementById("scoring-strike");
const strikeLines = strikeOverlay.querySelectorAll("line");

const playerColor = document.getElementById("player-color");
playerColor.addEventListener("change", () => {
  if (["blue", "purple", "green"].includes(playerColor.value)) {
    document.getElementById("bG").dataset.playerColor = playerColor.value;
  }
});

for (const [symbol, button] of controls) {
  button.addEventListener("click", () => {
    selectedSymbol = symbol;
    for (const [choice, control] of controls) control.setAttribute("aria-pressed", String(choice === symbol));
  });
}

function render() {
  cells.forEach((cell, i) => {
    const mark = marks[i];
    cell.classList.remove(...markClasses);
    if (mark) cell.classList.add(shapes[mark.symbol] + (mark.side === "player" ? "P" : ""));
    const label = mark ? (mark.side === "player" ? "your " : "computer ") + names[mark.symbol] : "empty";
    cell.setAttribute("aria-label", "Row " + (1 + Math.floor(i / 4)) + ", column " + (1 + i % 4) + ", " + label);
    cell.classList.toggle("scoring-cell", Boolean(lastScore?.line.includes(i)));
    cell.disabled = Boolean(lastScore || winner);
  });
  const playerLine = previewLine("player");
  document.getElementById("current-code").textContent = playerLine.code;
  document.getElementById("code-count").textContent = "(" + playerLine.count + " of 4)";
  document.getElementById("computer-code").textContent = previewLine("computer").code;
  clearButton.disabled = Boolean(lastScore || winner);
  againButton.hidden = !winner;
  scorePanel.hidden = !lastScore || Boolean(winner);
  for (const [, control] of controls) control.disabled = Boolean(lastScore || winner);
}

// Pass the latest score only when a letter is earned, so older tiles don't animate again.
function renderProgress(score = null) {
  for (const side of Object.values(sides)) {
    side.score.textContent = side.progress.filter(({ collected }) => collected).length + " / " + targetWord.length;
    side.letters.replaceChildren(...side.progress.map(({ letter, collected }) => {
      const tile = document.createElement("span");
      tile.className = "letter-tile";
      tile.textContent = collected ? letter.toUpperCase() : "–";
      tile.setAttribute("aria-label", collected ? letter.toUpperCase() : "Letter not yet collected");
      return tile;
    }));
    side.codes.replaceChildren(...side.progress.map(({ code, collected }, index) => {
      const tile = document.createElement("span");
      tile.className = collected ? "code-tile code-collected" : "code-tile";
      if (score && side === sides[score.side] && index === score.index) tile.classList.add("code-just-collected");
      tile.textContent = formatCode(code) + (collected ? " ✓" : "");
      tile.setAttribute("aria-label", Array.from(code, (symbol) => names[symbol]).join(", ") + (collected ? ", matched" : ""));
      return tile;
    }));
  }
}

// A beginner plan must be a straight line using only one side's symbols.
function plansFor(side) {
  const codes = new Set(sides[side].progress.filter((entry) => !entry.collected).map((entry) => entry.code));
  const plans = [];
  for (const line of lines) {
    for (const code of codes) {
      if (!line.every((index, i) => !marks[index] ||
        (marks[index].side === side && marks[index].symbol === code[i]))) continue;
      plans.push({ line, moves: line.flatMap((index, i) => marks[index] ? [] : [{ index, symbol: code[i] }]) });
    }
  }
  return plans;
}

function computerMove() {
  const free = marks.flatMap((mark, index) => mark ? [] : [index]);
  if (!free.length) return;
  const playerThreats = new Set(plansFor("player").filter(({ moves }) => moves.length === 1).map(({ moves }) => moves[0].index));
  const candidates = new Map();
  for (const { moves } of plansFor("computer")) {
    for (const move of moves) {
      const key = move.index + ":" + move.symbol;
      const choice = candidates.get(key) || { ...move, paths: 0, remaining: 4 };
      choice.paths++;
      choice.remaining = Math.min(choice.remaining, moves.length);
      candidates.set(key, choice);
    }
  }
  if (!candidates.size) {
    // No red code can be completed here. Keep every mark and play an empty cell.
    const blockingSpots = free.filter((index) => playerThreats.has(index));
    const choices = blockingSpots.length ? blockingSpots : free;
    const index = choices[Math.floor(Math.random() * choices.length)];
    marks[index] = { side: "computer", symbol: "." };
    return index;
  }
  // Beginner difficulty: pursue its own code and only sometimes notice a block.
  const tryBlock = playerThreats.size > 0 && Math.random() < 0.35;
  let best = -Infinity;
  let tied = [];
  for (const move of candidates.values()) {
    const score = (move.remaining === 1 ? 100 : 0) + (tryBlock && playerThreats.has(move.index) ? 20 : 0) + (4 - move.remaining) * 6 + move.paths;
    if (score > best) {
      best = score;
      tied = [move];
    } else if (score === best) {
      tied.push(move);
    }
  }
  const { index, symbol } = tied[Math.floor(Math.random() * tied.length)];
  marks[index] = { side: "computer", symbol };
  return index;
}

function claimLetter(side, placedIndex) {
  // Beginner mode: only the newly placed mark can complete a score.
  // Every cell must belong to the claimant and match in board reading order.
  if (placedIndex === undefined) return null;
  for (const line of lines) {
    if (!line.includes(placedIndex) || !line.every((index) => marks[index]?.side === side)) continue;
    const code = line.map((index) => marks[index].symbol).join("");
    const match = sides[side].progress.find((entry) => !entry.collected && entry.code === code);
    if (!match) continue;
    match.collected = true;
    if (sides[side].progress.every(({ collected }) => collected)) winner = side;
    return { side, line, code, letter: match.letter.toUpperCase(), index: sides[side].progress.indexOf(match) };
  }
  return null;
}

// Future advanced mode could add stealing; beginner play never borrows a mark.
function lineName([first, second]) {
  switch (second - first) {
    case 1: return "row " + (1 + Math.floor(first / 4));
    case 4: return "column " + (1 + first % 4);
    case 5: return "diagonal from top left";
    default: return "diagonal from top right";
  }
}

function scoreMessage({ side, line, code, letter }) {
  const who = side === "player" ? "You collected " : "The computer collected ";
  return who + letter + " (" + formatCode(code) + ") on " + lineName(line) + ".";
}

// Draw from the first scoring square to the last, following the same direction as Morse reading.
function showBoardStrike(line) {
  const center = (index) => [index % 4 + 0.5, Math.floor(index / 4) + 0.5];
  const [x1, y1] = center(line[0]);
  const [x2, y2] = center(line[line.length - 1]);
  // Extend slightly past each center so the end marks are visibly crossed out, too.
  const pad = 0.24;
  const length = Math.hypot(x2 - x1, y2 - y1);
  const dx = pad * (x2 - x1) / length;
  const dy = pad * (y2 - y1) / length;
  for (const stroke of strikeLines) {
    stroke.setAttribute("x1", x1 - dx);
    stroke.setAttribute("y1", y1 - dy);
    stroke.setAttribute("x2", x2 + dx);
    stroke.setAttribute("y2", y2 + dy);
  }
  strikeOverlay.removeAttribute("hidden");
}

// Keep the scored board visible. The last letter still opens the win/loss dialog.
function showScore(score) {
  lastScore = score;
  renderProgress(score);
  showBoardStrike(score.line);
  if (winner) {
    finishRound();
    return;
  }
  scoreDetail.textContent = scoreMessage(score);
  status.textContent = scoreDetail.textContent + " Tap Next letter when you're ready.";
  render();
  nextLetter.focus({ preventScroll: true });
}

function finishRound() {
  render();
  const won = winner === "player";
  const title = won ? "You win!" : "You lose!";
  const word = targetWord.toUpperCase();
  const detail = won ? "You spelled " + word + " first." : "The computer spelled " + word + " first.";
  status.textContent = title + " " + detail;
  resultDialog.dataset.outcome = won ? "win" : "loss";
  document.getElementById("result-title").textContent = title;
  document.getElementById("result-detail").textContent = detail + " " + scoreMessage(lastScore);
  resultDialog.showModal();
}

// Clear the board and its strike, but keep both players' collected letters.
// Never call computerMove here: the player always opens a fresh board.
function startFreshBoard(message) {
  lastScore = null;
  strikeOverlay.setAttribute("hidden", "");
  document.querySelector(".code-just-collected")?.classList.remove("code-just-collected");
  marks.fill(null);
  render();
  status.textContent = message;
}

nextLetter.addEventListener("click", () => {
  if (!lastScore || winner) return;
  startFreshBoard("New board. Both sides keep their letters. You go first.");
  cells[0].focus({ preventScroll: true });
});

function completeBoardReset() {
  if (boardResetTimer === null) return;
  clearTimeout(boardResetTimer);
  boardResetTimer = null;
  if (boardFullDialog.open) boardFullDialog.close();
  startFreshBoard("No more moves on the last board. Board cleared. Both sides keep their letters. You go first.");
  cells[marks.findIndex((mark) => !mark)]?.focus({ preventScroll: true });
}

function showBoardFull() {
  if (boardResetTimer !== null) return;
  status.textContent = "No more moves! A fresh board is coming. Both sides keep their letters.";
  // Adjust this delay (in milliseconds) to change how long the full-board notice stays up.
  boardResetTimer = setTimeout(completeBoardReset, 4000);
  if (typeof boardFullDialog.showModal === "function") boardFullDialog.showModal();
}

freshBoardButton.addEventListener("click", completeBoardReset);
boardFullDialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  completeBoardReset();
});

cells.forEach((cell, index) => {
  cell.addEventListener("click", () => {
    if (winner || lastScore || boardResetTimer !== null) return;
    if (marks[index]?.side === "player") {
      // Repositioning your own mark is allowed; a replacement placement uses a turn.
      marks[index] = null;
      render();
      status.textContent = "Your shape was removed. Choose a shape and tap an empty square.";
      return;
    }
    if (marks[index]) {
      status.textContent = "That square belongs to the computer. Choose an empty one.";
      return;
    }
    marks[index] = { side: "player", symbol: selectedSymbol };
    const earned = claimLetter("player", index);
    if (earned) {
      showScore(earned);
      return;
    }
    const computerEarned = claimLetter("computer", computerMove());
    if (computerEarned) {
      showScore(computerEarned);
      return;
    }
    render();
    if (marks.every(Boolean)) {
      showBoardFull();
      return;
    }
    status.textContent = "Your turn. Build a straight line with your own shapes.";
  });
});

clearButton.addEventListener("click", () => {
  if (winner || lastScore || boardResetTimer !== null) return;
  startFreshBoard("Board cleared. Both sides keep their letters. You go first.");
});

// Replay starts a new word and removes the scoring line from the previous game.
function startGame() {
  strikeOverlay.setAttribute("hidden", "");
  const nextWords = secondGradeSW.filter((word) => word !== targetWord);
  targetWord = nextWords[Math.floor(Math.random() * nextWords.length)] ?? targetWord;
  for (const side of Object.values(sides)) {
    side.progress = Array.from(targetWord, (letter) => ({ letter, code: alphabetCode[letter], collected: false }));
  }
  marks.fill(null);
  winner = null;
  lastScore = null;
  selectedSymbol = ".";
  for (const [symbol, control] of controls) control.setAttribute("aria-pressed", String(symbol === selectedSymbol));
  renderProgress();
  render();
  status.textContent = "Your turn. Match a code in one straight line.";
}
function replay() {
  if (resultDialog.open) resultDialog.close();
  startGame();
  cells[0].focus();
}
againButton.addEventListener("click", replay);
resultReplay.addEventListener("click", replay);
resultDismiss.addEventListener("click", () => resultDialog.close());
resultDialog.addEventListener("close", () => {
  if (winner) againButton.focus();
});
startGame();
