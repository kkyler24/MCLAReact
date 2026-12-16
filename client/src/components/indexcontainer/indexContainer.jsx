import React, { Component } from "react";
import TextScrambler from "../../../../src/components/Scramble.jsx";
import "../indexcontainer/indexC.css";


const BorderStyle = {
  border: "transparent",
};
class IndexContainer extends Component {
  render() {
    return (
      <div id="morse-code">
        <h1 id="scrabble" className="text">
          <TextScrambler text="MORSE CODE LEARNING ACADEMY" />
        </h1>
        <p id="cardText" className="mx-auto">
          Where unconventional learning is our specialty
        </p>
      </div>
  );
  }
}

export default IndexContainer;
