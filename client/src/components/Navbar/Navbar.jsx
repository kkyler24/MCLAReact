import React, { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import "./Nav.css";

const links = [ ["/", "Home"], ["/games", "Games"], ["/about", "About Us"] ];

function Brand({ light = false }) {
  return <span className="mcla-wordmark">
    <img src={`${import.meta.env.BASE_URL}${light ? "mcla-owl.svg" : "mcla-owl-cream.svg"}`} alt="" width="42" height="39" />
    <span>MCLA</span>
  </span>;
}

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

  const route = pathname.toLowerCase().replace(/\/$/, "");
  if (route === "/games") {
    return <nav className="woodland-nav" aria-label="Main navigation">
      <Brand />
      <div className="links">
        {links.map(([href, title]) => <NavLink key={href} to={href} end>{title}</NavLink>)}
      </div>
    </nav>;
  }

  // Keep the original transparent header and mobile menu without external JS or sign-up.
  return <header className={`mdl-layout__header--transparent mcla-nav${route === "/about" ? " mcla-nav-about" : ""}`}>
    <div className="mdl-layout__header-row">
      <span className="mdl-layout-title">
        <Brand light={route === "/about"} />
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
