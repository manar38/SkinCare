import React from 'react';
import { Link } from 'react-router-dom';

const Routines = () => {
  return (
    <div className="container animate-fade-in" style={{ padding: '6rem 1.5rem', minHeight: '60vh', textAlign: 'center' }}>
      <h1 className="section-title">Skincare Routines</h1>
      <p style={{ color: 'var(--text-body)', maxWidth: '600px', margin: '1rem auto 2rem' }}>
        Discover expertly curated routines for every skin type. Whether you are looking for morning hydration or nighttime repair, we have the perfect step-by-step guide for you.
      </p>
      <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '3rem', borderRadius: 'var(--radius-lg)' }}>
        <h2>Coming Soon</h2>
        <p style={{ marginTop: '1rem', color: 'var(--text-body)' }}>We are currently building our interactive routine builder. Check back later!</p>
        <div style={{ marginTop: '2rem' }}>
          <Link to="/products" className="btn btn-primary">Shop All Products</Link>
        </div>
      </div>
    </div>
  );
};

export default Routines;
