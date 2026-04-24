import React from "react";
import { NavLink, Link } from "react-router-dom";
import "./Nav.css";

export default function Nav() {
  return (
    <header className="nav">
      <div className="nav__inner container">
        {/* Wordmark */}
        <Link to="/" className="nav__mark" aria-label="Home">
          <span className="nav__mark-name">Kushpreet Singh</span>
          <span className="nav__mark-sep">/</span>
          <span className="nav__mark-sub">Portfolio ’26</span>
        </Link>

        {/* Primary navigation */}
        <nav aria-label="Primary" className="nav__links">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              "nav__link" + (isActive ? " is-active" : "")
            }
          >
            <span className="nav__link-num">01</span>
            <span>Home</span>
          </NavLink>

          <NavLink
            to="/projects"
            className={({ isActive }) =>
              "nav__link" + (isActive ? " is-active" : "")
            }
          >
            <span className="nav__link-num">02</span>
            <span>Projects</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
