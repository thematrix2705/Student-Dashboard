import React, { useState } from "react";
import "./navbar.css";
import { NavLink } from "react-router-dom";

const AdminNavigationBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className="navbar">
      <span className="navbar-title">🛠 Admin Dashboard</span>

      <button className="menu-button" onClick={toggleMenu}>
        ☰
      </button>

      <div className={`nav-links ${menuOpen ? "open" : ""}`}>
        <NavLink to="/admin" style={styles.link}>Home</NavLink>
        <NavLink to="/admin/studentDetailAdmin" style={styles.link}>Student Details</NavLink>
        <NavLink to="/requestApproval" style={styles.link}>Request Approvals</NavLink>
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

export default AdminNavigationBar;
