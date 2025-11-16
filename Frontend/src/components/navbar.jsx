import React, { useState } from "react";
import "./navbar.css";
import { NavLink, Link } from "react-router-dom";

const NavigationBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className="navbar">
      <span className="navbar-title">🎓 Student Dashboard</span>

      <button className="menu-button" onClick={toggleMenu}>
        ☰
      </button>

      <div className={`nav-links ${menuOpen ? "open" : ""}`}>
        <NavLink to="/" style={styles.link}>Home</NavLink>
        <NavLink to="/performancepage" style={styles.link}>Student Performance</NavLink>

        <NavLink to="/requestDoc">Request Document</NavLink>
        <NavLink to="/fees" style={styles.link}>Fees</NavLink>
        <NavLink to="/login" style={styles.link}>LogOut</NavLink>
      </div>
    </nav>
  );
};

const styles = {
  link: {
    color: "#fff",
    textDecoration: "none",
    fontWeight: "bold",
  },
};

export default NavigationBar;
