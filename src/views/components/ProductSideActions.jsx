import React from "react";
import { ShoppingBag, Heart, Eye, Check } from "lucide-react";
import { useQuickView } from "../../viewmodels/QuickViewContext";

const ProductSideActions = ({
  product,
  isFav = false,
  isAdded = false,
  onAddToCart,
  onToggleWishlist,
  onQuickView,
}) => {
  const { openQuickView } = useQuickView();

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onAddToCart) {
      onAddToCart(e, product);
    }
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onToggleWishlist) {
      onToggleWishlist(e, product);
    }
  };

  const handleView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onQuickView) {
      onQuickView(e, product);
    } else {
      openQuickView(product);
    }
  };

  return (
    <div
      className="product-side-actions"
      onClick={(e) => {
        // Prevent clicking the container from triggering card navigation
        e.stopPropagation();
      }}
    >
      {/* 1. Quick Add / Shopping Bag Button */}
      <button
        type="button"
        className={`side-action-btn side-action-cart ${isAdded ? "is-added" : ""}`}
        onClick={handleQuickAdd}
        title={isAdded ? "تمت الإضافة للسلة" : "إضافة سريعة للسلة"}
        aria-label="Quick Add to Bag"
      >
        {isAdded ? (
          <Check size={17} strokeWidth={2.2} />
        ) : (
          <ShoppingBag size={17} strokeWidth={1.75} />
        )}
        <span className="side-action-tooltip">
          {isAdded ? "تمت الإضافة!" : "إضافة سريعة"}
        </span>
      </button>

      {/* 2. Wishlist Heart Button */}
      <button
        type="button"
        className={`side-action-btn side-action-wishlist ${isFav ? "active" : ""}`}
        onClick={handleWishlist}
        title={isFav ? "إزالة من المفضلة" : "أضيفي للمفضلة"}
        aria-label="Toggle Wishlist"
      >
        <Heart
          size={17}
          strokeWidth={1.75}
          fill={isFav ? "var(--burgundy-600)" : "none"}
          stroke={isFav ? "var(--burgundy-600)" : "currentColor"}
        />
        <span className="side-action-tooltip">
          {isFav ? "في المفضلة ❤️" : "المفضلة"}
        </span>
      </button>

      {/* 3. Quick View / Eye Button */}
      <button
        type="button"
        className="side-action-btn side-action-view"
        onClick={handleView}
        title="معاينة سريعة"
        aria-label="Quick View"
      >
        <Eye size={17} strokeWidth={1.75} />
        <span className="side-action-tooltip">معاينة سريعة</span>
      </button>
    </div>
  );
};

export default ProductSideActions;
