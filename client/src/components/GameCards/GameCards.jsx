import React from "react";
import morseImage from "../../pictures/gamepagepics/tictactoe2.png";
import collectorImage from "../../pictures/gamepagepics/code_collector2.JPG";
import mathImage from "../../pictures/gamepagepics/Math_Poster2.jpg";
import "./GameCards.css";

const games = [
  { title: "Morse Code Tic-Tac-Toe", image: morseImage, description: "Learn the alphabet with Morse code.", href: "./morse/index.html" },
  { title: "Code Collector", image: collectorImage, description: "Collect Morse code and race to the finish!" },
  { title: "Math Invaders", image: mathImage, description: "Practice addition in space.", href: "https://kkyler24.github.io/MathInvader/" },
];

export default function GameCards() {
  return (
    <ol className="game-list" role="list" aria-label="Learning games">
      {games.map(({ title, image, description, href }, index) => (
        <li className="game-card" key={title}>
          <p className="game-number">Game {index + 1}</p>
          <h2 className="game-name">{title}</h2>
          <img className="game-art" src={image} alt="" />
          <p className="game-description">{description}</p>
          {href && <a className="btn btn-secondary play-button" href={href} aria-label={`Play ${title}`}>Play</a>}
        </li>
      ))}
    </ol>
  );
}
