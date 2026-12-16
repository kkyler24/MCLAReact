import React from 'react';
import { brand, morseGame } from '../brand.js';

const games = [
  { name: 'Morse Code Tic Tac Toe', art: '● ━ □', text: 'Match Morse codes to collect letters. Spell the word before the computer does.', url: morseGame },
  { name: 'Code Collector', art: '□ ● ━', text: 'A Unity racing prototype about collecting dots and dashes.', status: 'Prototype · not in this release' },
  { name: 'Math Invaders', art: '2 + 3', text: 'An arcade-style concept for practicing addition.', status: 'Prototype · not in this release' }
];

export default function Games() {
  return <section className="wrap content">
    <p className="eyebrow">{brand}</p>
    <h1>Games</h1>
    <p className="lead">Learn a pattern. Make a move. Build a word.</p>
    <div className="game-grid">{games.map((game) => <article className="game-card" key={game.name}>
      <div className="game-art" aria-hidden="true">{game.art}</div>
      <div className="game-copy">
        <h2>{game.name}</h2>
        <p>{game.text}</p>
        {game.url ? <a className="button" href={game.url}>Play Morse Code Tic Tac Toe</a> : <p className="status">{game.status}</p>}
      </div>
    </article>)}</div>
  </section>;
}
