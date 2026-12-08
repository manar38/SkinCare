import React from "react";
import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import ProductSideActions from "./ProductSideActions";
import ProductImageSlider from "./ProductImageSlider";

const ProductCard = ({
  product,
  isFav = false,
  isAdded = false,
  onAddToCart,
  onToggleWishlist,
  showRating = false,
  showDescription = false,
  actionLabel = null,
}) => {
  if (!product) return null;

  const badgeText = product.badge || product.category;

  return (
    <Link
      to={`/product/${product.id}`}
      className="product-card luxury-store-card"
    >
      {/* Image & Hover Actions */}
      <div className="product-image-container">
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

        {badgeText && <span className="product-badge">{badgeText}</span>}

        <ProductSideActions
          product={product}
          isFav={isFav}
          isAdded={isAdded}
          onAddToCart={onAddToCart}
          onToggleWishlist={onToggleWishlist}
        />
      </div>

      {/* Card Body */}
      <div className="product-card-body product-card-body-centered">
        {showRating && (
          <div className="card-rating-strip justify-center">
            <div className="stars-mini">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  size={12}
                  fill="var(--burgundy-600)"
                  stroke="var(--burgundy-600)"
                />
              ))}
            </div>
            <span className="rating-num">{product.rating || "4.9"}</span>
          </div>
        )}

        {(product.brand || product.company) && (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.35rem", margin: "0.25rem 0" }}>
            <span
              style={{
                fontSize: "0.72rem",
                fontWeight: 700,
                color: "var(--burgundy-700)",
                backgroundColor: "rgba(128, 0, 32, 0.06)",
                padding: "2px 8px",
                borderRadius: "999px",
                letterSpacing: "0.3px",
              }}
            >
              {product.brand || product.company}
            </span>
            {product.company && product.brand && !product.company.toLowerCase().includes(product.brand.toLowerCase()) && (
              <span
                style={{
                  fontSize: "0.68rem",
                  color: "var(--text-muted)",
                  fontWeight: 500,
                }}
              >
                ({product.company.split(" ")[0]})
              </span>
            )}
          </div>
        )}

        <h3 className="product-title text-center" title={product.name}>
          {product.name}
        </h3>

        {showDescription && product.description && (
          <p
            style={{
              fontSize: "0.85rem",
              color: "var(--text-body)",
              marginBottom: "0.75rem",
              textAlign: "center",
              flex: 1,
            }}
          >
            {product.description.substring(0, 75)}...
          </p>
        )}

        <div
          className="flex justify-center items-center mt-auto w-full"
          style={{ paddingTop: "0.75rem", gap: "0.5rem" }}
        >
          <div className="text-center">
            <span className="product-price">
              {product.price}{" "}
              <small style={{ fontSize: "0.75rem", fontWeight: 500 }}>
                ج.م
              </small>
            </span>
            {product.oldPrice && (
              <span className="old-price-strike">{product.oldPrice} ج.م</span>
            )}
          </div>

          {actionLabel && (
            <span className="details-chip-link">{actionLabel}</span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;

