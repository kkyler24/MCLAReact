import React from "react";
import "./socialMediaB.css";
export default function Buttons() {
  return <div className="container" aria-hidden="true">{["facebook-square", "github", "linkedin"].map(name => <span className="btn btn-info btn-icon btn-round" key={name}><i className={`fab fa-${name}`}></i></span>)}</div>;
}
