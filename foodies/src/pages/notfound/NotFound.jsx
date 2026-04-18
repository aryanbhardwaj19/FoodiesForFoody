import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="not-found-user container">
      <div className="not-found-user-code">404</div>
      <h1 className="not-found-user-title">Oops! We can&apos;t find that page.</h1>
      <p className="not-found-user-text">Looks like this route took a wrong turn in the kitchen.</p>
      <Link to="/" className="not-found-user-btn">Go home</Link>
    </section>
  );
}

export default NotFound;
