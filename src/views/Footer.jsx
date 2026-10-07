import React from "react";
import { Leaf, Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: "var(--primary-light)",
        padding: "3.5rem 0 2rem",
        marginTop: "auto",
        borderTop: "1px solid rgba(67, 90, 75, 0.12)",
      }}
    >
      <div className="container grid md:grid-cols-2 gap-12">
        {/* Brand & Slogan */}
        <div>
          <div
            className="flex items-center gap-2"
            style={{ marginBottom: "0.75rem" }}
          >
            <Leaf color="var(--primary-dark)" size={24} />
            <h3 style={{ margin: 0, color: "var(--text-dark)", fontFamily: "Playfair Display, serif", fontSize: "1.6rem" }}>
              Mile Cosmo
            </h3>
          </div>
          <p style={{ fontStyle: "italic", color: "var(--accent-gold)", fontSize: "0.95rem", marginBottom: "1rem" }}>
            "It starts with a step. We’ll walk the mile with you."
          </p>
          <p style={{ color: "var(--text-body)", marginBottom: "1.5rem", maxWidth: "420px", fontSize: "0.95rem", lineHeight: 1.6 }}>
            أفضل منتجات العناية بالبشرة والشعر ومستحضرات التجميل الكورية والعالمية المعتمدة بأفضل الأسعار.
          </p>
          <div
            className="flex flex-col gap-2"
            style={{ color: "var(--text-body)", fontSize: "0.9rem" }}
          >
            <div className="flex items-center gap-2">
              <Phone size={16} /> 01012345678
            </div>
            <div className="flex items-center gap-2">
              <Mail size={16} /> info@milecosmo.com
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={16} /> القاهرة، مصر
            </div>
          </div>
        </div>

        {/* Newsletter Box */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <h4 style={{ marginBottom: "0.5rem", color: "var(--text-dark)", fontSize: "1.2rem" }}>
            Join the Mile Cosmo Community
          </h4>
          <p style={{ color: "var(--text-body)", marginBottom: "1.25rem", fontSize: "0.95rem" }}>
            اشتركي للحصول على أحدث العروض الحصرية والخصومات ونصائح العناية اليومية.
          </p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Your email address"
              className="input-field"
              style={{
                flex: 1,
                backgroundColor: "var(--white)",
                borderRadius: "var(--radius-full)",
                padding: "0.75rem 1.25rem",
                border: "1px solid rgba(67, 90, 75, 0.2)",
              }}
            />
            <button className="btn btn-primary" style={{ padding: "0.75rem 1.5rem" }}>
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
          borderTop: "1px solid rgba(67, 90, 75, 0.1)",
          color: "var(--text-body)",
          fontSize: "0.85rem",
        }}
      >
        &copy; {new Date().getFullYear()} Mile Cosmo. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
