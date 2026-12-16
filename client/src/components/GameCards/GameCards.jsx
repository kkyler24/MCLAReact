import React from "react";
import Row from "../Row/Row";
import Col from "../Col/Col";
// import CardBack from "../../pictures/MathApics/geometrictechnology.jpg";
import "./GameCards.css";

// reactstrap components
// core components

function GameCards() {
  return (
    <>
      <div className="game-div">
        <Row>
          <Col size="md-4">
            <div className="text-center game-card card-morse">
              <h4 className="game-description">Tic Tac Toe</h4>

              <p className="game-description">Morse Code Alphabet learning</p>

              <div className="card-body">
                <a
                  href="./morse/index.html"
                  className="btn btn-secondary play-button"
                >
                  PLAY
                </a>
              </div>
            </div>
          </Col>
          <Col size="md-4">
            <div className="text-center game-card card-collector">
              <div className="card-body">
                <h4 className="game-description">Code Collector</h4>
                <p className="game-description">
                  Collect the morse code bits and race to the finish!
                </p>
              </div>
            </div>
          </Col>
          <Col size="md-4">
            <div className="text-center game-card card-math">
              <div className="card-body">
                <p className="game-description">Addition Space Shooter</p>
                <h4 className="game-description">Math Invaders</h4>
                <a
                  href="https://kkyler24.github.io/MathInvader/"
                  className="btn btn-secondary play-button"
                >
                  PLAY
                </a>
              </div>
            </div>
          </Col>
        </Row>
      </div>
    </>
  );
}

export default GameCards;

