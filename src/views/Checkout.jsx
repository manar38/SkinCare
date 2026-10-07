import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../viewmodels/CartContext";
import { CheckCircle, CreditCard, Banknote } from "lucide-react";

const Checkout = () => {
  const { cartTotal, clearCart, cart } = useContext(CartContext);
  const navigate = useNavigate();
  const [isSuccess, setIsSuccess] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("cod");

  const handleSubmit = (e) => {
    e.preventDefault();
    setTimeout(() => {
      clearCart();
      setIsSuccess(true);
    }, 1500);
  };

  if (cart.length === 0 && !isSuccess) {
    navigate("/cart");
    return null;
  }

  if (isSuccess) {
    return (
      <div
        className="container animate-fade-in"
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
          <CheckCircle size={64} color="var(--primary-dark)" />
        </div>
        <h1 style={{ marginBottom: "1rem" }}>Order Placed Successfully!</h1>
        <p
          style={{
            color: "var(--text-body)",
            marginBottom: "2rem",
            fontSize: "1.1rem",
          }}
        >
          Thank you for your order! We will contact you shortly to confirm
          delivery details.
        </p>
        <button onClick={() => navigate("/")} className="btn btn-primary">
          Return to Home
        </button>
      </div>
    );
  }

  return (
    <div
      className="container animate-fade-in"
      style={{ padding: "3rem 1.5rem" }}
    >
      <h1 style={{ marginBottom: "2rem" }}>Checkout</h1>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="card">
          <h2 style={{ marginBottom: "1.5rem", fontSize: "1.5rem" }}>
            Shipping & Payment
          </h2>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-4">
              <div className="input-group">
                <label>First Name</label>
                <input type="text" className="input-field" required />
              </div>
              <div className="input-group">
                <label>Last Name</label>
                <input type="text" className="input-field" required />
              </div>
            </div>
            <div className="input-group">
              <label>Phone Number</label>
              <input
                type="tel"
                className="input-field"
                placeholder="01xxxxxxxxx"
                required
              />
            </div>
            <div className="input-group">
              <label>Address</label>
              <input
                type="text"
                className="input-field"
                placeholder="العنوان بالتفصيل"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="input-group">
                <label>City</label>
                <input
                  type="text"
                  className="input-field"
                  placeholder="المدينة"
                  required
                />
              </div>
              <div className="input-group">
                <label>Governorate</label>
                <select className="input-field" required>
                  <option value="">اختاري المحافظة</option>
                  <option value="cairo">Cairo - القاهرة</option>
                  <option value="giza">Giza - الجيزة</option>
                  <option value="alex">Alexandria - الإسكندرية</option>
                  <option value="mansoura">Mansoura - المنصورة</option>
                  <option value="tanta">Tanta - طنطا</option>
                  <option value="aswan">Aswan - أسوان</option>
                  <option value="luxor">Luxor - الأقصر</option>
                  <option value="other">Other - أخرى</option>
                </select>
              </div>
            </div>

            <div
              style={{
                borderTop: "1px solid var(--primary-base)",
                margin: "2rem 0 1rem",
              }}
            ></div>
            <h3 style={{ marginBottom: "1rem", fontSize: "1.25rem" }}>
              Payment Method
            </h3>

            <div
              className="flex flex-col gap-4"
              style={{ marginBottom: "1.5rem" }}
            >
              <label
                className="flex items-center gap-3"
                style={{
                  padding: "1rem",
                  border: `2px solid ${paymentMethod === "cod" ? "var(--primary-dark)" : "var(--primary-light)"}`,
                  borderRadius: "var(--radius-md)",
                  cursor: "pointer",
                  backgroundColor:
                    paymentMethod === "cod"
                      ? "var(--primary-light)"
                      : "transparent",
                  transition: "all 0.2s",
                }}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cod"
                  checked={paymentMethod === "cod"}
                  onChange={() => setPaymentMethod("cod")}
                />
                <Banknote size={22} color="var(--primary-dark)" />
                <div>
                  <div style={{ fontWeight: "600" }}>Cash on Delivery</div>
                  <div
                    style={{ fontSize: "0.85rem", color: "var(--text-body)" }}
                  >
                    الدفع عند الاستلام
                  </div>
                </div>
              </label>

              <label
                className="flex items-center gap-3"
                style={{
                  padding: "1rem",
                  border: `2px solid ${paymentMethod === "card" ? "var(--primary-dark)" : "var(--primary-light)"}`,
                  borderRadius: "var(--radius-md)",
                  cursor: "pointer",
                  backgroundColor:
                    paymentMethod === "card"
                      ? "var(--primary-light)"
                      : "transparent",
                  transition: "all 0.2s",
                }}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="card"
                  checked={paymentMethod === "card"}
                  onChange={() => setPaymentMethod("card")}
                />
                <CreditCard size={22} color="var(--primary-dark)" />
                <div>
                  <div style={{ fontWeight: "600" }}>Credit / Debit Card</div>
                  <div
                    style={{ fontSize: "0.85rem", color: "var(--text-body)" }}
                  >
                    بطاقة ائتمان أو خصم
                  </div>
                </div>
              </label>
            </div>

            {paymentMethod === "card" && (
              <>
                <div className="input-group">
                  <label>Card Number</label>
                  <input
                    type="text"
                    className="input-field"
                    placeholder="0000 0000 0000 0000"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="input-group">
                    <label>Expiry (MM/YY)</label>
                    <input
                      type="text"
                      className="input-field"
                      placeholder="MM/YY"
                      required
                    />
                  </div>
                  <div className="input-group">
                    <label>CVC</label>
                    <input
                      type="text"
                      className="input-field"
                      placeholder="123"
                      required
                    />
                  </div>
                </div>
              </>
            )}

            <button
              type="submit"
              className="btn btn-primary"
              style={{
                width: "100%",
                padding: "1rem",
                marginTop: "1rem",
                fontSize: "1.1rem",
              }}
            >
              {paymentMethod === "card"
                ? `Pay ${cartTotal} ج.م`
                : `Place Order (${cartTotal} ج.م)`}
            </button>
          </form>
        </div>

        <div>
          <div
            className="card"
            style={{ backgroundColor: "var(--primary-light)", border: "none" }}
          >
            <h3 style={{ marginBottom: "1.5rem" }}>Order Summary</h3>
            <div
              className="flex flex-col gap-4"
              style={{ marginBottom: "2rem" }}
            >
              {cart.map((item) => (
                <div
                  key={item.product.id}
                  className="flex justify-between items-center"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      style={{
                        width: "50px",
                        height: "50px",
                        objectFit: "cover",
                        borderRadius: "var(--radius-md)",
                      }}
                    />
                    <div>
                      <p style={{ fontWeight: "500", fontSize: "0.9rem" }}>
                        {item.product.name}
                      </p>
                      <p
                        style={{
                          color: "var(--text-body)",
                          fontSize: "0.8rem",
                        }}
                      >
                        Qty: {item.quantity}
                      </p>
                    </div>
                  </div>
                  <p style={{ fontWeight: "600" }}>
                    {item.product.price * item.quantity} ج.م
                  </p>
                </div>
              ))}
            </div>
            <div
              style={{
                borderTop: "1px solid rgba(0,0,0,0.1)",
                margin: "1rem 0",
                paddingTop: "1rem",
              }}
            >
              <div
                className="flex justify-between"
                style={{ marginBottom: "0.5rem", color: "var(--text-body)" }}
              >
                <span>Shipping</span>
                <span
                  style={{ color: "var(--primary-dark)", fontWeight: "600" }}
                >
                  Free
                </span>
              </div>
              <div
                className="flex justify-between"
                style={{ fontSize: "1.25rem", fontWeight: "700" }}
              >
                <span>Total</span>
                <span>{cartTotal} ج.م</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
