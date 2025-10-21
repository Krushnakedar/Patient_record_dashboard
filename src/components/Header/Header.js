import React from "react";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const location = useLocation();

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <Link to="/">Jarurat Care</Link>
        </div>
        <nav className="navigation">
          <Link
            to="/"
            className={
              location.pathname === "/" ? "nav-link active" : "nav-link"
            }
          >
            Home
          </Link>
          <Link
            to="/patients"
            className={
              location.pathname === "/patients" ? "nav-link active" : "nav-link"
            }
          >
            Patients
          </Link>
          <Link
            to="/about"
            className={
              location.pathname === "/about" ? "nav-link active" : "nav-link"
            }
          >
            About
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
