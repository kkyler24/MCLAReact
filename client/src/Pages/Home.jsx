import React, { Component } from "react";
import "../App.css";

import IndexContainer from "../components/indexcontainer/indexContainer";
class Home extends Component {
  render() {
    return (
      <div id="backgroundPic" className="img-fluid" aria-label="Spider-Man reading a book">
        <IndexContainer />
      </div>
    );
  }
}
export default Home;
