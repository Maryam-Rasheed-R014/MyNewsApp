import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  // collapse the menu after clicking a link
  const handleNavItemClick = () => {
    const nav = document.getElementById("navbarNavDropdown");
    if (nav && nav.classList.contains("show")) {
      nav.classList.remove("show");
    }
  };

  return (
    <div>
      <nav className="navbar fixed-top navbar-expand-lg navbar-dark bg-dark container-fluid">
        <Link className="navbar-brand text-light ms-4" to="/">
          NewsApp
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavDropdown"
          aria-controls="navbarNavDropdown"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNavDropdown">
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link className="nav-link text-light" to="/" onClick={handleNavItemClick}>
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-light" to="/business" onClick={handleNavItemClick}>
                Business
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-light" to="/health" onClick={handleNavItemClick}>
                Health
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-light" to="/entertainment" onClick={handleNavItemClick}>
                Entertainment
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-light" to="/science" onClick={handleNavItemClick}>
                Science
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-light" to="/sports" onClick={handleNavItemClick}>
                Sports
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-light" to="/technology" onClick={handleNavItemClick}>
                Technology
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
