import React from "react";
import "./sectionAU.css";

function SectionAU(params) {
  return (
    <div className="sectionAU wrapper">
      <div className="containerAU">
        <div className="rowAU">
          <div className="ml-auto mr-auto text-centerAU col-md-8">
            <h2 className="titleAU">Our Motto </h2>
            <h5 className="descriptionAU">
              So you are unconventional; so is our teaching style. We believe
              that, with the right technology the sky is the limit; good thing
              we have that.
            </h5>
          </div>
        </div>
        <div className="seperator seperator-primary"></div>
        <div className="section-story-overview">
          <div className="rowAUTwo flex-container">
            <div className="col-md-6">
              <div className="image-container image-left story-scrabble">
                <p className="blockquote blockquote-info blockparagraph">
                  "Impossible is not a fact. It’s an opinion. Impossible is not
                  a declaration. It’s a dare. Impossible is potential.
                  Impossible is temporary. Impossible is nothing.”
                  <br></br>
                  <small>
                    <strong>- Muhammad Ali</strong>
                  </small>
                </p>
              </div>
              <div className="image-container story-book"></div>
            </div>
            <div className="col-md-5">
              <div
                className="image-container image-right story-vr"
              ></div>
              <h4 className="hThreeAU">
                At the MorseCode Learning Academy; we teach differently. We
                teach your child how they would best learn, not how a
                standardized test says they should be learning.
              </h4>
              <p className="learningP">
                We threw out the old-school way of learning and thinking when it
                comes to special education. We brought in unconventional
                techniques that focus on the students best learning styles and
                enviornment. Our Mission is to to chnage the way the world looks
                at learning disabilities and education.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default SectionAU;
