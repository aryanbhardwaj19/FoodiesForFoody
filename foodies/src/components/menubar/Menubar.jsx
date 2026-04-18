import React, { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // Import useNavigate
import './Menubar.css';
import { assets } from '../../assets/assets.js'; // Assuming this is where your image URLs are
import { StoreContext } from '../../context/Storecontext'; // Corrected import path

const Menubar = () => {
    const { quantities } = useContext(StoreContext);
    const uniqueItemCount = Object.keys(quantities).length;
    const navigate = useNavigate(); // Initialize useNavigate
    const [signedInEmail, setSignedInEmail] = useState(localStorage.getItem('userEmail') || '');

    useEffect(() => {
        const syncAuthState = () => {
            setSignedInEmail(localStorage.getItem('userEmail') || '');
        };

        window.addEventListener('storage', syncAuthState);
        syncAuthState();
        return () => window.removeEventListener('storage', syncAuthState);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('userToken');
        localStorage.removeItem('userEmail');
        setSignedInEmail('');
        navigate('/', { replace: true });
    };

    return (
        <nav className="navbar navbar-expand-lg premium-navbar">
            <div className="container">
                <Link to="/" className="navbar-brand brand-lockup">
                    <img src={assets.logo} className="logo" height={48} width={48} alt="Logo" />
                    <span className="brand-wordmark">Foodies</span>
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarSupportedContent"
                    aria-controls="navbarSupportedContent"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <Link className="nav-link nav-link-underline" aria-current="page" to="/">Home</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link nav-link-underline" to="/explore">Explore</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link nav-link-underline" to="/contact-us">Contact Us</Link>
                        </li>
                    </ul>
                    <div className="d-flex align-items-center gap-3 nav-actions">
                        <Link to="/cart" className="position-relative cart-link">
                            <div className="position-relative cart-icon-wrap">
                                <img src={assets.cart} alt="Cart" height={34} width={34} className="position-relative" />
                                {uniqueItemCount > 0 && (
                                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill cart-count-badge">
                                        {uniqueItemCount}
                                    </span>
                                )}
                            </div>
                        </Link>
                        {signedInEmail ? (
                            <>
                                <span className="nav-link nav-link-underline" title={signedInEmail}>
                                    {signedInEmail}
                                </span>
                                <button className="btn nav-auth-btn nav-login-btn" type="button" onClick={handleLogout}>
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <button className="btn nav-auth-btn nav-login-btn" type="button" onClick={() => navigate('/login')}>Login</button>
                                <button className="btn nav-auth-btn nav-signup-btn" type="button" onClick={() => navigate('/register')}>Sign Up</button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Menubar;
