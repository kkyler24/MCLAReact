import React from "react";
import "./AboutJumbo.css";

function AboutJumbo() {
  return (
    <>
      <div className="page-header page-header-small">
        <div id="backgroundImage" className="page-header-image "></div>
        <div className="content-centerAU">
          <div className="containerJumbo">
            <h1 className="titleJB">
              What makes us unique
            </h1>
            <div className="text-centerAU">
              <span className="btn btn-info btn-icon btn-round" aria-hidden="true"
              >
                <i className="fab fa-facebook-square"></i>
              </span>
              <span className="btn btn-info btn-icon btn-round " aria-hidden="true"
              >
                <i className="fab fa-github"></i>
              </span>
              <span className="btn btn-info btn-icon btn-round" aria-hidden="true"
              >
                <i className="fab fa-linkedin"></i>
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default AboutJumbo;
