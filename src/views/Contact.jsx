import React from 'react';

const Contact = () => {
  return (
    <div className="container animate-fade-in" style={{ padding: '6rem 1.5rem', minHeight: '60vh' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
        <h1 className="section-title">Contact Us</h1>
        <p style={{ color: 'var(--text-body)', margin: '1rem 0 3rem' }}>
          Have a question or need assistance? We're here to help!
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', textAlign: 'left' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Name</label>
            <input type="text" className="input-field" placeholder="Your Name" />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Email</label>
            <input type="email" className="input-field" placeholder="Your Email" />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Message</label>
            <textarea className="input-field" rows="5" placeholder="How can we help you?"></textarea>
          </div>
          <button className="btn btn-primary" style={{ width: '100%', padding: '1rem' }}>Send Message</button>
        </div>
      </div>
    </div>
  );
};

export default Contact;
