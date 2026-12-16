import React, { Component } from "react";
import Footer from "../components/Footer/Footer";
import AboutJumbo from "../components/AboutJumbo/AboutJumbo";
import SectionAU from "../components/sectionAboutUs/sectionAU.jsx";
import Teamsection from "../components/Teamsection/Teamsection.jsx";

class AboutUS extends Component {
  render() {
    return (
      <div>
        <AboutJumbo></AboutJumbo>
        <SectionAU />
        <Teamsection />
        <Footer />
      </div>
    );
  }
}
export default AboutUS;
