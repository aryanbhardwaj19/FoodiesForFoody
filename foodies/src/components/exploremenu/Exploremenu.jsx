import React, { useRef } from 'react';
import { categories, assets } from '../../assets/assets';
import './Exploremenu.css';

const ExploreMenu = ({ category, setCategory }) => {
  const menuref = useRef(null);  // Using useRef for scrolling functionality

  const scrollLeft = () => {
    menuref.current.scrollBy({
      left: -200,
      behavior: 'smooth'
    });
  };

  const scrollRight = () => {
    menuref.current.scrollBy({
      left: 200,
      behavior: 'smooth'
    });
  };

  return (
    <div className="explore-menu position-relative">
      <div className="explore-menu-heading">
        <h2>Explore Our Menu</h2>
        <div className="explore-scroll-controls">
          <button type="button" className="scroll-icon-btn" onClick={scrollLeft} aria-label="Scroll categories left">
            <i className="bi bi-arrow-left"></i>
          </button>
          <button type="button" className="scroll-icon-btn" onClick={scrollRight} aria-label="Scroll categories right">
            <i className="bi bi-arrow-right"></i>
          </button>
        </div>
      </div>
      <p className="explore-menu-subtext">Explore curated lists of dishes from top categories</p>

      {/* Added ref to enable programmatic scrolling */}
      <div className="d-flex justify-content-between gap-4 overflow-auto explore-menu-list premium-scroll-row" ref={menuref}>
        {categories.map((item, index) => (
          <div
            key={index}
            className={`text-center explore-menu-list-item ${item.category === category ? 'active' : ''}`}
            onClick={() => setCategory(item.category === category ? 'All' : item.category)}
          >
            <img
              src={assets[item.icon]}
              alt={item.category}
              className="explore-menu-image"
              height={128}
              width={128}
            />
            <p className="mt-2 fw-bold">{item.category}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExploreMenu;
