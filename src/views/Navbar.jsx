import React, { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ShoppingBag, Search, Menu, X, User, Heart, LogOut, Shield } from "lucide-react";
import { CartContext } from "../viewmodels/CartContext";
import { WishlistContext } from "../viewmodels/WishlistContext";
import { useAuth } from "../viewmodels/AuthContext";
import AuthModal from "./components/AuthModal";

// One sign-in button: customers stay on the store; admin/sub_admin go to /admin.
const SHOW_CUSTOMER_LOGIN = true;

/**
 * Ordered strictly from left to right as requested:
 * HOME → ALL PRODUCTS → HAIR CARE → SKIN CARE → BODY CARE → KIDS → MAKE UP → KOREAN → BUNDLES → ABOUT US → CONTACT
 */
const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "All Products", path: "/products" },
  { label: "Hair Care", path: "/products?cat=Hair%20Care" },
  { label: "Skin Care", path: "/products?cat=Skin%20Care" },
  { label: "Body Care", path: "/products?cat=Body%20Care" },
  { label: "Kids", path: "/products?cat=Kids" },
  { label: "Make Up", path: "/products?cat=Makeup" },
  { label: "Korean", path: "/products?cat=Korean" },
  { label: "Bundles", path: "/bundles" },
  { label: "About Us", path: "/about" },
  { label: "Contact", path: "/contact" },
];

