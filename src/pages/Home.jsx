import React from 'react';
import { Link } from 'react-router-dom';
import { academy, brand } from '../brand.js';
import Scramble from '../components/Scramble.jsx';

export default function Home() {
  return <section className="hero">
    <div className="wrap hero-inner">
      <div>
        <p className="eyebrow">{brand} · React edition</p>
        <h1><Scramble text={academy} /></h1>
        <p className="lead">Where unconventional learning is our specialty.</p>
        <Link className="button" to="/games">Explore the games</Link>
      </div>
      <div className="morse-art" aria-hidden="true"><span>● ● ━ □</span><span>● ━ ● ●</span><span>● □ □ □</span></div>
    </div>
  </section>;
}
