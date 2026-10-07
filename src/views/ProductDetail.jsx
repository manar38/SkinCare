import React, { useContext, useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ProductContext } from "../viewmodels/ProductContext";
import { CartContext } from "../viewmodels/CartContext";
import {
  ArrowLeft,
  ShoppingBag,
  Check,
  Star,
  Shield,
  Truck,
} from "lucide-react";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getProductById } = useContext(ProductContext);
  const { addToCart } = useContext(CartContext);
  const [product, setProduct] = useState(null);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const found = getProductById(id);
    if (found) {
      setProduct(found);
    }
  }, [id, getProductById]);

  if (!product) {
    return (
      <div
        className="container"
        style={{ padding: "5rem 0", textAlign: "center" }}
      >
        <h2>Product not found</h2>
        <button
          onClick={() => navigate("/products")}
          className="btn btn-outline"
          style={{ marginTop: "1rem" }}
        >
          Back to Products
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div
      className="container animate-fade-in"
      style={{ padding: "3rem 1.5rem" }}
    >
      <button
        onClick={() => navigate(-1)}
        className="btn btn-outline"
        style={{ marginBottom: "2rem", padding: "0.5rem 1rem" }}
      >
        <ArrowLeft size={16} /> Back
      </button>

      <div className="grid md:grid-cols-2 gap-8" style={{ overflow: "hidden" }}>
        <div
          style={{
            backgroundColor: "var(--bg-secondary)",
            borderRadius: "var(--radius-lg)",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "2rem",
            minHeight: "450px"
          }}
        >
          <img
            src={product.image}
            alt={product.name}
            style={{
              maxWidth: "100%",
              maxHeight: "450px",
              objectFit: "contain",
            }}
          />
        </div>

        <div
          className="flex flex-col justify-center"
          style={{ padding: "1rem 0" }}
        >
          <span
            className="badge"
            style={{ alignSelf: "flex-start", marginBottom: "1rem" }}
          >
            {product.category}
          </span>
          <h1 style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>
            {product.name}
          </h1>

          <div
            className="flex items-center gap-2"
            style={{ marginBottom: "1.5rem" }}
          >
            <div
              className="flex items-center gap-1"
              style={{ color: "#fbbf24" }}
            >
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} size={18} fill="currentColor" />
              ))}
            </div>
            <span style={{ color: "var(--text-body)", fontSize: "0.9rem" }}>
              (128 reviews)
            </span>
          </div>

          <p
            style={{
              fontSize: "2rem",
              fontWeight: "700",
              color: "var(--primary-dark)",
              marginBottom: "1.5rem",
            }}
          >
            {product.price} ج.م
          </p>
          <p
            style={{
              color: "var(--text-body)",
              fontSize: "1.05rem",
              marginBottom: "2rem",
              lineHeight: "1.8",
            }}
          >
            {product.description}
          </p>

          <div
            className="flex flex-col gap-2"
            style={{
              marginBottom: "2rem",
              padding: "1rem",
              backgroundColor: "var(--primary-light)",
              borderRadius: "var(--radius-md)",
            }}
          >
            <div
              className="flex items-center gap-2"
              style={{ fontSize: "0.9rem", color: "var(--text-dark)" }}
            >
              <Truck size={16} color="var(--primary-dark)" /> توصيل لجميع أنحاء
              مصر
            </div>
            <div
              className="flex items-center gap-2"
              style={{ fontSize: "0.9rem", color: "var(--text-dark)" }}
            >
              <Shield size={16} color="var(--primary-dark)" /> منتج أصلي 100%
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            className={`btn ${added ? "btn-outline" : "btn-primary"}`}
            style={{ width: "100%", padding: "1rem", fontSize: "1.1rem" }}
            disabled={added}
          >
            {added ? (
              <>
                <Check size={20} /> Added to Cart
              </>
            ) : (
              <>
                <ShoppingBag size={20} /> Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