const Navbar = () => {
  const { cartItemCount } = useContext(CartContext);
  const { wishlistCount } = useContext(WishlistContext);
  const { currentUser, logout, isStaff } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
      setMobileMenuOpen(false);
    }
  };

  /**
   * Accurate active state detection for any route and category query
   */
  const isLinkActive = (targetPath) => {
    // 1. Home
    if (targetPath === "/") {
      return location.pathname === "/";
    }

    // 2. All Products: active when on /products and no category query or ?cat=All
    if (targetPath === "/products") {
      if (location.pathname !== "/products") return false;
      const searchParams = new URLSearchParams(location.search);
      const cat = searchParams.get("cat");
      return !cat || cat === "All";
    }

    // 3. Category filtered product paths (e.g. /products?cat=Hair%20Care)
    if (targetPath.startsWith("/products?cat=")) {
      if (location.pathname !== "/products") return false;
      const targetCat = decodeURIComponent(targetPath.replace("/products?cat=", ""));
      const searchParams = new URLSearchParams(location.search);
      return searchParams.get("cat") === targetCat;
    }

    // 4. Standalone routes (/bundles, /about, /contact)
    return location.pathname === targetPath;
  };

  return (
    <header className="navbar-luxury">
      <div className="container">
        {/* Upper Nav Row: Logo (Left) ——— Search Bar (Center) ——— Bag | Sign In | Wishlist (Right) */}
        <div
          className="flex items-center justify-between"
          style={{ padding: "0.75rem 0", gap: "1.5rem" }}
        >
          {/* Mobile Hamburger Button */}
          <button
            className="mobile-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* 1. Brand Logo (Left Side) */}
          <Link to="/" className="luxury-brand-logo" style={{ flexShrink: 0 }}>
            <img src="/logo.png" alt="Mile Cosmo" className="brand-logo-img" />
          </Link>

          {/* 2. Centered Search Bar */}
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

          {/* 3. Right Action Icons: Bag | Sign In | Wishlist */}
          <div className="flex items-center gap-2 lg:gap-3" style={{ flexShrink: 0 }}>
            {/* Bag */}
            <Link to="/cart" className="nav-action-btn" title="Shopping Bag">
              <div style={{ position: "relative", display: "flex" }}>
                <ShoppingBag size={21} strokeWidth={1.75} />
                {cartItemCount > 0 && (
                  <span className="luxury-cart-badge">{cartItemCount}</span>
                )}
              </div>
              <span className="action-label hide-on-mobile">Bag</span>
            </Link>

            {/* Sign In / Account — disabled: customers shop as guests */}
            {SHOW_CUSTOMER_LOGIN && (
            <div style={{ position: "relative" }}>
              {currentUser ? (
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="nav-action-btn"
                  title={currentUser.displayName || currentUser.email}
                >
                  <div className="user-avatar-badge">
                    {(currentUser.displayName || currentUser.email || "U")[0].toUpperCase()}
                  </div>
                  <span className="action-label hide-on-mobile">
                    {currentUser.displayName?.split(" ")[0] || "Account"}
                  </span>
                </button>
              ) : (
                <button
                  onClick={() => setAuthModalOpen(true)}
                  className="nav-action-btn"
                  title="Sign In / Register"
                >
                  <User size={20} strokeWidth={1.75} />
                  <span className="action-label hide-on-mobile">Sign In</span>
                </button>
              )}

              {/* User Dropdown Menu */}
              {currentUser && userDropdownOpen && (
                <div className="user-dropdown-menu">
                  <div className="user-dropdown-header">
                    <p style={{ fontWeight: "600", fontSize: "0.875rem", color: "var(--text-dark)" }}>
                      {currentUser.displayName || "Customer"}
                    </p>
                    <p style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                      {currentUser.email}
                    </p>
                  </div>

                  {isStaff && (
                  <Link
                    to="/admin"
                    onClick={() => setUserDropdownOpen(false)}
                    className="user-dropdown-item"
                  >
                    <Shield size={16} />
                    <span>Admin Portal</span>
                  </Link>
                  )}

                  <button
                    onClick={() => {
                      logout();
                      setUserDropdownOpen(false);
                    }}
                    className="user-dropdown-item"
                    style={{ color: "var(--danger)" }}
                  >
                    <LogOut size={16} />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
            )}

            {/* Wishlist */}
            <Link to="/wishlist" className="nav-action-btn" title="Wishlist">
              <div style={{ position: "relative", display: "flex" }}>
                <Heart
                  size={21}
                  strokeWidth={1.75}
                  color={wishlistCount > 0 ? "var(--burgundy-600)" : "currentColor"}
                  fill={wishlistCount > 0 ? "var(--burgundy-100)" : "none"}
                />
                {wishlistCount > 0 && (
                  <span className="luxury-cart-badge">{wishlistCount}</span>
                )}
              </div>
              <span className="action-label hide-on-mobile">Wishlist</span>
            </Link>
          </div>
        </div>

        {/* Mobile Visible Search Bar */}
        <div className="mobile-search-wrapper">
          <form onSubmit={handleSearch} className="mobile-search-form">
            <Search size={16} className="search-icon" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products, brands, skin type..."
              className="mobile-search-input"
            />
            <button type="submit" className="mobile-search-submit-btn">
              Search
            </button>
          </form>
        </div>

        {/* Lower Nav Row: Categories Ribbon (Left-to-Right Ordered) */}
        <nav className="navbar-categories-ribbon">
          <ul className="ribbon-list">
            {NAV_LINKS.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`ribbon-link ${isLinkActive(item.path) ? "active" : ""}`}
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
                <img
                  src="/logo.png"
                  alt="Mile Cosmo"
                  className="brand-logo-img"
                  style={{ height: "42px" }}
                />
              </div>
              <button className="btn-icon" onClick={() => setMobileMenuOpen(false)}>
                <X size={22} />
              </button>
            </div>

            {/* Mobile Search */}
            <form onSubmit={handleSearch} style={{ margin: "1rem 0" }}>
              <div style={{ position: "relative" }}>
                <Search
                  size={16}
                  style={{
                    position: "absolute",
                    left: "12px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "var(--text-muted)",
                  }}
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="input-field"
                  style={{ paddingLeft: "2.3rem", fontSize: "0.9rem" }}
                />
              </div>
            </form>

            {/* Mobile Links */}
            <ul className="mobile-menu-links">
              {NAV_LINKS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={isLinkActive(item.path) ? "active" : ""}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}

              <li
                style={{
                  borderTop: "1px solid var(--border-light)",
                  paddingTop: "0.75rem",
                  marginTop: "0.5rem",
                }}
              >
                <Link
                  to="/cart"
                  onClick={() => setMobileMenuOpen(false)}
                  style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
                    <ShoppingBag size={16} color="var(--burgundy-600)" />
                    Shopping Bag
                  </span>
                  {cartItemCount > 0 && (
                    <span className="luxury-cart-badge" style={{ position: "static" }}>
                      {cartItemCount}
                    </span>
                  )}
                </Link>
              </li>

              <li>
                <Link
                  to="/wishlist"
                  onClick={() => setMobileMenuOpen(false)}
                  style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
                    <Heart
                      size={16}
                      color="var(--burgundy-600)"
                      fill={wishlistCount > 0 ? "var(--burgundy-600)" : "none"}
                    />
                    Wishlist
                  </span>
                  {wishlistCount > 0 && (
                    <span className="luxury-cart-badge" style={{ position: "static" }}>
                      {wishlistCount}
                    </span>
                  )}
                </Link>
              </li>

              {SHOW_CUSTOMER_LOGIN && (
              <li
                style={{
                  borderTop: "1px solid var(--border-light)",
                  paddingTop: "0.75rem",
                  marginTop: "0.5rem",
                }}
              >
                {currentUser ? (
                  <div className="flex flex-col gap-2">
                    <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                      Signed in as <strong>{currentUser.displayName || currentUser.email}</strong>
                    </span>
                    {isStaff && (
                    <Link
                      to="/admin"
                      onClick={() => setMobileMenuOpen(false)}
                      style={{ fontWeight: "600" }}
                    >
                      Admin Portal
                    </Link>
                    )}
                    <button
                      onClick={() => {
                        logout();
                        setMobileMenuOpen(false);
                      }}
                      style={{
                        background: "none",
                        border: "none",
                        color: "var(--danger)",
                        cursor: "pointer",
                        textAlign: "left",
                        padding: 0,
                        fontSize: "0.9rem",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                      }}
                    >
                      <LogOut size={16} /> Sign Out
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setAuthModalOpen(true);
                    }}
                    className="btn btn-primary"
                    style={{ width: "100%", justifyContent: "center" }}
                  >
                    <User size={16} /> Sign In
                  </button>
                )}
              </li>
              )}
            </ul>
          </div>
        </div>
      )}

      {/* Customer auth modal disabled (guest checkout only) */}
      {SHOW_CUSTOMER_LOGIN && (
        <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
      )}
    </header>
  );
};

export default Navbar;