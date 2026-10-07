import React, { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ShoppingBag, Search, Menu, X, User, Sparkles, Heart } from "lucide-react";
import { CartContext } from "../viewmodels/CartContext";

const Navbar = () => {
  const { cartItemCount } = useContext(CartContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
      setMobileMenuOpen(false);
    }
  };

  const navCategories = [
    { label: "All Products", path: "/products" },
    { label: "Korean ✨", path: "/products?cat=Korean", badge: "Hot" },
    { label: "Make Up 💄", path: "/products?cat=Makeup" },
    { label: "Hair Care", path: "/products?cat=Hair%20Care" },
    { label: "Kids 👶", path: "/products?cat=Kids" },
    { label: "Skin Care", path: "/products?cat=Skin%20Care" },
    { label: "Body Care", path: "/products?cat=Body%20Care" },
    { label: "Bundles 🎁", path: "/bundles", badge: "Save" },
    { label: "Offers 🔥", path: "/offers" },
  ];

  const secondaryLinks = [
    { label: "About Us", path: "/about" },
    { label: "Contact", path: "/contact" },
  ];

  const isCurrentActive = (path) => {
    return location.pathname + location.search === path || (path === "/products" && location.pathname === "/products" && !location.search);
  };

  return (
    <>
      {/* Main Header */}
      <header className="navbar-luxury">
        <div className="container">
          {/* Upper Nav Row: Logo, Search, Actions */}
          <div className="flex items-center justify-between" style={{ padding: "0.75rem 0", gap: "1.5rem" }}>
            
            {/* Mobile Hamburger Button */}
            <button
              className="mobile-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Brand Logo & Slogan */}
            <Link to="/" className="luxury-brand-logo">
              <div style={{ display: "flex", alignItems: "baseline", gap: "0.35rem" }}>
                <span className="logo-main">Mile</span>
                <span className="logo-sub">Cosmo</span>
              </div>
              <span className="logo-slogan hide-on-mobile">
                It starts with a step. We’ll walk the mile with you.
              </span>
            </Link>

            {/* Centered Search Bar */}
            <form onSubmit={handleSearch} className="navbar-search-form">
              <Search size={17} className="search-icon" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products, brands, skin type..."
                className="navbar-search-input"
              />
              <button type="submit" className="search-submit-btn">
                Search
              </button>
            </form>

            {/* Right Action Icons */}
            <div className="flex items-center gap-4">
              <Link to="/admin" className="nav-action-btn" title="Admin Portal">
                <User size={20} strokeWidth={1.75} />
                <span className="action-label hide-on-mobile">Account</span>
              </Link>

              <Link to="/cart" className="nav-action-btn cart-btn-luxury" title="Shopping Bag">
                <div style={{ position: "relative", display: "flex" }}>
                  <ShoppingBag size={21} strokeWidth={1.75} />
                  {cartItemCount > 0 && (
                    <span className="luxury-cart-badge">
                      {cartItemCount}
                    </span>
                  )}
                </div>
                <span className="action-label hide-on-mobile">Bag</span>
              </Link>
            </div>
          </div>

          {/* Lower Nav Row: Categories Ribbon */}
          <nav className="navbar-categories-ribbon">
            <ul className="flex items-center justify-center gap-6 ribbon-list">
              <li>
                <Link
                  to="/"
                  className={`ribbon-link ${location.pathname === "/" ? "active" : ""}`}
                >
                  Home
                </Link>
              </li>
              {navCategories.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`ribbon-link ${isCurrentActive(item.path) ? "active" : ""}`}
                  >
                    {item.label}
                    {item.badge && <span className="category-micro-badge">{item.badge}</span>}
                  </Link>
                </li>
              ))}
              {secondaryLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`ribbon-link ${location.pathname === item.path ? "active" : ""}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="mobile-drawer-overlay" onClick={() => setMobileMenuOpen(false)}>
            <div className="mobile-drawer-content" onClick={(e) => e.stopPropagation()}>
              <div className="mobile-drawer-header">
                <div className="luxury-brand-logo">
                  <div style={{ display: "flex", alignItems: "baseline", gap: "0.35rem" }}>
                    <span className="logo-main" style={{ fontSize: "1.5rem" }}>Mile</span>
                    <span className="logo-sub" style={{ fontSize: "0.75rem" }}>Cosmo</span>
                  </div>
                  <span className="logo-slogan" style={{ fontSize: "0.65rem", marginTop: "2px" }}>
                    It starts with a step. We’ll walk the mile with you.
                  </span>
                </div>
                <button className="btn-icon" onClick={() => setMobileMenuOpen(false)}>
                  <X size={22} />
                </button>
              </div>

              {/* Mobile Search */}
              <form onSubmit={handleSearch} style={{ margin: "1rem 0" }}>
                <div style={{ position: "relative" }}>
                  <Search size={16} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--text-body)" }} />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products..."
                    className="input-field"
                    style={{ paddingLeft: "2.3rem", width: "100%", fontSize: "0.9rem" }}
                  />
                </div>
              </form>

              {/* Mobile Links */}
              <ul className="mobile-menu-links">
                <li>
                  <Link to="/" onClick={() => setMobileMenuOpen(false)}>
                    Home
                  </Link>
                </li>
                {navCategories.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path} onClick={() => setMobileMenuOpen(false)}>
                      {item.label}
                    </Link>
                  </li>
                ))}
                {secondaryLinks.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path} onClick={() => setMobileMenuOpen(false)}>
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li style={{ borderTop: "1px solid var(--border-light)", paddingTop: "0.75rem", marginTop: "0.5rem" }}>
                  <Link to="/admin" onClick={() => setMobileMenuOpen(false)}>
                    Admin Login
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Navbar;
