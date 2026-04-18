import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { clearAdminSession } from '../../services/AuthService';
import { toast } from 'react-toastify';

function Menubar({ toggleSidebar, breadcrumb }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSignOut = () => {
    clearAdminSession();
    toast.info('Signed out');
    navigate('/login', { replace: true });
  };

  return (
    <header className="admin-topbar">
      <div className="topbar-left">
        <button
          className="topbar-toggle"
          id="sidebarToggle"
          onClick={toggleSidebar}
          aria-label="Toggle sidebar"
        >
          <i className="bi bi-layout-sidebar-inset"></i>
        </button>

        <div className="topbar-breadcrumbs">
          <span className="breadcrumb-item">Dashboard</span>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">{breadcrumb || 'Home'}</span>
        </div>
      </div>

      <div className="topbar-right">
        {/* Search button */}
        <button className="topbar-icon-btn" aria-label="Search">
          <i className="bi bi-search"></i>
        </button>

        {/* Notifications */}
        <button className="topbar-icon-btn" aria-label="Notifications">
          <i className="bi bi-bell"></i>
          <span className="notification-dot"></span>
        </button>

        {/* User avatar with dropdown */}
        <div
          className={`topbar-user-dropdown ${dropdownOpen ? 'open' : ''}`}
          ref={dropdownRef}
        >
          <div
            className="topbar-avatar"
            onClick={() => setDropdownOpen(!dropdownOpen)}
            role="button"
            aria-label="User menu"
          >
            A
          </div>

          <div className="topbar-dropdown-menu">
            <button className="dropdown-menu-item">
              <i className="bi bi-person"></i>
              Profile
            </button>
            <button className="dropdown-menu-item">
              <i className="bi bi-gear"></i>
              Settings
            </button>
            <div className="dropdown-divider"></div>
            <button className="dropdown-menu-item" onClick={handleSignOut}>
              <i className="bi bi-box-arrow-right"></i>
              Sign out
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Menubar;
