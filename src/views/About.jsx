import React from 'react';

const About = () => {
  return (
    <div className="container animate-fade-in" style={{ padding: '5rem 1.5rem 6rem', minHeight: '65vh' }}>
      <div style={{ maxWidth: '820px', margin: '0 auto', textAlign: 'center' }}>
        <h1 className="section-title">About Mile Cosmo</h1>
        
        <div style={{ margin: '3rem 0', display: 'flex', flexDirection: 'column', gap: '1.75rem', fontSize: '1.15rem', lineHeight: '1.9', color: 'var(--text-body)' }}>
          <p style={{ fontSize: '1.35rem', fontWeight: 500, color: 'var(--text-dark)', fontFamily: 'Playfair Display, serif', lineHeight: '1.6' }}>
            At Mile Cosmo, we believe that every beauty journey starts with a single step.
          </p>

          <p>
            Taking care of your skin and hair isn’t about changing who you are — it’s about discovering, caring for, and becoming more confident in yourself, one step at a time.
          </p>

          <p>
            We created Mile Cosmo to be more than just a beauty brand. We want to be part of your journey — from your very first step to every mile that follows.
          </p>

          <p style={{ fontWeight: 600, color: 'var(--text-dark)', fontSize: '1.2rem' }}>
            Because we’re not here just to take the first step with you.
          </p>
        </div>

        {/* Signature Section */}
        <div style={{ padding: '2.5rem 1rem', borderTop: '1px solid rgba(67, 90, 75, 0.1)', borderBottom: '1px solid rgba(67, 90, 75, 0.1)', margin: '2.5rem 0' }}>
          <span className="brand-signature">
            Your beauty journey starts with a step. We’ll walk the mile with you.
          </span>
        </div>
      </div>
    </div>
  );
};

export default About;
