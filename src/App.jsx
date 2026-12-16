import React, { useEffect } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { academy, brand, classic } from './brand.js';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Games from './pages/Games.jsx';

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    const titles = { '/': 'Home', '/about': 'About', '/games': 'Games' };
    document.title = brand + ' | ' + (titles[pathname.toLowerCase()] || 'Page not found');
  }, [pathname]);
  return <>
    <a className="skip" href="#main-content" onClick={(e) => { e.preventDefault(); document.getElementById('main-content').focus(); }}>Skip to content</a>
    <header className="site-header">
      <div className="wrap header-inner">
        <Link className="brand" to="/">
          <img src={import.meta.env.BASE_URL + 'mcla-logo.png'} alt="" width="62" height="31" />
          <span>{brand}</span>
        </Link>
        <nav aria-label="Main navigation">
          <NavLink end to="/">Home</NavLink>
          <NavLink to="/about">About Us</NavLink>
          <NavLink to="/games">Games</NavLink>
        </nav>
      </div>
    </header>
    <main id="main-content" tabIndex={-1}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/games" element={<Games />} />
        <Route path="*" element={<section className="wrap content"><h1>Page not found</h1><Link to="/">Back to Home</Link></section>} />
      </Routes>
    </main>
    <footer><div className="wrap footer-inner"><span>{academy}</span><a href={classic}>See MCLA v1.5</a></div></footer>
  </>;
}
