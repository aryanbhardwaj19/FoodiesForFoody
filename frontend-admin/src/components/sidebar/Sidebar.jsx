import React from 'react';
import { Link } from 'react-router-dom';
import { assets } from '../../assets/assets';

function Sidebar({ sidebarVisible, currentPath }) {
  const navItems = [
    { path: '/add', icon: 'bi-plus-circle', label: 'Add Food' },
    { path: '/list', icon: 'bi-grid-3x3-gap', label: 'Food Items' },
    { path: '/orders', icon: 'bi-bag-check', label: 'Orders' },
  ];

  const isActive = (path) => {
    if (path === '/list' && (currentPath === '/' || currentPath === '/list' || currentPath.startsWith('/edit/'))) return true;
    return currentPath === path;
  };

  return (
    <aside className={`admin-sidebar ${!sidebarVisible ? 'collapsed' : ''}`} id="sidebar-wrapper">
      {/* Logo */}
      <div className="sidebar-logo">
        <img src={assets.logo} alt="Foodies Logo" />
        <div className="sidebar-logo-text">
          Foodies<span>Admin</span>
        </div>
      </div>

      {/* Navigation */}
      <div className="sidebar-section-label">Menu</div>
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`sidebar-nav-item ${isActive(item.path) ? 'active' : ''}`}
          >
            <i className={`bi ${item.icon}`}></i>
            <span className="sidebar-nav-text">{item.label}</span>
          </Link>
        ))}
      </nav>

      {/* Bottom section */}
      <div className="sidebar-bottom">
        <Link to="/" className="sidebar-nav-item">
          <i className="bi bi-box-arrow-left"></i>
          <span className="sidebar-nav-text">Back to Store</span>
        </Link>
        <div className="sidebar-version">v1.0.0</div>
      </div>
    </aside>
  );
}

export default Sidebar;
