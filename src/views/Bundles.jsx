import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { ProductContext } from "../viewmodels/ProductContext";
import { CartContext } from "../viewmodels/CartContext";
import { ShoppingBag, Check } from "lucide-react";

const Bundles = () => {
  const { products } = useContext(ProductContext);
  const { addToCart } = useContext(CartContext);
  const [addedId, setAddedId] = React.useState(null);

  const bundleProducts = products.filter(
    (p) => p.category?.toLowerCase() === "bundles" || p.category?.toLowerCase() === "routines"
  );

  const handleAddToCart = (e, bundle) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(bundle, 1);
    setAddedId(bundle.id);
    setTimeout(() => setAddedId(null), 2000);
  };

  return (
    <div className="container animate-fade-in" style={{ padding: "3rem 1.5rem 5rem" }}>
      {/* Title */}
      <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
        <h1 className="section-title">Bundles</h1>
      </div>

      {/* Compact 4-Column Grid */}
      <div className="grid grid-cols-4 md-grid-cols-4 sm-grid-cols-2 gap-6">
        {bundleProducts.map((bundle) => (
          <Link
            to={`/product/${bundle.id}`}
            key={bundle.id}
            className="product-card"
            style={{
              display: "flex",
              flexDirection: "column",
              height: "100%",
            }}
          >
            {/* Compact Image Container */}
            <div className="product-image-container">
              <img
                src={bundle.image}
                alt={bundle.name}
              />
              <span className="product-badge">{bundle.badge || "Bundle"}</span>

              <button
                className="product-add-btn"
                onClick={(e) => handleAddToCart(e, bundle)}
                style={{
                  padding: "0.6rem",
                  fontSize: "0.75rem",
                  backgroundColor: addedId === bundle.id ? "#2e7d32" : "var(--text-dark)",
                  color: "white",
                }}
              >
                {addedId === bundle.id ? (
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem" }}>
                    <Check size={14} /> Added
                  </span>
                ) : (
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem" }}>
                    <ShoppingBag size={14} /> Quick Add
                  </span>
                )}
              </button>
            </div>

            {/* Card Body */}
            <div className="product-card-body">
              <h3 className="product-title">{bundle.name}</h3>
              <div
                className="flex justify-between items-center mt-auto"
                style={{ paddingTop: "0.75rem" }}
              >
                <div>
                  <span className="product-price" style={{ fontSize: "1.05rem" }}>
                    {bundle.price} ج.م
                  </span>
                  {bundle.oldPrice && (
                    <span
                      style={{
                        textDecoration: "line-through",
                        color: "#9e9e9e",
                        fontSize: "0.8rem",
                        marginLeft: "0.4rem",
                      }}
                    >
                      {bundle.oldPrice} ج.م
                    </span>
                  )}
                </div>
                <span
                  className="btn btn-outline"
                  style={{ padding: "0.35rem 0.75rem", fontSize: "0.8rem" }}
                >
                  Details
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {bundleProducts.length === 0 && (
        <div style={{ textAlign: "center", padding: "4rem 0", color: "var(--text-body)" }}>
          <p>Loading bundles...</p>
        </div>
      )}
    </div>
  );
};

export default Bundles;
