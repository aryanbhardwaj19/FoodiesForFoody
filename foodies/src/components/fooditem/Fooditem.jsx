import React, { useContext } from 'react';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { useNavigate } from 'react-router-dom';
import { StoreContext } from '../../context/Storecontext'; // Adjust the import path if necessary
import './Fooditem.css';

const FoodItem = ({ food }) => {
  const { increaseQuantity, decreaseQuantity, quantities } = useContext(StoreContext);
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/food/${food.id}`);
  };

  return (
    <div
      className="food-card h-100 text-decoration-none text-dark"
      onClick={handleCardClick}
    >
      {food.imageUrl && (
        <img
          src={food.imageUrl}
          className="food-card-image"
          alt={food.name}
        />
      )}
      <div className="food-card-body">
        <h5 className="food-card-title">{food.name}</h5>
        <p className="food-card-text">{food.description}</p>
        <div className="d-flex justify-content-between align-items-center food-card-meta">
          <span className="food-card-price">₹{food.price}</span>
          <div className="food-card-rating">
            <i className="bi bi-star-fill text-warning"></i>
            <i className="bi bi-star-fill text-warning"></i>
            <i className="bi bi-star-fill text-warning"></i>
            <i className="bi bi-star-fill text-warning"></i>
            <i className="bi bi-star-half text-warning"></i>
            <small className="text-muted ms-1">(4.5)</small>
          </div>
        </div>
      </div>
      <div className="food-card-footer d-flex justify-content-between align-items-center">
        <span className="food-view-chip">View Food</span>

        {/* Conditional rendering for quantity management */}
        {quantities[food.id] > 0 ? (
          <div className="food-qty-stepper d-flex align-items-center gap-2">
            <button
              className="btn btn-sm stepper-btn"
              onClick={(e) => {
                e.stopPropagation(); // Prevent card navigation
                decreaseQuantity(food.id);
              }}
            >
              <i className="bi bi-dash-circle"></i>
            </button>
            <span className="stepper-count">{quantities[food.id]}</span>
            <button
              className="btn btn-sm stepper-btn"
              onClick={(e) => {
                e.stopPropagation(); // Prevent card navigation
                increaseQuantity(food.id);
              }}
            >
              <i className="bi bi-plus-circle"></i>
            </button>
          </div>
        ) : (
          <button
            className="btn food-add-pill"
            onClick={(e) => {
              e.stopPropagation(); // Prevent card navigation
              increaseQuantity(food.id);
            }}
          >
            <i className="bi bi-plus-circle"></i> Add to cart
          </button>
        )}
      </div>
    </div>
  );
};

export default FoodItem;
