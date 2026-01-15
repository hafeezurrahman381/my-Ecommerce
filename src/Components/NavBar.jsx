import { useState } from "react";
import { FaSearch, FaSignInAlt, FaShoppingCart } from "react-icons/fa";
import { NavLink, useNavigate } from "react-router-dom";
import "./NavBar.css";

function NavBar() {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false); // toggle menu

  return (
    <nav className="navbar">
      {/* Logo */}
      <h1 className="navbar-logo" onClick={() => navigate("/")}>
        FOREVER
      </h1>

      {/* Hamburger Toggle */}
      <div
        className="navbar-toggle"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Nav Links */}
      <ul className={`navbar-menu ${isMenuOpen ? "active" : ""}`}>
        <li>
          <NavLink
            to="/"
            className="nav-link"
            onClick={() => setIsMenuOpen(false)}
          >
            HOME
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/collection"
            className="nav-link"
            onClick={() => setIsMenuOpen(false)}
          >
            COLLECTION
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/about"
            className="nav-link"
            onClick={() => setIsMenuOpen(false)}
          >
            ABOUT
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/contact"
            className="nav-link"
            onClick={() => setIsMenuOpen(false)}
          >
            CONTACT
          </NavLink>
        </li>
      </ul>

      {/* Icons */}
      <div className="navbar-icons">
        <FaSignInAlt
          className="nav-icon"
          onClick={() => navigate("/signup")}
        />

        <FaShoppingCart
          className="nav-icon"
          onClick={() => navigate("/cart")}
        />
      </div>
    </nav>
  );
}

export default NavBar;



