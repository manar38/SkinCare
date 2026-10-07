import React, { useContext, useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ProductContext } from "../viewmodels/ProductContext";
import { CartContext } from "../viewmodels/CartContext";
import {
  Sparkles,
  ShoppingBag,
  Check,
  Star,
  Heart,
  ArrowUpDown,
} from "lucide-react";

const CATEGORIES = [
  { name: "All",       label: "All Items"  },
  { name: "Skin Care", label: "Skin Care"  },
  { name: "Hair Care", label: "Hair Care"  },
  { name: "Body Care", label: "Body Care"  },
  { name: "Korean",    label: "K-Beauty"   },
  { name: "Makeup",    label: "Makeup"     },
  { name: "Kids",      label: "Kids"       },
  { name: "Bundles",   label: "Bundles"    },
];

const ProductList = () => {
  const { products } = useContext(ProductContext);
  const { addToCart } = useContext(CartContext);
  const [searchParams, setSearchParams] = useSearchParams();

  const [search,           setSearch]           = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy,           setSortBy]           = useState("featured");
  const [addedId,          setAddedId]          = useState(null);
  const [wishlist,         setWishlist]         = useState({});

  useEffect(() => {
    setSelectedCategory(searchParams.get("cat")    || "All");
    setSearch(          searchParams.get("search") || "");
  }, [searchParams]);

  /* ── Filtering ─────────────────────────────────────── */
  let filtered = products.filter((p) => {
    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description?.toLowerCase().includes(search.toLowerCase());
    const matchCat =
      selectedCategory === "All" ||
      p.category?.toLowerCase() === selectedCategory.toLowerCase();
    return matchSearch && matchCat;
  });

  /* ── Sorting ──────────────────────────────────────── */
  if (sortBy === "price-low")  filtered.sort((a, b) => a.price - b.price);
  if (sortBy === "price-high") filtered.sort((a, b) => b.price - a.price);
  if (sortBy === "name-az")    filtered.sort((a, b) => a.name.localeCompare(b.name));

  /* ── Handlers ─────────────────────────────────────── */
  const handleAddToCart = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1800);
  };

  const toggleWishlist = (e, id) => {
    e.preventDefault();
    e.stopPropagation();
    setWishlist(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="product-page-wrapper animate-fade-in">

      {/* === HERO — only on All Products without search === */}
      {selectedCategory === "All" && !search && (
        <section className="collection-hero-section">
          <div className="collection-hero-bg">
            <img src="/hero.jpg" alt="All Products" className="collection-hero-img" />
            <div className="collection-hero-overlay" />
          </div>
          <div className="container collection-hero-content">
            <div className="hero-pill-badge">
              <Sparkles size={13} />
              <span>Mile Cosmo Exclusive</span>
            </div>
            <h1 className="collection-hero-title">The Signature Collection</h1>
            <p className="collection-hero-subtitle">
              Carefully curated clinical skincare, Korean rituals, vibrant cosmetics, and nourishing hair therapies.
            </p>
            <div className="hero-slogan-strip">
              ❝ It starts with a step. We'll walk the mile with you. ❞
            </div>
          </div>
        </section>
      )}

      {/* === MAIN CONTAINER === */}
      <div className="container" style={{ padding: "3rem 1.5rem 6rem" }}>

        {/* Toolbar: sort + count only */}
        <div className="storefront-toolbar">
          <span className="products-count-badge">
            <strong>{filtered.length}</strong> items
          </span>

          <div className="sort-dropdown-container">
            <ArrowUpDown size={15} style={{ color: "var(--text-body)" }} />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name-az">Name: A to Z</option>
            </select>
          </div>
        </div>

        {/* === PRODUCTS GRID === */}
        <div className="grid grid-cols-4 md-grid-cols-3 sm-grid-cols-2 gap-6">
          {filtered.map((product) => {
            const isWishlisted = !!wishlist[product.id];
            const isAdded      = addedId === product.id;

            return (
              <Link
                to={`/product/${product.id}`}
                key={product.id}
                className="product-card luxury-store-card"
              >
                {/* Image */}
                <div className="product-image-container">
                  <img src={product.image} alt={product.name} loading="lazy" />

                  <span className="product-badge">{product.category}</span>

                  <button
                    className={`wishlist-icon-btn ${isWishlisted ? "active" : ""}`}
                    onClick={(e) => toggleWishlist(e, product.id)}
                    title="Add to Wishlist"
                  >
                    <Heart size={16} fill={isWishlisted ? "#e53935" : "none"} stroke={isWishlisted ? "#e53935" : "currentColor"} />
                  </button>

                  <button
                    className={`product-add-btn ${isAdded ? "btn-added-state" : ""}`}
                    onClick={(e) => handleAddToCart(e, product)}
                  >
                    {isAdded ? (
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
                        <Check size={15} /> Added to Bag
                      </span>
                    ) : (
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
                        <ShoppingBag size={15} /> Quick Add
                      </span>
                    )}
                  </button>
                </div>

                {/* Card Body */}
                <div className="product-card-body">
                  <div className="card-rating-strip">
                    <div className="stars-mini">
                      {[1,2,3,4,5].map((s) => (
                        <Star key={s} size={12} fill="#C29B62" stroke="#C29B62" />
                      ))}
                    </div>
                    <span className="rating-num">4.9</span>
                  </div>

                  <h3 className="product-title" title={product.name}>
                    {product.name}
                  </h3>

                  <div className="flex justify-between items-center mt-auto" style={{ paddingTop: "0.75rem" }}>
                    <div>
                      <span className="product-price">
                        {product.price} <small style={{ fontSize: "0.75rem", fontWeight: 500 }}>ج.م</small>
                      </span>
                      {product.oldPrice && (
                        <span className="old-price-strike">
                          {product.oldPrice} ج.م
                        </span>
                      )}
                    </div>
                    <span className="details-chip-link">View</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="no-products-box">
            <Sparkles size={36} style={{ color: "var(--accent-gold)", margin: "0 auto 1rem" }} />
            <h3>No products found</h3>
            <p>Try clearing your search or browsing another category.</p>
            <button
              onClick={() => {
                setSelectedCategory("All");
                setSearch("");
                setSearchParams({});
              }}
              className="btn btn-primary"
              style={{ marginTop: "1.5rem" }}
            >
              Browse All Products
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default ProductList;
