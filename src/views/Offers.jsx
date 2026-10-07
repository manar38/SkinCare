import React from 'react';
import { Link } from 'react-router-dom';

const Offers = () => {
  return (
    <div className="container animate-fade-in" style={{ padding: '6rem 1.5rem', minHeight: '60vh', textAlign: 'center' }}>
      <h1 className="section-title">Special Offers & Bundles</h1>
      <p style={{ color: 'var(--text-body)', maxWidth: '600px', margin: '1rem auto 2rem' }}>
        Save more when you shop our curated bundles and limited-time offers.
      </p>
      <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '3rem', borderRadius: 'var(--radius-lg)' }}>
        <h2>Current Offers</h2>
        <p style={{ marginTop: '1rem', color: 'var(--text-body)' }}>Enjoy 15% off all Korean skincare products this week! Use code <strong>KGLOW15</strong> at checkout.</p>
        <div style={{ marginTop: '2rem' }}>
          <Link to="/products?cat=Korean" className="btn btn-primary">Shop Korean Skincare</Link>
        </div>
      </div>
    </div>
  );
};

export default Offers;
