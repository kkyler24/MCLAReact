import React from 'react';
import { brand } from '../brand.js';

export default function About() {
  return <section className="wrap content">
    <p className="eyebrow">{brand}</p>
    <h1>What makes us unique</h1>
    <p className="lead">We teach differently because every child learns differently.</p>
    <h2>From the classroom</h2>
    <p>MCLA started with a game Ky Kyler played with her special education students. They started with dots and dashes, then paired the patterns with alphabet practice to sound out letters and words. This is a concept demo of that classroom activity.</p>
    <h2>Meet the original React team</h2>
    <ul className="team">
      <li><strong>Ky Kyler</strong><span>Content, UX/UI design, and software development</span></li>
      <li><strong>Bea House</strong><span>Back-end engineering and authentication on the original project</span></li>
      <li><strong>Shaminder Singh</strong><span>UX and quality assurance</span></li>
    </ul>
  </section>;
}
