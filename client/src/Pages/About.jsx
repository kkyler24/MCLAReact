import React from "react";
import classroomArch from "../pictures/about/classroom-arch.webp";
import portrait from "../pictures/Screenshot (154).png";
import ivy from "../pictures/gamepagepics/woodland/ivy-seam.svg";
import branch from "../pictures/gamepagepics/woodland/branch-foot-left.svg";
import "./woodland-about.css";

export default function About() {
  return (
    <div className="mcla-about">
      <header className="about-hero">
        <img className="about-hero-art" src={classroomArch} alt="" fetchPriority="high" />
        <div className="about-hero-content">
          <p className="about-label">About MCLA</p>
          <h1>It started in my classroom.</h1>
          <p className="about-lede">I used Morse code to help my students sound out letters and practice sight words.</p>
        </div>
      </header>

      <div className="about-body">
        <section className="about-story" aria-labelledby="about-story-title">
          <h2 id="about-story-title">Why Morse code?</h2>
          <p>MCLA started as a game I played with my students when I taught special education. I wanted to see what would happen if students with learning disabilities could practice the sounds of letters without having to recognize the printed alphabet first. Morse code gave us a way in: students could start with dots and dashes, then connect the patterns to letters and words.</p>
          <p>What stuck with me was hearing my students sound out letters and seeing how much fun they had reading Morse code. We paired the game with regular alphabet instruction, and I saw some of my students have an easier time reading. A lot of the learning software I’d used didn’t give students another way in when letter recognition, short-term memory, attention, or keeping track of steps got in the way. That’s what I wanted to show with this demo.</p>
        </section>

        <section className="about-creator" aria-labelledby="about-creator-title">
          <figure className="about-portrait">
            <img className="about-portrait-photo" src={portrait} alt="Ky Kyler in her graduation cap and gown" width="716" height="649" />
            <img className="about-frame-ivy" src={ivy} alt="" />
            <img className="about-frame-branch" src={branch} alt="" />
          </figure>
          <div className="about-parchment">
            <h2 id="about-creator-title">Meet the Creator</h2>
            <p className="about-name">Hi, I’m Ky Kyler.</p>
            <p>I created MCLA as a school project with Jimholy Long. I designed the user experience and interface, built the original website from scratch, and developed both of the original games. This website is a demo of the approach I tried in my classroom.</p>
          </div>
        </section>
      </div>

      <footer className="about-footer">
        <a className="about-contact" href="https://www.linkedin.com/in/ky-k-a723b932/" aria-label="Contact Ky Kyler on LinkedIn">Contact Us</a>
      </footer>
    </div>
  );
}
