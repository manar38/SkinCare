import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { WishlistContext } from "../viewmodels/WishlistContext";
import { ProductContext } from "../viewmodels/ProductContext";
import { CartContext } from "../viewmodels/CartContext";
import {
  Heart,
  ShoppingBag,
  Trash2,
  ArrowRight,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";
import ProductCard from "./components/ProductCard";
import SEO from "./components/SEO";

const Wishlist = () => {
  const { wishlist, removeFromWishlist, clearWishlist } =
    useContext(WishlistContext);
  const { products } = useContext(ProductContext);
  const { addToCart } = useContext(CartContext);

  const [addedIds, setAddedIds] = useState({});
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [justAddedAll, setJustAddedAll] = useState(false);

  const favoriteProducts = products.filter((p) =>
    wishlist.some((id) => String(id) === String(p.id))
  );

  // حساب الإجمالي
  const totalPrice = favoriteProducts.reduce(
    (sum, product) => sum + (Number(product.price) || 0),
    0
  );

  const handleAddToCart = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setAddedIds((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product.id]: false }));
    }, 1800);
  };

  const handleAddAllToCart = () => {
    favoriteProducts.forEach((product) => {
      addToCart(product, 1);
    });
    const allAdded = {};
    favoriteProducts.forEach((p) => (allAdded[p.id] = true));
    setAddedIds(allAdded);
    setJustAddedAll(true);
    setTimeout(() => {
      setAddedIds({});
      setJustAddedAll(false);
    }, 2200);
  };

  const handleClearWishlist = () => {
    clearWishlist();
    setShowClearConfirm(false);
  };

  // ========== Empty State ==========
  if (favoriteProducts.length === 0) {
    return (
      <div
        className="container animate-fade-in"
        style={{
          padding: "5rem 1.5rem",
          textAlign: "center",
          minHeight: "65vh",
        }}
      >
        <SEO title="قائمة المفضلة" noindex={true} />

        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: "110px",
            height: "110px",
            backgroundColor: "var(--beige-200)",
            borderRadius: "50%",
            marginBottom: "1.75rem",
            boxShadow: "var(--shadow-sm)",
          }}
        >
          <Heart
            size={52}
            color="var(--burgundy-800)"
            fill="var(--burgundy-100)"
          />
        </div>

        <h1 style={{ fontSize: "2.2rem", marginBottom: "0.75rem" }}>
          قائمة المفضلة فارغة
        </h1>

        <p
          style={{
            color: "var(--text-body)",
            fontSize: "1.1rem",
            maxWidth: "520px",
            margin: "0 auto 2.25rem auto",
            lineHeight: 1.75,
          }}
        >
          لم تقومي بإضافة أي منتجات للمفضلة بعد.
          <br />
          استكشفي مجموعتنا المميزة وأضيفي ما يعجبك بالنقر على علامة القلب ♡
        </p>

        <div className="flex gap-4 justify-center flex-wrap">
          <Link to="/products" className="btn btn-primary">
            استكشاف المنتجات <ArrowRight size={18} />
          </Link>
          <Link to="/bundles" className="btn btn-outline">
            تصفح الباقات والعروض
          </Link>
        </div>
      </div>
    );
  }

  // ========== Main Wishlist ==========
  return (
    <div
      className="container animate-fade-in"
      style={{ padding: "3rem 1.5rem 6rem", minHeight: "75vh" }}
    >
      <SEO title="قائمة المفضلة" noindex={true} />

      {/* ========== Header ========== */}
      <div
        className="flex justify-between items-start flex-wrap gap-4"
        style={{
          marginBottom: "2.5rem",
          paddingBottom: "1.75rem",
          borderBottom: "1px solid var(--border-light)",
        }}
      >
        <div>
          <div
            className="flex items-center gap-2"
            style={{ color: "var(--burgundy-700)", marginBottom: "0.4rem" }}
          >
            <Heart size={18} fill="var(--burgundy-700)" />
            <span
              style={{
                fontWeight: 600,
                fontSize: "0.85rem",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
              }}
            >
              My Wishlist
            </span>
          </div>

          <h1 style={{ fontSize: "2.3rem", margin: 0 }}>
            قائمة المنتجات المفضلة
          </h1>

          <p style={{ color: "var(--text-body)", marginTop: "0.45rem" }}>
            لديكِ <strong>{favoriteProducts.length}</strong> منتج
            {favoriteProducts.length > 1 ? "ات" : ""} في قائمة رغباتك
          </p>
        </div>

        {/* Right Side Actions + Total */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: "0.85rem",
          }}
        >
          {/* Total Price */}
          <div
            style={{
              backgroundColor: "var(--primary-light)",
              padding: "0.65rem 1.25rem",
              borderRadius: "var(--radius-md)",
              border: "1px solid rgba(128, 0, 32, 0.12)",
              textAlign: "left",
              minWidth: "180px",
            }}
          >
            <div
              style={{
                fontSize: "0.8rem",
                color: "var(--text-body)",
                marginBottom: "0.15rem",
              }}
            >
              إجمالي المنتجات
            </div>
            <div
              style={{
                fontSize: "1.35rem",
                fontWeight: 700,
                color: "var(--burgundy-800)",
              }}
            >
              {totalPrice.toLocaleString()} ج.م
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={handleAddAllToCart}
              className="btn btn-primary"
              style={{ padding: "0.65rem 1.25rem", fontSize: "0.9rem" }}
              disabled={justAddedAll}
            >
              {justAddedAll ? (
                <>
                  <CheckCircle size={17} /> تمت الإضافة
                </>
              ) : (
                <>
                  <ShoppingBag size={17} /> إضافة الكل للسلة
                </>
              )}
            </button>

            <button
              onClick={() => setShowClearConfirm(true)}
              className="btn btn-outline"
              style={{
                padding: "0.65rem 1rem",
                fontSize: "0.9rem",
                color: "var(--text-body)",
              }}
              title="مسح قائمة المفضلة"
            >
              <Trash2 size={16} /> مسح الكل
            </button>
          </div>
        </div>
      </div>

      {/* ========== Clear Confirmation Modal ========== */}
      {showClearConfirm && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.45)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
            padding: "1.5rem",
          }}
          onClick={() => setShowClearConfirm(false)}
        >
          <div
            style={{
              backgroundColor: "var(--white)",
              borderRadius: "var(--radius-lg)",
              padding: "2rem",
              maxWidth: "420px",
              width: "100%",
              boxShadow: "var(--shadow-lg)",
              textAlign: "center",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "50%",
                backgroundColor: "rgba(220, 38, 38, 0.1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 1.25rem",
              }}
            >
              <AlertTriangle size={28} color="#dc2626" />
            </div>

            <h3 style={{ fontSize: "1.3rem", marginBottom: "0.5rem" }}>
              مسح قائمة المفضلة؟
            </h3>
            <p
              style={{
                color: "var(--text-body)",
                fontSize: "0.95rem",
                marginBottom: "1.75rem",
                lineHeight: 1.6,
              }}
            >
              هل أنتِ متأكدة إنك عايزة تمسحي كل المنتجات من قائمة المفضلة؟
              مفيش رجوع بعد كده.
            </p>

            <div className="flex gap-3 justify-center">
              <button
                onClick={() => setShowClearConfirm(false)}
                className="btn btn-outline"
                style={{ minWidth: "110px" }}
              >
                إلغاء
              </button>
              <button
                onClick={handleClearWishlist}
                className="btn"
                style={{
                  minWidth: "110px",
                  backgroundColor: "#dc2626",
                  color: "white",
                  border: "none",
                }}
              >
                نعم، امسحي
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========== Success Toast (Add All) ========== */}
      {justAddedAll && (
        <div
          style={{
            position: "fixed",
            bottom: "2rem",
            left: "50%",
            transform: "translateX(-50%)",
            backgroundColor: "var(--primary-dark)",
            color: "white",
            padding: "0.9rem 1.5rem",
            borderRadius: "999px",
            display: "flex",
            alignItems: "center",
            gap: "0.6rem",
            boxShadow: "var(--shadow-md)",
            zIndex: 50,
            fontSize: "0.95rem",
            fontWeight: 500,
          }}
        >
          <CheckCircle size={18} />
          تم إضافة كل المنتجات للسلة بنجاح
        </div>
      )}

      {/* ========== Products Grid ========== */}
      <div className="grid grid-cols-4 md-grid-cols-3 sm-grid-cols-2 gap-6">
        {favoriteProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isFav={true}
            isAdded={Boolean(addedIds[product.id])}
            onAddToCart={handleAddToCart}
            onToggleWishlist={() => removeFromWishlist(product.id)}
            showDescription={true}
            actionLabel="عرض التفاصيل"
          />
        ))}
      </div>
    </div>
  );
};

export default Wishlist;