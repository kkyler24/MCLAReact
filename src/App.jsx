import React, { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Navbar from '../client/src/components/Navbar/Navbar.jsx';
import Home from '../client/src/Pages/Home.jsx';
import Games from '../client/src/Pages/Games.jsx';
import About from '../client/src/Pages/About.jsx';

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    const page = { '/about': 'About Us', '/games': 'Games' }[pathname.toLowerCase()];
    document.title = page ? `MCLA v2.0 | ${page}` : 'MCLA v2.0 | Morse Code Learning Academy';
    window.scrollTo(0, 0);
  }, [pathname]);
  return <>
    <Navbar />
    <main>
      <Routes>
        <Route path="/about" element={<About />} />
        <Route path="/games" element={<Games />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </main>
  </>;
}
