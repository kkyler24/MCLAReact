import React, { Component } from "react";
import "./Footer.css";

function Footer() {
  return (
    <div id="footer">
      <header id="footerHeader" className=" mdl-layout__header--transparent">
        <div id="footerHeader-row">
          {/* <!-- Add spacer, to align navigation to the right --> */}
          {/* <div id="spacerFooter" className="mdl-layout-spacer"></div> */}
          <nav id="navigation">
            <a className=" footerClassLink mr-1" href="#/">
              Home
            </a>
            {/* <button className="btn-linkedin btn-linkedinfocus"> </button> */}
            <a className=" footerClassLink topRow" href="#/games">
              Games
            </a>

            <a className=" footerClassLink bottomRow" href="#/about">
              About Us
            </a>
          </nav>
        </div>
      </header>
    </div>
  );
}

export default Footer;
