import React from "react";
import morseBoard from "../pictures/gamepagepics/woodland/morse-board.svg";
import mathInvaders from "../pictures/gamepagepics/Math_Poster2.jpg";
import forest from "../pictures/gamepagepics/woodland/sunny-banner.webp";
import "./woodland-games.css";

const games = [
  {
    title: "Morse Code Tic-Tac-Toe",
    image: morseBoard,
    alt: "A four-by-four board with blue and red Morse dots and dashes",
    description: "Learn sight words with Morse code.",
    href: "./morse/index.html",
  },
  {
    title: "Math Invaders",
    image: mathInvaders,
    alt: "",
    description: "Practice addition in space.",
    href: "https://kkyler24.github.io/MathInvader/",
  },
];

const woodlandArt = import.meta.glob(
  "../pictures/gamepagepics/woodland/{ivy,branch}-*.svg",
  { eager: true, query: "?url", import: "default" },
);

export default function Games() {
  return (
    <div className="woodland-games">
      {Object.entries(woodlandArt).map(([path, url]) => {
        const detail = path.split("/").pop().replace(".svg", "");
        return <img key={path} className={`${detail.split("-")[0]} ${detail}`} src={url} alt="" aria-hidden="true" />;
      })}

      <header className="woodland-banner">
        <img className="forest" src={forest} alt="" />
        <h1>Learning Games</h1>
      </header>

      <ol className="list" role="list" aria-label="Learning games">
        {games.map(({ title, image, alt, description, href }, index) => (
          <li className="woodland-card" key={title}>
            <p className="num">Game {index + 1}</p>
            <h2>{title}</h2>
            <img className="thumb" src={image} alt={alt} />
            <p className="desc">{description}</p>
            <a className="play" href={href} aria-label={`Play ${title}`}>Play</a>
          </li>
        ))}
      </ol>

      <footer>
        <a href="https://www.linkedin.com/in/ky-k-a723b932/" aria-label="Contact Ky Kyler on LinkedIn">Contact Us</a>
      </footer>
    </div>
  );
}
