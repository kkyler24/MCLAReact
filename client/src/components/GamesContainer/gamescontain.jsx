import React from "react";
import "./gamesC.css";

import GameCards from "../GameCards/GameCards";
import Jumbo from "../Jumbotron/Jumbogamepage.jsx";
import SocialFooter from "../SocialFooter/SocialFooter.jsx";

function GamesContainer() {
  return (
    <>
      <Jumbo />
      <div id="gamePageBackground">
        <div className="card-body" id="GCard">
          <div className="text">
            <h2 className="GamesTitleC "></h2>
            <GameCards />
          </div>
        </div>
        <SocialFooter color="transparent" />
      </div>
    </>
  );
}

export default GamesContainer;

// import React, { Component } from "react";

// const BorderStyle = {
//   border: "transparent",

// export default IndexContainer;
