import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../viewmodels/CartContext";
import { getResponsiveImageProps } from "../services/storageService";
import { Trash2, ArrowRight, ShoppingBag, Tag } from "lucide-react";
import SEO from "./components/SEO";

const Cart = () => {
  const {
    cart,
    updateQuantity,
    removeFromCart,
    cartTotal,
    appliedCoupon,
    discountAmount,
    finalTotal,
  } = useContext(CartContext);
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div
        className="container"
        style={{ padding: "5rem 1.5rem", textAlign: "center" }}
      >
        <SEO title="Shopping Bag" noindex={true} />
        <div
          style={{
            display: "inline-block",
            padding: "2rem",
            backgroundColor: "var(--primary-light)",
            borderRadius: "50%",
            marginBottom: "2rem",
          }}
        >
          <ShoppingBag size={48} color="var(--primary-dark)" />
        </div>
        <h2>Your cart is empty</h2>
        <p style={{ color: "var(--text-body)", marginBottom: "2rem" }}>
          Looks like you haven't added any products yet.
        </p>
        <Link to="/products" className="btn btn-primary">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div
      className="container animate-fade-in"
      style={{ padding: "3rem 1.5rem" }}
    >
      <SEO title="Shopping Bag" noindex={true} />
      <h1 style={{ marginBottom: "2rem" }}>Shopping Cart (سلة المشتريات)</h1>

      <div className="grid md:grid-cols-3 gap-8">
        <div style={{ gridColumn: "span 2" }} className="flex flex-col gap-4">
          {cart.map((item) => (
            <div
              key={`${item.product.id}::${item.variant || "default"}`}
              className="card flex items-center justify-between"
              style={{ padding: "1rem" }}
            >
              <div className="flex items-center gap-4">
                <img
                  {...getResponsiveImageProps(item.product.image, "thumb")}
                  alt={item.product.name}
                  loading="lazy"
                  decoding="async"
                  style={{
                    width: "80px",
                    height: "80px",
                    objectFit: "contain",
                    backgroundColor: "#FFFFFF",
                    padding: "4px",
                    borderRadius: "var(--radius-md)",
                    border: "1px solid var(--border-light)",
                  }}
                />
                <div>
                  <h3 style={{ fontSize: "1.1rem", marginBottom: "0.25rem" }}>
                    {item.product.name}
                  </h3>
                  {item.variant && (
                    <span
                      style={{
                        display: "inline-block",
                        fontSize: "0.8rem",
                        fontWeight: 600,
                        color: "var(--burgundy-700)",
                        backgroundColor: "rgba(128, 0, 32, 0.08)",
                        padding: "0.15rem 0.55rem",
                        borderRadius: "var(--radius-md)",
                        marginBottom: "0.25rem",
                      }}
                    >
                      {item.variant}
                    </span>
                  )}
                  <p
                    style={{ color: "var(--primary-dark)", fontWeight: "600" }}
                  >
                    {item.product.price} ج.م
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div
                  className="flex items-center"
                  style={{
                    border: "1px solid var(--primary-base)",
                    borderRadius: "var(--radius-md)",
                    overflow: "hidden",
                  }}
                >
                  <button
                    onClick={() =>
                      updateQuantity(item.product.id, item.quantity - 1, item.variant)
                    }
                    style={{
                      padding: "0.5rem 0.75rem",
                      border: "none",
                      background: "var(--bg-color)",
                      cursor: "pointer",
                      fontWeight: "600",
                      fontSize: "1.1rem",
                    }}
                  >
                    -
                  </button>
                  <span style={{ padding: "0 0.75rem", fontWeight: "500" }}>
                    {item.quantity}
                  </span>
                  <button
                    onClick={() =>
                      updateQuantity(item.product.id, item.quantity + 1, item.variant)
                    }
                    style={{
                      padding: "0.5rem 0.75rem",
                      border: "none",
                      background: "var(--bg-color)",
                      cursor: "pointer",
                      fontWeight: "600",
                      fontSize: "1.1rem",
                    }}
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={() => removeFromCart(item.product.id, item.variant)}
                  className="btn-icon"
                  style={{ backgroundColor: "var(--burgundy-700)", color: "var(--beige-50)" }}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div>
          <div className="card" style={{ position: "sticky", top: "100px" }}>
            <h3 style={{ marginBottom: "1.5rem" }}>Order Summary</h3>
            <div
              className="flex justify-between"
              style={{ marginBottom: "0.85rem", color: "var(--text-body)" }}
            >
              <span>Subtotal (المجموع الفرعي)</span>
              <span>{cartTotal} ج.م</span>
            </div>

            {appliedCoupon && discountAmount > 0 && (
              <div
                className="flex justify-between animate-fade-in"
                style={{ marginBottom: "0.85rem", color: "var(--burgundy-700)", fontWeight: 600 }}
              >
                <span className="flex items-center gap-1">
                  <Tag size={14} /> كود الخصم ({appliedCoupon.code})
                </span>
                <span>-{discountAmount} ج.م</span>
              </div>
            )}

            <div
              className="flex justify-between"
              style={{ marginBottom: "0.85rem", color: "var(--text-body)" }}
            >
              <span>Shipping (الشحن)</span>
              <span style={{ color: "var(--primary-dark)", fontWeight: "600" }}>
                Free / مجاناً
              </span>
            </div>

            <div
              style={{
                backgroundColor: "var(--primary-light)",
                borderRadius: "var(--radius-sm)",
                padding: "0.6rem 0.8rem",
                fontSize: "0.8rem",
                color: "var(--text-dark)",
                marginBottom: "1rem",
                display: "flex",
                alignItems: "center",
                gap: "0.4rem",
              }}
            >
              <Tag size={14} color="var(--primary-dark)" />
              <span>يمكنكِ إضافة أو تعديل <strong>كود الخصم</strong> في صفحة الدفع!</span>
            </div>

            <div
              style={{
                borderTop: "1px solid var(--primary-base)",
                margin: "1rem 0",
              }}
            ></div>
            <div
              className="flex justify-between items-baseline"
              style={{
                marginBottom: "1.5rem",
                fontSize: "1.3rem",
                fontWeight: "700",
              }}
            >
              <span>Total (الإجمالي)</span>
              <div style={{ textAlign: "right" }}>
                {discountAmount > 0 && (
                  <span
                    style={{
                      textDecoration: "line-through",
                      color: "var(--beige-600)",
                      fontSize: "0.95rem",
                      marginLeft: "0.5rem",
                      fontWeight: "normal",
                    }}
                  >
                    {cartTotal} ج.م
                  </span>
                )}
                <span>{finalTotal} ج.م</span>
              </div>
            </div>
            <button
              onClick={() => navigate("/checkout")}
              className="btn btn-primary"
              style={{ width: "100%", padding: "1rem", fontSize: "1.05rem" }}
            >
              Proceed to Checkout <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
