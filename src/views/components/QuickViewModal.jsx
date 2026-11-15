import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { X, ShoppingBag, Heart, Star, Check, ArrowRight, ShieldCheck, Truck } from "lucide-react";
import { CartContext } from "../../viewmodels/CartContext";
import { WishlistContext } from "../../viewmodels/WishlistContext";
import ProductImageSlider from "./ProductImageSlider";

const QuickViewModal = ({ product, isOpen, onClose }) => {
  const { addToCart } = useContext(CartContext);
  const { isWishlisted, toggleWishlist } = useContext(WishlistContext);

  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setQuantity(1);
      setIsAdded(false);
      // Lock background scrolling
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !product) return null;

  const isFav = isWishlisted(product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  const handleToggleWishlist = (e) => {
    e.stopPropagation();
    toggleWishlist(product.id, product.name);
  };

  const discountPercent = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : null;

  return (
    <div
      className="quick-view-overlay animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
    >
      <div
        className="quick-view-modal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          className="quick-view-close-btn"
          onClick={onClose}
          aria-label="إغلاق المعاينة"
          title="إغلاق"
        >
          <X size={20} />
        </button>

        <div className="quick-view-grid">
          {/* Product Image Column */}
          <div className="quick-view-image-wrapper">
            <ProductImageSlider
              images={
                Array.isArray(product.images) && product.images.length > 0
                  ? product.images
                  : [product.image]
              }
              alt={product.name}
              variant="card"
              autoPlayInterval={10000}
              showDots={true}
              showArrows={true}
              showCounter={true}
              showThumbnails={false}
            />
            {product.category && (
              <span className="product-badge quick-view-badge">
                {product.category}
              </span>
            )}
            {discountPercent && (
              <span className="quick-view-discount-badge">
                -{discountPercent}%
              </span>
            )}
          </div>

          {/* Product Details Column */}
          <div className="quick-view-details">
            <div className="quick-view-header">
              <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", marginBottom: "0.4rem", flexWrap: "wrap" }}>
                <span className="quick-view-category-tag">
                  {product.category || "Skincare"}
                </span>
                {product.company && (
                  <span
                    style={{
                      fontSize: "0.75rem",
                      fontWeight: 600,
                      color: "var(--burgundy-700)",
                      backgroundColor: "rgba(128, 0, 32, 0.08)",
                      padding: "2px 8px",
                      borderRadius: "12px",
                    }}
                  >
                    {product.companyAr || product.company}
                  </span>
                )}
              </div>
              <h2 id="quick-view-title" className="quick-view-title">
                {product.name}
              </h2>

              {/* Rating */}
              <div className="quick-view-rating">
                <div className="stars-mini">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      size={14}
                      fill="var(--burgundy-600)"
                      stroke="var(--burgundy-600)"
                    />
                  ))}
                </div>
                <span className="rating-num">4.9</span>
                <span className="rating-count">(تقييمات العملاء)</span>
              </div>
            </div>

            {/* Price Strip */}
            <div className="quick-view-price-strip">
              <span className="quick-view-price">
                {product.price}{" "}
                <small style={{ fontSize: "0.85rem", fontWeight: 600 }}>
                  ج.م
                </small>
              </span>
              {product.oldPrice && (
                <span className="quick-view-old-price">
                  {product.oldPrice} ج.م
                </span>
              )}
            </div>

            {/* Description */}
            <p className="quick-view-desc">
              {product.description ||
                "منتج عناية فاخر ومغذي للبشرة بتركيبة غنية تمنحك إشراقة طبيعية وترطيباً عميقاً طوال اليوم."}
            </p>

            {/* Stock & Guarantee perks */}
            <div className="quick-view-perks">
              <span className="quick-view-perk">
                <span className="perk-dot" /> متوفر في المخزون
              </span>
              <span className="quick-view-perk">
                <ShieldCheck size={14} /> أصلي 100%
              </span>
              <span className="quick-view-perk">
                <Truck size={14} /> توصيل لجميع محافظات مصر
              </span>
            </div>

            {/* Quantity and Actions */}
            <div className="quick-view-actions-wrap">
              <div className="quick-view-qty-control">
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="تقليل الكمية"
                >
                  -
                </button>
                <span className="qty-value">{quantity}</span>
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="زيادة الكمية"
                >
                  +
                </button>
              </div>

              {/* Add to Cart button */}
              <button
                type="button"
                className={`btn btn-primary quick-view-add-btn ${
                  isAdded ? "btn-added-state" : ""
                }`}
                onClick={handleAddToCart}
              >
                {isAdded ? (
                  <>
                    <Check size={18} /> تمت الإضافة للسلة!
                  </>
                ) : (
                  <>
                    <ShoppingBag size={18} /> أضيفي للسلة
                  </>
                )}
              </button>

              {/* Wishlist Button */}
              <button
                type="button"
                className={`quick-view-wishlist-btn ${isFav ? "active" : ""}`}
                onClick={handleToggleWishlist}
                title={isFav ? "إزالة من المفضلة" : "أضيفي للمفضلة"}
                aria-label="Toggle wishlist"
              >
                <Heart
                  size={18}
                  fill={isFav ? "var(--burgundy-600)" : "none"}
                  stroke={isFav ? "var(--burgundy-600)" : "currentColor"}
                />
              </button>
            </div>

            {/* Link to Full Product Page */}
            <div className="quick-view-footer-link">
              <Link
                to={`/product/${product.id}`}
                onClick={onClose}
                className="view-full-details-link"
              >
                <span>عرض صفحة المنتج والتفاصيل الكاملة</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;
