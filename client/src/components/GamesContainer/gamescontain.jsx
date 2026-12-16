import React from "react";
import "./gamesC.css";
import GameCards from "../GameCards/GameCards";
import Jumbo from "../Jumbotron/Jumbogamepage.jsx";
import SocialFooter from "../SocialFooter/SocialFooter.jsx";

export default function GamesContainer() {
  return (
    <>
      <Jumbo />
      <div id="gamePageBackground">
        <div id="GCard"><GameCards /></div>
        <SocialFooter />
      </div>
    </>
  );
}
