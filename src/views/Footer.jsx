import React from "react";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: "var(--bg-secondary)",
        padding: "3.5rem 0 2rem",
        marginTop: "auto",
        borderTop: "1px solid var(--border-light)",
      }}
    >
      <div className="container grid md:grid-cols-2 gap-12">
        {/* Brand & Slogan */}
        <div>
          <div style={{ marginBottom: "0.75rem" }}>
            <img
              src="/logo.png"
              alt="Mile Cosmo"
              style={{ height: "50px", width: "auto", objectFit: "contain" }}
            />
          </div>
          <p
            style={{
              fontStyle: "italic",
              color: "var(--burgundy-700)",
              fontSize: "0.95rem",
              marginBottom: "1.25rem",
            }}
          >
            "It starts with a step. We’ll walk the mile with you."
          </p>

          <div
            className="flex flex-col gap-2"
            style={{ color: "var(--text-body)", fontSize: "0.875rem" }}
          >
            <div className="flex items-center gap-2">
              <Phone size={15} color="var(--burgundy-800)" /> 01012345678
            </div>
            <div className="flex items-center gap-2">
              <Mail size={15} color="var(--burgundy-800)" /> info@milecosmo.com
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={15} color="var(--burgundy-800)" /> Cairo, Egypt
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3" style={{ marginTop: "1.25rem" }}>
            <a
              href="https://www.facebook.com/profile.php?id=61596286972487"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Mile Cosmo Facebook Page"
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                backgroundColor: "var(--beige-100)",
                color: "var(--burgundy-900)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.2s ease",
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/mile.cosmo"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Mile Cosmo Instagram Profile"
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                backgroundColor: "var(--beige-100)",
                color: "var(--burgundy-900)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.2s ease",
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
          </div>
        </div>

        {/* Newsletter Box */}
        <div className="flex flex-col justify-center">
          <h4
            style={{
              marginBottom: "0.5rem",
              color: "var(--text-dark)",
              fontSize: "1.2rem",
              fontWeight: 600,
            }}
          >
            Join the Mile Cosmo Community
          </h4>
          <p
            style={{
              color: "var(--text-body)",
              marginBottom: "1.25rem",
              fontSize: "0.95rem",
              lineHeight: 1.5,
            }}
          >
            Subscribe to receive exclusive drops, special discounts, and daily skincare tips.
          </p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Your email address"
              className="input-field"
              style={{
                flex: 1,
                borderRadius: "var(--radius-full)",
                padding: "0.75rem 1.25rem",
                fontSize: "0.875rem",
              }}
            />
            <button className="btn btn-primary" style={{ padding: "0.75rem 1.5rem", fontSize: "0.875rem" }}>
              Subscribe
            </button>
          </div>
        </div>
      </div>

      <div
        style={{
          textAlign: "center",
          marginTop: "3rem",
          paddingTop: "1.5rem",
          borderTop: "1px solid var(--border-light)",
          color: "var(--text-muted)",
          fontSize: "0.85rem",
        }}
      >
        &copy; {new Date().getFullYear()} Mile Cosmo. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;