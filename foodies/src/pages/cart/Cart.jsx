import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { StoreContext } from '../../context/Storecontext';
import './Cart.css';

function Cart() {
  const { foodList, increaseQuantity, decreaseQuantity, quantities, removeFromCart, isLoadingFoods } = useContext(StoreContext);
  const navigate = useNavigate(); // Initialize useNavigate

  const cartItems = foodList.filter(item => quantities[item.id] > 0);

  const subTotal = cartItems.reduce((total, item) => total + (item.price * quantities[item.id]), 0);
  const discount = 0.2 * subTotal;
  const shipping = subTotal === 0 ? 0 : 50;
  const total = subTotal - discount + shipping;

  const formatINR = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
    }).format(price);
  };

  const handleRemove = (itemId) => {
    removeFromCart(itemId);
  };

  const handleCheckout = () => {
    navigate('/order'); // Use navigate to go to the order page
  };

  return (
    <div className="cart-wrapper">
      <div className="container cart-layout">
        <div className="row g-4">
          {/* Cart Items Section */}
          <div className="col-lg-8">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h4 className="mb-0">Shopping Cart</h4>
              <span className="text-muted">{cartItems.length} items</span>
            </div>

            {isLoadingFoods ? (
              <div className="d-flex flex-column gap-3">
                {Array.from({ length: 3 }).map((_, index) => (
                  <div key={`cart-skeleton-${index}`} className="product-card p-3 cart-skeleton-card">
                    <div className="skeleton-box cart-skeleton-img"></div>
                    <div className="cart-skeleton-content">
                      <div className="skeleton-box cart-skeleton-line-lg"></div>
                      <div className="skeleton-box cart-skeleton-line"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : cartItems.length === 0 ? (
              <div className="empty-cart">
                <div className="empty-cart-art" aria-hidden="true">
                  <svg viewBox="0 0 190 120" xmlns="http://www.w3.org/2000/svg">
                    <rect x="24" y="34" width="118" height="62" rx="12" fill="#FFF7ED" />
                    <path d="M48 54h70l-8 28H58L48 54Z" fill="#FDBA74" />
                    <circle cx="66" cy="90" r="6" fill="#F97316" />
                    <circle cx="100" cy="90" r="6" fill="#F97316" />
                    <path d="M150 46h28M164 32v28" stroke="#FDBA74" strokeWidth="6" strokeLinecap="round" />
                  </svg>
                </div>
                <h5>Your cart is empty</h5>
                <p className="empty-cart-text">Add your favorite meals to get started.</p>
                <Link to="/" className="btn btn-outline-primary mt-3">
                  Back to Shopping
                </Link>
              </div>
            ) : (
              <div className="d-flex flex-column gap-3">
                {cartItems.map(item => (
                  <div key={item.id} className="product-card p-3">
                    <div className="row align-items-center">
                      <div className="col-md-2">
                        <img src={item.imageUrl} alt={item.name} className="product-image" />
                      </div>
                      <div className="col-md-4">
                        <h6 className="mb-1">{item.name}</h6>
                        <p className="text-muted mb-0">{item.description}</p>
                        {item.discount && (
                          <span className="discount-badge mt-2">{item.discount}% OFF</span>
                        )}
                      </div>
                      <div className="col-md-3">
                        <div className="d-flex align-items-center gap-2">
                          <button className="quantity-btn" onClick={() => decreaseQuantity(item.id)}>
                            -
                          </button>
                          <input
                            type="number"
                            className="quantity-input"
                            value={quantities[item.id]}
                            min="1"
                            readOnly
                          />
                          <button className="quantity-btn" onClick={() => increaseQuantity(item.id)}>
                            +
                          </button>
                        </div>
                      </div>
                      <div className="col-md-2">
                        <span className="fw-bold">{formatINR(item.price * quantities[item.id])}</span>
                      </div>
                      <div className="col-md-1">
                        <i
                          className="bi bi-trash remove-btn"
                          onClick={() => handleRemove(item.id)}
                          style={{ cursor: 'pointer' }}
                        ></i>
                      </div>
                    </div>
                  </div>
                ))}
                <Link to="/" className="btn btn-outline-primary mt-3">
                  Back to Shopping
                </Link>
              </div>
            )}
          </div>

          {/* Summary Section */}
          <div className="col-lg-4 cart-summary-col">
            <div className="summary-card p-4">
              <h5 className="mb-4">Order Summary</h5>
              {isLoadingFoods ? (
                <div className="cart-summary-skeleton">
                  <div className="skeleton-box cart-skeleton-line"></div>
                  <div className="skeleton-box cart-skeleton-line"></div>
                  <div className="skeleton-box cart-skeleton-line"></div>
                  <div className="skeleton-box cart-skeleton-line-lg"></div>
                </div>
              ) : (
                <>
                  <div className="d-flex justify-content-between mb-3">
                    <span className="text-muted">Subtotal</span>
                    <span>{formatINR(subTotal)}</span>
                  </div>
                  <div className="d-flex justify-content-between mb-3">
                    <span className="text-muted">Discount</span>
                    <span className="text-success">-{formatINR(discount)}</span>
                  </div>
                  <div className="d-flex justify-content-between mb-3">
                    <span className="text-muted">Shipping</span>
                    <span>{formatINR(shipping)}</span>
                  </div>
                  <hr />
                  <div className="d-flex justify-content-between mb-4">
                    <span className="fw-bold">Total</span>
                    <span className="fw-bold">{formatINR(total)}</span>
                  </div>

                  {/* Checkout Button */}
                  <div className="checkout-sticky">
                    <button className="btn checkout-btn w-100 mb-3" onClick={handleCheckout}>
                      Proceed to Checkout
                    </button>

                    <div className="d-flex justify-content-center gap-2">
                      <i className="bi bi-shield-check text-success"></i>
                      <small className="text-muted">Secure checkout</small>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
