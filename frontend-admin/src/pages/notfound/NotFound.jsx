import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="not-found-admin">
      <div className="not-found-code">404</div>
      <h1 className="not-found-title">Page not found</h1>
      <p className="not-found-text">This admin page doesn&apos;t exist or may have been moved.</p>
      <Link to="/" className="btn-modern btn-primary-modern">Go home</Link>
    </section>
  );
}

export default NotFound;
