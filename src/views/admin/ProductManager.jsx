import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { ProductContext } from "../../viewmodels/ProductContext";
import { getResponsiveImageProps } from "../../services/storageService";
import { Trash2, Edit, Plus, Search, CheckCircle, Package } from "lucide-react";

const ProductManager = () => {
  const { products, deleteProduct } = useContext(ProductContext);
  const [search, setSearch] = useState("");
  const [deletedId, setDeletedId] = useState(null);

  const handleDelete = (productId, productName) => {
    const confirmed = window.confirm(
      `هل أنتِ متأكدة من حذف المنتج؟\n\n"${productName}"\n\nلن يمكن التراجع عن هذا الإجراء.`
    );
    if (!confirmed) return;

    deleteProduct(productId);
    setDeletedId(productId);
    setTimeout(() => setDeletedId(null), 2500);
  };

  const filtered = products.filter((p) => {
    const term = search.toLowerCase().trim();
    if (!term) return true;

    return (
      p.name?.toLowerCase().includes(term) ||
      p.nameAr?.toLowerCase().includes(term) ||
      p.category?.toLowerCase().includes(term) ||
      p.company?.toLowerCase().includes(term) ||
      p.companyAr?.toLowerCase().includes(term)
    );
  });

  return (
    <div className="card">
      {/* Header */}
      <div
        className="flex justify-between items-center flex-wrap gap-4"
        style={{ marginBottom: "1.5rem" }}
      >
        <div>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 700, margin: 0 }}>
            إدارة المنتجات
          </h1>
          <p
            style={{
              color: "var(--text-body)",
              fontSize: "0.875rem",
              marginTop: "0.35rem",
            }}
          >
            إجمالي المنتجات: <strong>{products.length}</strong>
          </p>
        </div>

        <Link
          to="/admin/add"
          className="btn btn-primary"
          style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
        >
          <Plus size={16} />
          إضافة منتج
        </Link>
      </div>

      {/* Success Toast after delete */}
      {deletedId && (
        <div
          style={{
            marginBottom: "1.25rem",
            padding: "0.85rem 1.15rem",
            backgroundColor: "var(--primary-light)",
            border: "1px solid var(--primary-base)",
            borderRadius: "var(--radius-md)",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            color: "var(--text-dark)",
            fontSize: "0.9rem",
            fontWeight: 500,
          }}
        >
          <CheckCircle size={18} color="var(--primary-dark)" />
          تم حذف المنتج بنجاح
        </div>
      )}

      {/* Search */}
      <div style={{ position: "relative", marginBottom: "1.35rem" }}>
        <Search
          size={18}
          style={{
            position: "absolute",
            left: "1rem",
            top: "50%",
            transform: "translateY(-50%)",
            color: "var(--text-muted)",
          }}
        />
        <input
          type="text"
          placeholder="ابحثي بالاسم، الفئة، أو الشركة..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input-field"
          style={{ paddingLeft: "2.75rem" }}
        />
      </div>

      {/* Table */}
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr
              style={{
                borderBottom: "2px solid var(--primary-base)",
                textAlign: "right",
              }}
            >
              <th style={{ padding: "0.9rem 1rem", color: "var(--text-body)", fontWeight: 600 }}>
                المنتج
              </th>
              <th style={{ padding: "0.9rem 1rem", color: "var(--text-body)", fontWeight: 600 }}>
                الفئة
              </th>
              <th style={{ padding: "0.9rem 1rem", color: "var(--text-body)", fontWeight: 600 }}>
                السعر
              </th>
              <th style={{ padding: "0.9rem 1rem", color: "var(--text-body)", fontWeight: 600 }}>
                العلامات
              </th>
              <th
                style={{
                  padding: "0.9rem 1rem",
                  color: "var(--text-body)",
                  fontWeight: 600,
                  textAlign: "left",
                }}
              >
                إجراءات
              </th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((product) => (
              <tr
                key={product.id}
                style={{ borderBottom: "1px solid var(--primary-light)" }}
              >
                {/* Product */}
                <td style={{ padding: "0.9rem 1rem" }}>
                  <div className="flex items-center gap-3">
                    <img
                      {...getResponsiveImageProps(product.image, "thumb")}
                      alt={product.name}
                      loading="lazy"
                      decoding="async"
                      style={{
                        width: "48px",
                        height: "48px",
                        objectFit: "contain",
                        backgroundColor: "var(--beige-50)",
                        padding: "3px",
                        borderRadius: "6px",
                        border: "1px solid var(--border-light)",
                      }}
                      onError={(e) => {
                        e.target.src = "/hero.jpg";
                      }}
                    />
                    <div>
                      <span
                        style={{
                          fontWeight: 600,
                          display: "block",
                          fontSize: "0.95rem",
                        }}
                      >
                        {product.name}
                      </span>
                      {product.company && (
                        <span
                          style={{
                            fontSize: "0.75rem",
                            color: "var(--text-muted)",
                          }}
                        >
                          {product.companyAr || product.company}
                        </span>
                      )}
                    </div>
                  </div>
                </td>

                {/* Category */}
                <td style={{ padding: "0.9rem 1rem" }}>
                  <span className="badge">{product.category}</span>
                </td>

                {/* Price */}
                <td style={{ padding: "0.9rem 1rem", fontWeight: 600 }}>
                  {product.price} ج.م
                  {product.oldPrice && (
                    <span
                      style={{
                        fontSize: "0.75rem",
                        color: "var(--text-muted)",
                        textDecoration: "line-through",
                        marginRight: "0.45rem",
                        fontWeight: 400,
                      }}
                    >
                      {product.oldPrice} ج.م
                    </span>
                  )}
                </td>

                {/* Badges */}
                <td style={{ padding: "0.9rem 1rem" }}>
                  <div className="flex gap-1.5 flex-wrap">
                    {product.isNewArrival && (
                      <span
                        style={{
                          fontSize: "0.7rem",
                          backgroundColor: "var(--beige-200)",
                          color: "var(--burgundy-800)",
                          padding: "2px 8px",
                          borderRadius: "12px",
                          fontWeight: 600,
                        }}
                      >
                        جديد
                      </span>
                    )}
                    {product.badge && (
                      <span
                        style={{
                          fontSize: "0.7rem",
                          backgroundColor: "var(--burgundy-100)",
                          color: "var(--burgundy-900)",
                          padding: "2px 8px",
                          borderRadius: "12px",
                          fontWeight: 600,
                        }}
                      >
                        {product.badge}
                      </span>
                    )}
                  </div>
                </td>

                {/* Actions */}
                <td style={{ padding: "0.9rem 1rem", textAlign: "left" }}>
                  <div className="flex items-center gap-2 justify-end">
                    <Link
                      to={`/admin/edit/${product.id}`}
                      className="btn-icon"
                      style={{
                        backgroundColor: "var(--primary-base)",
                        color: "var(--text-dark)",
                      }}
                      title="تعديل المنتج"
                    >
                      <Edit size={16} />
                    </Link>
                    <button
                      onClick={() => handleDelete(product.id, product.name)}
                      className="btn-icon"
                      style={{
                        backgroundColor: "var(--danger)",
                        color: "var(--beige-50)",
                      }}
                      title="حذف المنتج"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Empty State */}
        {filtered.length === 0 && (
          <div
            style={{
              padding: "3.5rem 1.5rem",
              textAlign: "center",
              color: "var(--text-body)",
            }}
          >
            <Package
              size={36}
              style={{
                margin: "0 auto 0.75rem",
                color: "var(--text-muted)",
                opacity: 0.6,
              }}
            />
            <p style={{ fontSize: "1rem", marginBottom: "0.25rem" }}>
              لا توجد منتجات مطابقة
            </p>
            <p style={{ fontSize: "0.875rem", color: "var(--text-muted)" }}>
              جرّبي تغيير كلمة البحث
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductManager;