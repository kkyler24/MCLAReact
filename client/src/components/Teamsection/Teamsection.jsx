import React from "react";
import "./Teamsection.css";
import portrait from "../../pictures/Screenshot (154).png";

export default function Teamsection() {
  return (
    <section className="sectionTeam text-center" aria-labelledby="creator-title">
      <h2 className="titleTeam" id="creator-title">Meet the Creator</h2>
      <img alt="Ky Kyler" className="rounded-circleTeam img-fluid img-raised" src={portrait} />
      <h3 className="creator-name">Ky Kyler</h3>
      <p className="category">Creator, designer, and developer</p>
      <p className="descriptionTeam">I started MCLA as a special education teacher. My students had fun sounding out letters with Morse code, so I built a site where they could keep learning through play.</p>
    </section>
  );
}
