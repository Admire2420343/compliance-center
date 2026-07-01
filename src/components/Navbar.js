import React from 'react';
import './Navbar.css';
import { FaSearch } from 'react-icons/fa';

function Navbar({ title, subtitle }) {
  return (
    <header className="navbar">
      <div className="navbar__left">
        <div className="navbar__title-group">
          <span className="navbar__title">{title}</span>
          <span className="navbar__subtitle">{subtitle}</span>
        </div>
      </div>

      <div className="navbar__center">
        <label className="navbar__search" htmlFor="navbar-search">
          <FaSearch className="navbar__search-icon" />
          <input
            id="navbar-search"
            type="text"
            placeholder="Search alerts, cases, customers, returns..."
          />
        </label>
      </div>

      <div className="navbar__right">
        <span className="navbar__badge">POSTURE Elevated</span>
        <span className="navbar__date">BUSINESS DATE • 17-JUN-2026</span>
      </div>
    </header>
  );
}

export default Navbar;