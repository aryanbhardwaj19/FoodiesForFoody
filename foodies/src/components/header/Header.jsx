import React from 'react';
import { Link } from 'react-router-dom';  // Import Link from react-router-dom
import './Header.css';

const Header = () => {
  return (
    <section className="hero-section">
      <div className="container hero-inner">
        <div className="hero-content">
          <p className="hero-kicker">Freshly delivered. Always delicious.</p>
          <h1 className="hero-title">Find comfort food that matches your mood.</h1>
          <p className="hero-subtitle">
            Browse handcrafted coastal specials, quick bites, and premium combos from top kitchens near you.
          </p>

          <div className="hero-search-pill">
            <input type="text" placeholder="Search dishes, cuisines, or restaurants" aria-label="Search food" />
            <button type="button">
              <i className="bi bi-search"></i>
              Search
            </button>
          </div>

          <div className="hero-actions">
            <Link to="/explore" className="hero-cta-btn">Explore menu</Link>
          </div>
        </div>

        <div className="hero-illustration" aria-hidden="true">
          <svg viewBox="0 0 520 380" xmlns="http://www.w3.org/2000/svg">
            <rect x="24" y="36" width="470" height="300" rx="24" fill="#FFF7ED" />
            <circle cx="116" cy="108" r="48" fill="#FDBA74" />
            <circle cx="394" cy="86" r="36" fill="#FED7AA" />
            <rect x="86" y="138" width="344" height="154" rx="78" fill="#FFEDD5" />
            <ellipse cx="258" cy="222" rx="120" ry="58" fill="#FDBA74" />
            <ellipse cx="258" cy="212" rx="108" ry="45" fill="#F97316" />
            <circle cx="214" cy="204" r="10" fill="#FFEDD5" />
            <circle cx="248" cy="188" r="8" fill="#FFEDD5" />
            <circle cx="290" cy="214" r="11" fill="#FFEDD5" />
            <path d="M134 308H384" stroke="#FB923C" strokeWidth="14" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </section>
  )
}

export default Header;
