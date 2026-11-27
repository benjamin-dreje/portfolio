"use client";

import { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <a className="navbar-brand" href="/" aria-label="Benjamin Dreje home">
          Benjamin <span>Dreje</span>
        </a>
        <button
          className={`navbar-toggle ${menuOpen ? "is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>
        <div
          className={`navbar-links ${menuOpen ? "is-open" : ""}`}
          id="primary-navigation"
        >
          <a href="/" onClick={closeMenu}>Home</a>
          <a href="/#projects" onClick={closeMenu}>Projects</a>
          <a href="/#contact" onClick={closeMenu}>Contact</a>
        </div>
      </nav>
    </header>
  );
}
