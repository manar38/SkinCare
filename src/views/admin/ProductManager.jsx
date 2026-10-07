import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { ProductContext } from "../../viewmodels/ProductContext";
import { Trash2, Edit } from "lucide-react";

const ProductManager = () => {
  const { products, deleteProduct } = useContext(ProductContext);

  return (
    <div className="card">
      <h1 style={{ marginBottom: "1.5rem", fontSize: "1.5rem" }}>
        Products Manager
      </h1>

      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr
              style={{
                borderBottom: "2px solid var(--primary-base)",
                textAlign: "left",
              }}
            >
              <th style={{ padding: "1rem", color: "var(--text-body)" }}>
                Product
              </th>
              <th style={{ padding: "1rem", color: "var(--text-body)" }}>
                Category
              </th>
              <th style={{ padding: "1rem", color: "var(--text-body)" }}>
                Price
              </th>
              <th
                style={{
                  padding: "1rem",
                  color: "var(--text-body)",
                  textAlign: "right",
                }}
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr
                key={product.id}
                style={{ borderBottom: "1px solid var(--primary-light)" }}
              >
                <td style={{ padding: "1rem" }}>
                  <div className="flex items-center gap-3">
                    <img
                      src={product.image}
                      alt={product.name}
                      style={{
                        width: "40px",
                        height: "40px",
                        objectFit: "cover",
                        borderRadius: "4px",
                      }}
                    />
                    <span style={{ fontWeight: "500" }}>{product.name}</span>
                  </div>
                </td>
                <td style={{ padding: "1rem" }}>
                  <span className="badge">{product.category}</span>
                </td>
                <td style={{ padding: "1rem", fontWeight: "600" }}>
                  {product.price} ج.م
                </td>
                <td style={{ padding: "1rem", textAlign: "right" }}>
                  <Link
                    to={`/admin/edit/${product.id}`}
                    className="btn-icon"
                    style={{
                      backgroundColor: "var(--primary-base)",
                      color: "var(--text-dark)",
                    }}
                    title="Edit Product"
                  >
                    <Edit size={16} />
                  </Link>
                  <button
                    onClick={() => {
                      if (
                        window.confirm(
                          "Are you sure you want to delete this product?",
                        )
                      ) {
                        deleteProduct(product.id);
                      }
                    }}
                    className="btn-icon"
                    style={{
                      backgroundColor: "var(--danger)",
                      color: "white",
                      marginLeft: "0.5rem",
                    }}
                    title="Delete Product"
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {products.length === 0 && (
          <div
            style={{
              padding: "3rem",
              textAlign: "center",
              color: "var(--text-body)",
            }}
          >
            No products found. Add some!
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductManager;
