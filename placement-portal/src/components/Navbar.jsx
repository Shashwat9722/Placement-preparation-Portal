import React, { useState } from 'react';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: '🏠' },
  { id: 'notes',     label: 'Notes',         icon: '📚' },
  { id: 'aptitude',  label: 'Aptitude Test', icon: '📝' },
  { id: 'mock',      label: 'Mock Interview', icon: '🎯' },
  { id: 'progress',  label: 'Progress',      icon: '📊' },
];

function Navbar({ user, activePage, setActivePage, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (id) => {
    setActivePage(id);
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      {/* Brand */}
      <div className="navbar-brand">
        <span className="brand-icon">🎓</span>
        <span className="brand-text">PlacementPro</span>
      </div>

      {/* Hamburger (mobile) */}
      <button
        className="hamburger"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label="Toggle menu"
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      {/* Nav links */}
      <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
        {navItems.map((item) => (
          <li key={item.id}>
            <button
              className={`nav-btn ${activePage === item.id ? 'active' : ''}`}
              onClick={() => handleNav(item.id)}
            >
              <span>{item.icon}</span>
              {item.label}
            </button>
          </li>
        ))}
      </ul>

      {/* User info + logout */}
      <div className="navbar-user">
        <span className="user-name">👤 {user.username}</span>
        <button className="logout-btn" onClick={onLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
