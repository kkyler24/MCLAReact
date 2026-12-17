import React, { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import "./Nav.css";

const links = [ ["/", "Home"], ["/games", "Games"], ["/about", "About Us"] ];

function SiteLinks({ id, children }) {
  return <nav className="mdl-navigation" aria-label="Main navigation" id={id}>
    {children}
    {links.map(([href, title]) => <NavLink key={href} to={href} className="mdl-navigation__link" end>{title}</NavLink>)}
  </nav>;
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  if (pathname.toLowerCase().replace(/\/$/, "") === "/games") {
    return <nav className="woodland-nav" aria-label="Main navigation">
      <img src={`${import.meta.env.BASE_URL}mcla-logo.png`} alt="MCLA" width="96" />
      <div className="links">
        {links.map(([href, title]) => <NavLink key={href} to={href} end>{title}</NavLink>)}
      </div>
    </nav>;
  }

  // Keep the original transparent header and mobile menu without external JS or sign-up.
  return <header className="mdl-layout__header--transparent mcla-nav">
    <div className="mdl-layout__header-row">
      <span className="mdl-layout-title">
        <img className="mcla-logo" src={`${import.meta.env.BASE_URL}mcla-logo.png`} alt="MCLA" width="118" height="48" />
      </span>
      <div className="mdl-layout-spacer" />
      <div className="mcla-desktop-menu"><SiteLinks /></div>
      <button type="button" className="mcla-menu-toggle" aria-expanded={open} aria-controls="mcla-mobile-menu"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setOpen(value => !value)}>{open ? '×' : '☰'}</button>
    </div>
    <div className="mcla-mobile-menu" hidden={!open}><SiteLinks id="mcla-mobile-menu"><span className="mdl-layout-title">Menu</span></SiteLinks></div>
  </header>;
}
