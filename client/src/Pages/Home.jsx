import React, { Component } from "react";
import "../App.css";

import IndexContainer from "../components/indexcontainer/indexContainer";
class Home extends Component {
  render() {
    return (
      <div id="backgroundPic" className="img-fluid">
        <div className="mcla-hero-art" role="img" aria-label="Three children share a book in a sunny castle ruin. The dots and dashes on the page spell READ." />
        <IndexContainer />
      </div>
    );
  }
}
export default Home;
