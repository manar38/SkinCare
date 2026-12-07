import React, { useContext, useState, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { ProductContext } from "../viewmodels/ProductContext";
import { CartContext } from "../viewmodels/CartContext";
import { WishlistContext } from "../viewmodels/WishlistContext";
import {
  Sparkles,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Layers,
  Building2,
  ChevronDown,
  Check,
} from "lucide-react";
import ProductCard from "./components/ProductCard";
import SEO from "./components/SEO";

const ProductList = () => {
  const { products } = useContext(ProductContext);
  const { addToCart } = useContext(CartContext);
  const { isWishlisted, toggleWishlist } = useContext(WishlistContext);
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedCompany, setSelectedCompany] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [addedId, setAddedId] = useState(null);
  const [companyDropdownOpen, setCompanyDropdownOpen] = useState(false);
  const companyDropdownRef = useRef(null);

  // Close company dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (companyDropdownRef.current && !companyDropdownRef.current.contains(e.target)) {
        setCompanyDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Default page size (72 items) + option to view 36, 144, or all
  const [itemsPerPage, setItemsPerPage] = useState(72);
  const gridTopRef = useRef(null);

  // Read currentPage from URL so back-navigation restores the correct page
  const pageParam = parseInt(searchParams.get("page") || "1", 10);
  const currentPage = isNaN(pageParam) || pageParam < 1 ? 1 : pageParam;

  const setCurrentPage = (newPage) => {
    const updated = new URLSearchParams(searchParams);
    if (newPage <= 1) {
      updated.delete("page");
    } else {
      updated.set("page", String(newPage));
    }
    setSearchParams(updated);
  };

  const isInitialMount = useRef(true);
  const prevFiltersRef = useRef({
    cat: searchParams.get("cat") || "All",
    comp: searchParams.get("comp") || "All",
    search: searchParams.get("search") || "",
    sortBy,
    itemsPerPage,
  });

  useEffect(() => {
    const newCat = searchParams.get("cat") || "All";
    const newComp = searchParams.get("comp") || "All";
    const newSearch = searchParams.get("search") || "";

    setSelectedCategory(newCat);
    setSelectedCompany(newComp);
    setSearch(newSearch);

    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    const prev = prevFiltersRef.current;
    if (
      prev.cat !== newCat ||
      prev.comp !== newComp ||
      prev.search !== newSearch ||
      prev.itemsPerPage !== itemsPerPage ||
      prev.sortBy !== sortBy
    ) {
      prevFiltersRef.current = {
        cat: newCat,
        comp: newComp,
        search: newSearch,
        sortBy,
        itemsPerPage,
      };
      setCurrentPage(1);
    }
  }, [
    searchParams.get("cat"),
    searchParams.get("comp"),
    searchParams.get("search"),
    itemsPerPage,
    sortBy,
  ]);

  /* ── Companies List for Filter ─────────────────────── */
  const availableCompanies = React.useMemo(() => {
    const map = new Map();
    products.forEach((p) => {
      if (p.company) {
        if (!map.has(p.company)) {
          map.set(p.company, {
            name: p.company,
            nameAr: p.companyAr || p.company,
            count: 1,
            order: p.companyOrder || 99,
          });
        } else {
          map.get(p.company).count++;
        }
      }
    });
    return Array.from(map.values()).sort((a, b) => a.order - b.order);
  }, [products]);

  /* ── Filtering ─────────────────────────────────────── */
  const filtered = products.filter((p) => {
    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description?.toLowerCase().includes(search.toLowerCase()) ||
      (p.brand && p.brand.toLowerCase().includes(search.toLowerCase())) ||
      (p.company && p.company.toLowerCase().includes(search.toLowerCase()));

    const normalizedSelected = selectedCategory
      .toLowerCase()
      .replace(/[\s&_-]+/g, "");
    const normalizedProdCat = (p.category || "")
      .toLowerCase()
      .replace(/[\s&_-]+/g, "");

    let matchCat =
      selectedCategory === "All" || normalizedProdCat === normalizedSelected;

    // Handle Kids / Baby Care / Baby equivalence
    if (!matchCat) {
      const isSelectedKids =
        normalizedSelected === "kids" ||
        normalizedSelected === "babycare" ||
        normalizedSelected === "baby" ||
        normalizedSelected === "kidsbaby" ||
        normalizedSelected === "babykids";

      const isProdKids =
        normalizedProdCat === "kids" ||
        normalizedProdCat === "babycare" ||
        normalizedProdCat === "baby" ||
        normalizedProdCat === "kidsbaby" ||
        normalizedProdCat === "babykids" ||
        /\b(kids|baby|babies|infant)\b/i.test(p.name);

      if (isSelectedKids && isProdKids) {
        matchCat = true;
      }
    }

    // Handle Bundles / Offers equivalence
    if (!matchCat) {
      const isSelectedBundles =
        normalizedSelected === "bundles" ||
        normalizedSelected === "bundlesoffers" ||
        normalizedSelected === "offers";

      const isProdBundles =
        normalizedProdCat === "bundles" ||
        normalizedProdCat === "bundlesoffers" ||
        normalizedProdCat === "offers" ||
        (/\b(bundle|offer)\b/i.test(p.name) && !/aloekita/i.test(p.name));

      if (isSelectedBundles && isProdBundles) {
        matchCat = true;
      }
    }

    const matchCompany =
      selectedCompany === "All" || p.company === selectedCompany;

    return matchSearch && matchCat && matchCompany;
  });

  /* ── Sorting (fixed - no mutation) ─────────────────── */
  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    if (sortBy === "name-az") return a.name.localeCompare(b.name);
    if (sortBy === "company")
      return (a.companyOrder || 99) - (b.companyOrder || 99);
    return 0; // featured = original order
  });

  /* ── Slicing / Pagination ──────────────────────────── */
  const isViewAll = itemsPerPage === "all";
  const effectivePageSize = isViewAll ? sorted.length : Number(itemsPerPage);
  const totalPages = isViewAll
    ? 1
    : Math.max(1, Math.ceil(sorted.length / effectivePageSize));

  const startIndex = isViewAll ? 0 : (currentPage - 1) * effectivePageSize;
  const currentProducts = isViewAll
    ? sorted
    : sorted.slice(startIndex, startIndex + effectivePageSize);

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;
    setCurrentPage(newPage);
    // Scroll to top of grid after short delay (let URL update first)
    setTimeout(() => {
      if (gridTopRef.current) {
        gridTopRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 50);
  };

  const getPageNumbers = () => {
    const pages = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push("...");
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      for (let i = start; i <= end; i++) pages.push(i);
      if (currentPage < totalPages - 2) pages.push("...");
      pages.push(totalPages);
    }
    return pages;
  };

  /* ── Handlers ─────────────────────────────────────── */
  const handleAddToCart = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1800);
  };

  const handleToggleWishlist = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id, product.name);
  };

  const pageTitle = search
    ? `Search results for: ${search}`
    : selectedCategory !== "All"
      ? `${selectedCategory} • Luxury Beauty & Care`
      : "All Products • Shop The Signature Collection";

  const pageDesc =
    selectedCategory !== "All"
      ? `Shop authentic 100% genuine ${selectedCategory} products in Egypt from Mile Cosmo. Fast delivery nationwide and exclusive offers.`
      : "Discover Mile Cosmo's curated collection of clinical skincare, Korean rituals, vibrant cosmetics, and nourishing hair therapies.";

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: pageTitle,
    description: pageDesc,
    url: `https://milecosmo.com/products${selectedCategory !== "All"
        ? `?cat=${encodeURIComponent(selectedCategory)}`
        : ""
      }`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: sorted.length,
      itemListElement: currentProducts.slice(0, 12).map((p, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `https://milecosmo.com/product/${p.id}`,
        name: p.name,
      })),
    },
  };

  const showingCount = currentProducts.length;

  return (
    <div className="product-page-wrapper animate-fade-in">
      <SEO
        title={pageTitle}
        description={pageDesc}
        schema={collectionSchema}
        canonicalUrl={`https://milecosmo.com/products${selectedCategory !== "All"
            ? `?cat=${encodeURIComponent(selectedCategory)}`
            : ""
          }`}
      />

      {/* === HERO — only on All Products without search === */}
      {selectedCategory === "All" && !search ? (
        <section className="collection-hero-section">
          <div className="collection-hero-bg">
            <img
              src="/hero.jpg"
              alt="All Products - The Signature Collection"
              className="collection-hero-img"
            />
            <div className="collection-hero-overlay" />
          </div>
          <div className="container collection-hero-content">
            <div className="hero-pill-badge">
              <Sparkles size={13} />
              <span>Mile Cosmo Exclusive</span>
            </div>
            <h1 className="collection-hero-title">The Signature Collection</h1>
            <p className="collection-hero-subtitle">
              Carefully curated clinical skincare, Korean rituals, vibrant
              cosmetics, and nourishing hair therapies.
            </p>
            <div className="hero-slogan-strip">
              ❝ It starts with a step. We'll walk the mile with you. ❞
            </div>
          </div>
        </section>
      ) : (
        <header
          className="container"
          style={{
            padding: "3rem 1.5rem 1rem",
            textAlign: "center",
          }}
        >
          <h1
            style={{
              fontFamily: "Playfair Display, serif",
              fontSize: "2.4rem",
              color: "var(--burgundy-900)",
              marginBottom: "0.5rem",
            }}
          >
            {search ? `Search results for "${search}"` : selectedCategory}
          </h1>
          <p style={{ color: "var(--text-body)", fontSize: "1rem" }}>
            {pageDesc}
          </p>
        </header>
      )}

      {/* === MAIN CONTAINER === */}
      <div
        ref={gridTopRef}
        className="container"
        style={{ padding: "3rem 1.5rem 6rem" }}
      >
        {/* Toolbar: sort + count + view quantity */}
        <div
          className="storefront-toolbar"
          style={{ flexWrap: "wrap", gap: "1rem" }}
        >
          <span className="products-count-badge">
            Showing{" "}
            <strong>
              {sorted.length > 0 ? startIndex + 1 : 0}–
              {isViewAll
                ? sorted.length
                : Math.min(startIndex + showingCount, sorted.length)}
            </strong>{" "}
            of <strong>{sorted.length}</strong> items
          </span>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              flexWrap: "wrap",
            }}
          >
            {/* Company Filter Custom Dropdown */}
            <div
              ref={companyDropdownRef}
              style={{ position: "relative" }}
            >
              <button
                type="button"
                onClick={() => setCompanyDropdownOpen((o) => !o)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.45rem",
                  padding: "0.4rem 0.9rem",
                  borderRadius: "8px",
                  border: "1px solid rgba(0,0,0,0.12)",
                  background: selectedCompany !== "All"
                    ? "var(--burgundy-700, #7c2d3e)"
                    : "var(--card-bg, #fff)",
                  color: selectedCompany !== "All" ? "#fff" : "var(--text-body)",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  transition: "all 0.2s ease",
                  boxShadow: companyDropdownOpen ? "0 0 0 2px var(--burgundy-300, #d4848f)" : "none",
                }}
                aria-haspopup="listbox"
                aria-expanded={companyDropdownOpen}
              >
                <Building2 size={15} />
                <span>
                  {selectedCompany === "All"
                    ? "الشركة: الكل"
                    : (availableCompanies.find(c => c.name === selectedCompany)?.nameAr || selectedCompany)}
                </span>
                <ChevronDown
                  size={14}
                  style={{
                    transition: "transform 0.2s",
                    transform: companyDropdownOpen ? "rotate(180deg)" : "rotate(0deg)",
                  }}
                />
              </button>

              {/* Dropdown panel */}
              {companyDropdownOpen && (
                <div
                  role="listbox"
                  style={{
                    position: "absolute",
                    top: "calc(100% + 6px)",
                    left: 0,
                    zIndex: 999,
                    minWidth: "210px",
                    background: "var(--card-bg, #fff)",
                    border: "1px solid rgba(0,0,0,0.1)",
                    borderRadius: "12px",
                    boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
                    overflow: "hidden",
                    animation: "fadeInDown 0.15s ease",
                  }}
                >
                  {/* All option */}
                  <button
                    type="button"
                    role="option"
                    aria-selected={selectedCompany === "All"}
                    onClick={() => {
                      setSelectedCompany("All");
                      setCurrentPage(1);
                      setCompanyDropdownOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      width: "100%",
                      padding: "0.6rem 1rem",
                      border: "none",
                      background: selectedCompany === "All"
                        ? "rgba(124,45,62,0.08)"
                        : "transparent",
                      color: selectedCompany === "All"
                        ? "var(--burgundy-700, #7c2d3e)"
                        : "var(--text-body)",
                      fontWeight: selectedCompany === "All" ? 700 : 500,
                      fontSize: "0.9rem",
                      cursor: "pointer",
                      textAlign: "right",
                      direction: "rtl",
                      borderBottom: "1px solid rgba(0,0,0,0.06)",
                      transition: "background 0.15s",
                    }}
                    onMouseEnter={e => { if (selectedCompany !== "All") e.currentTarget.style.background = "rgba(0,0,0,0.04)"; }}
                    onMouseLeave={e => { if (selectedCompany !== "All") e.currentTarget.style.background = "transparent"; }}
                  >
                    <span>الكل ({products.length})</span>
                    {selectedCompany === "All" && (
                      <span style={{ color: "var(--burgundy-700, #7c2d3e)", fontSize: "0.75rem" }}>✓</span>
                    )}
                  </button>

                  {/* Company options */}
                  <div style={{ maxHeight: "280px", overflowY: "auto" }}>
                    {availableCompanies.map((comp) => {
                      const isSelected = selectedCompany === comp.name;
                      const shortName = comp.nameAr.includes(" (")
                        ? comp.nameAr.split(" (")[0]
                        : comp.nameAr;
                      return (
                        <button
                          key={comp.name}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          onClick={() => {
                            setSelectedCompany(comp.name);
                            setCurrentPage(1);
                            setCompanyDropdownOpen(false);
                          }}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            width: "100%",
                            padding: "0.6rem 1rem",
                            border: "none",
                            borderBottom: "1px solid rgba(0,0,0,0.04)",
                            background: isSelected
                              ? "rgba(124,45,62,0.08)"
                              : "transparent",
                            color: isSelected
                              ? "var(--burgundy-700, #7c2d3e)"
                              : "var(--text-body)",
                            fontWeight: isSelected ? 700 : 400,
                            fontSize: "0.88rem",
                            cursor: "pointer",
                            textAlign: "right",
                            direction: "rtl",
                            transition: "background 0.15s",
                          }}
                          onMouseEnter={e => { if (!isSelected) e.currentTarget.style.background = "rgba(0,0,0,0.04)"; }}
                          onMouseLeave={e => { if (!isSelected) e.currentTarget.style.background = "transparent"; }}
                        >
                          <span>{shortName} ({comp.count})</span>
                          {isSelected && (
                            <span style={{ color: "var(--burgundy-700, #7c2d3e)", fontSize: "0.75rem" }}>✓</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Items Per Page Selector */}
            <div className="sort-dropdown-container">
              <Layers size={15} style={{ color: "var(--text-body)" }} />
              <select
                value={itemsPerPage}
                onChange={(e) => {
                  setItemsPerPage(
                    e.target.value === "all" ? "all" : Number(e.target.value)
                  );
                  setCurrentPage(1);
                }}
                className="sort-select"
                aria-label="Products per page"
              >
                <option value={72}>Show: 72 items (Default)</option>
                <option value={36}>Show: 36 items</option>
                <option value={144}>Show: 144 items</option>
                <option value="all">View All ({sorted.length})</option>
              </select>
            </div>

            {/* Sort Dropdown */}
            <div className="sort-dropdown-container">
              <ArrowUpDown size={15} style={{ color: "var(--text-body)" }} />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="sort-select"
                aria-label="Sort products"
              >
                <option value="featured">Sort: Featured</option>
                <option value="company">Sort: By Company (حسب الشركة)</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name-az">Name: A to Z</option>
              </select>
            </div>
          </div>
        </div>

        {/* === PRODUCTS GRID === */}
        <div className="grid grid-cols-4 md-grid-cols-3 sm-grid-cols-2 gap-6">
          {currentProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isFav={isWishlisted(product.id)}
              isAdded={addedId === product.id}
              onAddToCart={handleAddToCart}
              onToggleWishlist={handleToggleWishlist}
            />
          ))}
        </div>

        {/* === PAGINATION CONTROLS === */}
        {sorted.length > 0 && !isViewAll && totalPages > 1 && (
          <div className="pagination-bar">
            <button
              disabled={currentPage === 1}
              onClick={() => handlePageChange(currentPage - 1)}
              className="pagination-btn pagination-prev"
              aria-label="Previous Page"
            >
              <ChevronLeft size={16} />
              <span>Previous</span>
            </button>

            <div className="pagination-numbers">
              {getPageNumbers().map((p, idx) =>
                p === "..." ? (
                  <span key={`ellipsis-${idx}`} className="pagination-ellipsis">
                    …
                  </span>
                ) : (
                  <button
                    key={p}
                    onClick={() => handlePageChange(p)}
                    className={`pagination-number ${currentPage === p ? "active" : ""
                      }`}
                  >
                    {p}
                  </button>
                )
              )}
            </div>

            <button
              disabled={currentPage === totalPages}
              onClick={() => handlePageChange(currentPage + 1)}
              className="pagination-btn pagination-next"
              aria-label="Next Page"
            >
              <span>Next</span>
              <ChevronRight size={16} />
            </button>
          </div>
        )}

        {/* Empty state */}
        {sorted.length === 0 && (
          <div className="no-products-box">
            <Sparkles
              size={36}
              style={{ color: "var(--burgundy-700)", margin: "0 auto 1rem" }}
            />
            <h3>No products found</h3>
            <p style={{ color: "var(--text-body)", marginTop: "0.4rem" }}>
              Try clearing your search or browsing another category.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("All");
                setSelectedCompany("All");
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