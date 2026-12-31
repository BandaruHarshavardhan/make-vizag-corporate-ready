import React, { useEffect, useRef, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Offcanvas } from "bootstrap";
import { MenuIcon } from "./Icons.jsx";

const NAV_ITEMS = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/team", label: "Our Team" },
  { to: "/initiatives", label: "Initiatives" },
  { to: "/events", label: "Events" },
  { to: "/join", label: "Join Us" }
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const offcanvasRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openMobileMenu = () => {
    if (!offcanvasRef.current) return;
    Offcanvas.getOrCreateInstance(offcanvasRef.current).show();
  };

  const closeMobileMenu = () => {
    if (!offcanvasRef.current) return;
    Offcanvas.getOrCreateInstance(offcanvasRef.current).hide();
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <div className="mvcr-navbar-wrap">
        <nav
          className={`navbar navbar-expand-lg mvcr-navbar ${scrolled ? "is-scrolled" : ""}`}
          aria-label="Primary Navigation"
        >
          <div className="container">
            <Link to="/" className="navbar-brand brand-logo m-0" aria-label="Make Vizag Corporate Ready Home">
              <span className="brand-logo__mark">M</span>
              <span className="brand-logo__text">
                <span>MVCR</span>
                <span className="brand-logo__sub">Make Vizag Corporate Ready</span>
              </span>
            </Link>

            <button
              className="navbar-toggler border-0 shadow-none p-2"
              type="button"
              onClick={openMobileMenu}
              aria-controls="mvcrOffcanvas"
              aria-label="Toggle navigation"
              style={{ minWidth: "44px", minHeight: "44px" }}
            >
              <span style={{ color: "var(--color-indigo)" }}>
                <MenuIcon />
              </span>
            </button>

            <div className="collapse navbar-collapse">
              <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-1">
                {NAV_ITEMS.map((item) => (
                  <li className="nav-item" key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.end}
                      className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
              <div className="d-flex align-items-center">
                <Link to="/join" className="btn btn-mvcr-primary btn-mvcr-sm">
                  Join Us
                </Link>
              </div>
            </div>
          </div>
        </nav>
      </div>

      <div
        ref={offcanvasRef}
        className="offcanvas offcanvas-end mvcr-offcanvas"
        tabIndex="-1"
        id="mvcrOffcanvas"
        aria-labelledby="mvcrOffcanvasLabel"
      >
        <div className="offcanvas-header border-bottom">
          <div className="brand-logo" id="mvcrOffcanvasLabel">
            <span className="brand-logo__mark" style={{ width: "30px", height: "30px", fontSize: "0.8rem" }}>M</span>
            <span className="brand-logo__text">
              <span style={{ fontSize: "1rem" }}>MVCR</span>
            </span>
          </div>
          <button
            type="button"
            className="btn-close"
            onClick={closeMobileMenu}
            aria-label="Close"
          ></button>
        </div>
        <div className="offcanvas-body d-flex flex-column gap-1">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
              onClick={closeMobileMenu}
            >
              {item.label}
            </NavLink>
          ))}
          <Link to="/join" className="btn btn-mvcr-primary btn-mvcr-sm mt-3 w-100 justify-content-center" onClick={closeMobileMenu}>
            Join Our Community
          </Link>
        </div>
      </div>
    </>
  );
}
