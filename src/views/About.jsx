import React from 'react';
import SEO from './components/SEO';

const About = () => {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "عن براند Mile Cosmo للعناية الفاخرة",
    "description": "تعرفي على قصة Mile Cosmo، براند الجمال والعناية المتكاملة بالبشرة والشعر في مصر. رحلة تبدأ بخطوة، ونحن نمشي الميل معكِ.",
    "url": "https://milecosmo.com/about",
    "mainEntity": {
      "@type": "Organization",
      "name": "Mile Cosmo",
      "url": "https://milecosmo.com",
      "logo": "https://milecosmo.com/logo.png",
      "sameAs": [
        "https://www.facebook.com/profile.php?id=61596286972487",
        "https://www.instagram.com/mile.cosmo",
      ],
    },
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '5rem 1.5rem 6rem', minHeight: '65vh' }}>
      <SEO
        title="About Us • Our Story & Philosophy"
        description="Learn more about Mile Cosmo, Egypt's premier skincare, haircare, and beauty destination. It starts with a step. We’ll walk the mile with you."
        canonicalUrl="https://milecosmo.com/about"
        schema={aboutSchema}
      />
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

        {/* Follow Us Section */}
        <div style={{ marginTop: '3.5rem' }}>
          <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.6rem', color: 'var(--text-dark)', marginBottom: '0.5rem' }}>
            Follow Us
          </h3>
          <p style={{ color: 'var(--text-body)', fontSize: '1rem', marginBottom: '1.75rem' }}>
            Stay connected with us on social media for daily skincare tips, new arrivals, and exclusive offers.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
            <a
              href="https://www.facebook.com/profile.php?id=61596286972487&mibextid=wwXIfr&rdid=Rzch2uCmENPTFdjT&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1ENKDki4yx%2F%3Fmibextid%3DwwXIfr#"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '0.75rem 1.6rem',
                borderRadius: 'var(--radius-full)',
                textDecoration: 'none',
                fontWeight: 500,
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
              </svg>
              <span>Facebook</span>
            </a>

            <a
              href="https://www.instagram.com/mile.cosmo?dlrf=M2c5eHoybHc5MjVm"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '0.75rem 1.6rem',
                borderRadius: 'var(--radius-full)',
                textDecoration: 'none',
                fontWeight: 500,
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
              <span>Instagram</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
