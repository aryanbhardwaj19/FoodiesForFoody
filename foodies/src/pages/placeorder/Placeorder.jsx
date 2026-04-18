import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { placeOrder } from '../../service/Orderservice';
import { StoreContext } from '../../context/Storecontext';
import "./Placeorder.css";

function Placeorder() {
    const { quantities, foodList, clearCart } = useContext(StoreContext);
    const navigate = useNavigate();

    const [cartItems, setCartItems] = useState([]);
    const [totalPrice, setTotalPrice] = useState(0);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const formatINR = (price) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR'
        }).format(price);
    }

    useEffect(() => {
        // 1. Get cart items from quantities and foodList
        const itemsInCart = Object.entries(quantities)
            .filter(([, quantity]) => quantity > 0)
            .map(([foodId, quantity]) => {
                const food = foodList.find(f => f.id === foodId);
                return food ? { ...food, quantity } : null;
            })
            .filter(item => item !== null);

        setCartItems(itemsInCart);

        // 2. Calculate total
        const calculatedTotalPrice = itemsInCart.reduce((acc, item) => {
            return acc + (item.price * item.quantity);
        }, 0);
        setTotalPrice(calculatedTotalPrice);

    }, [quantities, foodList]);

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (cartItems.length === 0) {
            toast.info('Your cart is empty');
            return;
        }

        const formData = new FormData(event.target);
        const userEmail = localStorage.getItem('userEmail') || formData.get('email') || 'guest@foodies.local';
        const shipping = 50;

        const orderPayload = {
            userId: userEmail,
            userEmail,
            items: cartItems.map((item) => ({
                foodId: item.id,
                name: item.name,
                quantity: item.quantity,
                price: item.price,
            })),
            subtotal: totalPrice,
            shipping,
            total: totalPrice + shipping,
            billingAddress: {
                firstName: formData.get('firstName') || '',
                lastName: formData.get('lastName') || '',
                email: formData.get('email') || userEmail,
                address: formData.get('address') || '',
                address2: formData.get('address2') || '',
                country: formData.get('country') || '',
                state: formData.get('state') || '',
                zip: formData.get('zip') || '',
            },
        };

        try {
            setIsSubmitting(true);
            await placeOrder(orderPayload);
            clearCart();
            toast.success('Order placed successfully');
            navigate('/');
        } catch (error) {
            console.error('Order submission failed', error);
            toast.error('Failed to place order');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="container checkout-page">
            <main className="checkout-main">
                <div className="checkout-progress" aria-hidden="true">
                    <div className="checkout-step is-active"><span>1</span>Cart</div>
                    <div className="checkout-step is-active"><span>2</span>Details</div>
                    <div className="checkout-step"><span>3</span>Payment</div>
                </div>

                <div className="py-4 text-center checkout-heading">
                    <h1 className="h2">Checkout form</h1>
 
                </div>

                <div className="row g-5 checkout-grid">
                    <div className="col-md-5 col-lg-4 order-md-last checkout-summary-col">
                        <h4 className="d-flex justify-content-between align-items-center mb-3">
                            <span className="text-primary">Your cart</span>
                            <span className="badge bg-primary rounded-pill">{cartItems.length}</span>
                        </h4>
                        <ul className="list-group mb-3 checkout-summary-list">
                            {cartItems.map(item => (
                                <li key={item.id} className="list-group-item d-flex justify-content-between lh-sm checkout-summary-item">
                                    <div>
                                        <h6 className="my-0">{item.name} ({item.quantity})</h6>
                                        <small className="text-body-secondary">{item.description}</small>
                                    </div>
                                    <span className="text-body-secondary">{formatINR(item.price * item.quantity)}</span>
                                </li>
                            ))}
                            <li className="list-group-item d-flex justify-content-between">
                                <span>Total (INR)</span>
                                <strong>{formatINR(totalPrice)}</strong>
                            </li>
                        </ul>
                    </div>
                    <div className="col-md-7 col-lg-8 checkout-form-col">
                        <h4 className="mb-3">Billing address</h4>
                        <form className="needs-validation" noValidate onSubmit={handleSubmit}>
                            <div className="row g-3">
                                <div className="col-sm-6">
                                    <label htmlFor="firstName" className="form-label">
                                        First name
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="firstName"
                                        name="firstName"
                                        placeholder=""
                                        defaultValue=""
                                        required
                                    />
                                    <div className="invalid-feedback">
                                        Valid first name is required.
                                    </div>
                                </div>

                                <div className="col-sm-6">
                                    <label htmlFor="lastName" className="form-label">
                                        Last name
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="lastName"
                                        name="lastName"
                                        placeholder=""
                                        defaultValue=""
                                        required
                                    />
                                    <div className="invalid-feedback">
                                        Valid last name is required.
                                    </div>
                                </div>

                                <div className="col-12">
                                    <label htmlFor="email" className="form-label">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        className="form-control"
                                        id="email"
                                        name="email"
                                        placeholder="you@example.com"
                                    />
                                    <div className="invalid-feedback">
                                        Please enter a valid email address.
                                    </div>
                                </div>

                                <div className="col-12">
                                    <label htmlFor="address" className="form-label">
                                        Address
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="address"
                                        name="address"
                                        placeholder="1234 Main St"
                                        required
                                    />
                                    <div className="invalid-feedback">
                                        Please enter your shipping address.
                                    </div>
                                </div>

                                <div className="col-12">
                                    <label htmlFor="address2" className="form-label">
                                        Address 2 <span className="text-body-secondary">(Optional)</span>
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="address2"
                                        name="address2"
                                        placeholder="Apartment or suite"
                                    />
                                </div>

                                <div className="col-md-5">
                                    <label htmlFor="country" className="form-label">
                                        Country
                                    </label>
                                    <select className="form-select" id="country" name="country" required>
                                        <option value="">Choose...</option>
                                        <option>India</option>
                                    </select>
                                    <div className="invalid-feedback">
                                        Please select a valid country.
                                    </div>
                                </div>

                                <div className="col-md-4">
                                    <label htmlFor="state" className="form-label">
                                        State
                                    </label>
                                    <select className="form-select" id="state" name="state" required>
                                        <option value="">Choose...</option>
                                        <option>Karnataka</option>
                                    </select>
                                    <div className="invalid-feedback">
                                        Please provide a valid state.
                                    </div>
                                </div>

                                <div className="col-md-3">
                                    <label htmlFor="zip" className="form-label">
                                        Zip
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="zip"
                                        name="zip"
                                        placeholder=""
                                        required
                                    />
                                    <div className="invalid-feedback">Zip code required.</div>
                                </div>
                            </div>

                            <hr className="my-4" />

                            <button
                                className="w-100 btn btn-lg checkout-submit-btn"
                                type="submit"
                                disabled = {cartItems.length === 0 || isSubmitting}
                            >
                                {isSubmitting ? 'Placing order...' : 'Continue to checkout'}
                            </button>
                        </form>
                    </div>
                </div>
            </main>

            <footer className="my-5 pt-5 text-body-secondary text-center text-small">
                <p className="mb-1">&copy; 2017–2025 Company Name</p>
                <ul className="list-inline">
                    <li className="list-inline-item">
                        <a href="#">Privacy</a>
                    </li>
                    <li className="list-inline-item">
                        <a href="#">Terms</a>
                    </li>
                    <li className="list-inline-item">
                        <a href="#">Support</a>
                    </li>
                </ul>
            </footer>
        </div>
    );
}

export default Placeorder;
