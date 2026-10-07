import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../viewmodels/CartContext";
import { Trash2, ArrowRight, ShoppingBag } from "lucide-react";

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, cartTotal } =
    useContext(CartContext);
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div
        className="container"
        style={{ padding: "5rem 1.5rem", textAlign: "center" }}
      >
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
      <h1 style={{ marginBottom: "2rem" }}>Shopping Cart</h1>

      <div className="grid md:grid-cols-3 gap-8">
        <div style={{ gridColumn: "span 2" }} className="flex flex-col gap-4">
          {cart.map((item) => (
            <div
              key={item.product.id}
              className="card flex items-center justify-between"
              style={{ padding: "1rem" }}
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  style={{
                    width: "80px",
                    height: "80px",
                    objectFit: "cover",
                    borderRadius: "var(--radius-md)",
                  }}
                />
                <div>
                  <h3 style={{ fontSize: "1.1rem", marginBottom: "0.25rem" }}>
                    {item.product.name}
                  </h3>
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
                      updateQuantity(item.product.id, item.quantity - 1)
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
                      updateQuantity(item.product.id, item.quantity + 1)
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
                  onClick={() => removeFromCart(item.product.id)}
                  className="btn-icon"
                  style={{ backgroundColor: "var(--danger)", color: "white" }}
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
              style={{ marginBottom: "1rem", color: "var(--text-body)" }}
            >
              <span>Subtotal</span>
              <span>{cartTotal} ج.م</span>
            </div>
            <div
              className="flex justify-between"
              style={{ marginBottom: "1rem", color: "var(--text-body)" }}
            >
              <span>Shipping</span>
              <span style={{ color: "var(--primary-dark)", fontWeight: "600" }}>
                Free
              </span>
            </div>
            <div
              style={{
                borderTop: "1px solid var(--primary-base)",
                margin: "1rem 0",
              }}
            ></div>
            <div
              className="flex justify-between"
              style={{
                marginBottom: "2rem",
                fontSize: "1.25rem",
                fontWeight: "700",
              }}
            >
              <span>Total</span>
              <span>{cartTotal} ج.م</span>
            </div>
            <button
              onClick={() => navigate("/checkout")}
              className="btn btn-primary"
              style={{ width: "100%", padding: "1rem" }}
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
