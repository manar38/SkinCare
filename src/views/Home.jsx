import React, { useContext, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ProductContext } from "../viewmodels/ProductContext";
import { CartContext } from "../viewmodels/CartContext";
import { WishlistContext } from "../viewmodels/WishlistContext";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProductCard from "./components/ProductCard";
import SEO from "./components/SEO";
import bundleShowcaseImg from "../assets/bundle-showcase.jpg";
import catKoreanImg from "../assets/cat-korean.jpg";
import catMakeupImg from "../assets/cat-makeup.jpg";

const CATEGORIES = [
  { name: "Skin Care", image: "/cat-skincare.jpg" },
  { name: "Body Care", image: "/cat-bodycare.jpg" },
  { name: "Hair Care", image: "/cat-haircare.jpg" },
  { name: "Kids", image: "/cat-kids.jpg" },
  { name: "Korean", image: catKoreanImg },
  { name: "Makeup", image: catMakeupImg },
];

const HERO_SLIDES = [
  {
    image: "/hero.jpg",
    title: "Discover Your True Glow",
    subtitle:
      "Elevate your daily routine with our curated selection of premium skincare, haircare, and K-Beauty essentials.",
  },
  {
    image: catKoreanImg,
    title: "The Korean Beauty Secret",
    subtitle:
      "Unlock glass skin with our authentic, top-rated Korean skincare routines and masks.",
  },
  {
    image: catMakeupImg,
    title: "Flawless Everyday Makeup",
    subtitle:
      "From intense kohl to matte lipsticks, express yourself with our premium cosmetics.",
  },
];

const Home = () => {
  const { products } = useContext(ProductContext);
  const { addToCart } = useContext(CartContext);
  const { isWishlisted, toggleWishlist } = useContext(WishlistContext);
  const [addedIds, setAddedIds] = useState({});
  const [currentSlide, setCurrentSlide] = useState(0);

  const newArrivals = products
    .filter((p) => p.isNewArrival !== false)
    .slice(0, 8);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () =>
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevSlide = () =>
    setCurrentSlide(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
    );

  const handleQuickAdd = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setAddedIds((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product.id]: false }));
    }, 1800);
  };

  const handleToggleFav = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id, product.name);
  };

  const isFav = (id) => isWishlisted(id);

  const homeSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Mile Cosmo",
    "url": "https://milecosmo.com/",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://milecosmo.com/products?search={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <div className="animate-fade-in">
      <SEO
        title="Luxury Skincare, Haircare & Authentic K-Beauty"
        description="Discover luxury skincare, haircare, makeup, and authentic 100% Korean beauty essentials in Egypt at Mile Cosmo. Exclusive bundles and fast delivery."
        canonicalUrl="https://milecosmo.com/"
        schema={homeSchema}
      />

      {/* === HERO SLIDER === */}
      <section
        style={{
          position: "relative",
          height: "80vh",
          minHeight: "580px",
          overflow: "hidden",
        }}
      >
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={index}
            style={{
              position: "absolute",
              inset: 0,
              opacity: currentSlide === index ? 1 : 0,
              transition: "opacity 1s ease-in-out",
              zIndex: currentSlide === index ? 1 : 0,
            }}
          >
            <img
              src={slide.image}
              alt={slide.title}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: "rgba(40, 7, 12, 0.55)",
                display: "flex",
                alignItems: "center",
              }}
            >
              <div
                className="container"
                style={{ textAlign: "center", color: "var(--beige-50)" }}
              >
                <span
                  style={{
                    textTransform: "uppercase",
                    letterSpacing: "0.15em",
                    fontWeight: "500",
                    marginBottom: "0.75rem",
                    display: "block",
                    color: "var(--beige-200)",
                  }}
                >
                  Mile Cosmo • It starts with a step. We’ll walk the mile with you.
                </span>
                <h1
                  style={{
                    fontSize: "4.2rem",
                    marginBottom: "1.5rem",
                    color: "var(--beige-50)",
                  }}
                >
                  {slide.title}
                </h1>
                <p
                  style={{
                    fontSize: "1.2rem",
                    maxWidth: "650px",
                    margin: "0 auto 2.5rem auto",
                    color: "var(--beige-100)",
                  }}
                >
                  {slide.subtitle}
                </p>
                <div className="flex gap-4 justify-center flex-wrap">
                  <Link
                    to="/products"
                    className="btn btn-primary"
                    style={{
                      backgroundColor: "var(--beige-50)",
                      color: "var(--burgundy-900)",
                      borderColor: "var(--beige-50)",
                    }}
                  >
                    Shop Collection
                  </Link>
                  <Link
                    to="/bundles"
                    className="btn btn-outline"
                    style={{
                      borderColor: "var(--beige-100)",
                      color: "var(--beige-50)",
                    }}
                  >
                    Shop Bundles
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Slider Controls */}
        <button
          onClick={prevSlide}
          aria-label="Previous slide"
          style={{
            position: "absolute",
            left: "2rem",
            top: "50%",
            transform: "translateY(-50%)",
            zIndex: 10,
            background: "rgba(252, 248, 243, 0.22)",
            border: "1px solid rgba(252, 248, 243, 0.35)",
            color: "var(--beige-50)",
            padding: "0.9rem",
            borderRadius: "50%",
            cursor: "pointer",
            backdropFilter: "blur(4px)",
          }}
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={nextSlide}
          aria-label="Next slide"
          style={{
            position: "absolute",
            right: "2rem",
            top: "50%",
            transform: "translateY(-50%)",
            zIndex: 10,
            background: "rgba(252, 248, 243, 0.22)",
            border: "1px solid rgba(252, 248, 243, 0.35)",
            color: "var(--beige-50)",
            padding: "0.9rem",
            borderRadius: "50%",
            cursor: "pointer",
            backdropFilter: "blur(4px)",
          }}
        >
          <ChevronRight size={24} />
        </button>
        <div
          style={{
            position: "absolute",
            bottom: "2rem",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            gap: "0.5rem",
            zIndex: 10,
          }}
        >
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Slide ${idx + 1}`}
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                background:
                  currentSlide === idx
                    ? "var(--beige-50)"
                    : "rgba(252, 248, 243, 0.45)",
                border: "none",
                cursor: "pointer",
              }}
            />
          ))}
        </div>
      </section>

      {/* === OUR PRODUCTS (CATEGORIES) === */}
      <section
        style={{
          padding: "6rem 0",
          backgroundColor: "var(--bg-secondary)",
          borderBottom: "1px solid var(--border-light)",
        }}
      >
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Products</h2>
            <p className="section-subtitle">
              Explore our specialized collections for every need.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-8">
            {CATEGORIES.map((cat) => (
              <Link
                to={`/products?cat=${encodeURIComponent(cat.name)}`}
                className="cat-circle-wrap"
                key={cat.name}
              >
                <div className="cat-circle">
                  <img src={cat.image} alt={cat.name} />
                </div>
                <span className="cat-title">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* === NEW ARRIVALS === */}
      <section style={{ padding: "5.5rem 0" }}>
        <div className="container">
          <div
            className="flex justify-between items-center"
            style={{ marginBottom: "2.5rem" }}
          >
            <h2
              className="section-title"
              style={{ margin: 0, fontSize: "2.4rem" }}
            >
              New Arrivals
            </h2>
            <Link
              to="/products"
              className="btn btn-outline"
              style={{ padding: "0.6rem 1.5rem", fontSize: "0.85rem" }}
            >
              View All
            </Link>
          </div>

          <div className="grid grid-cols-4 md-grid-cols-4 gap-6">
            {newArrivals.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isFav={isWishlisted(product.id)}
                isAdded={Boolean(addedIds[product.id])}
                onAddToCart={handleQuickAdd}
                onToggleWishlist={handleToggleFav}
              />
            ))}
          </div>
        </div>
      </section>

      {/* === BUNDLES === */}
      <section className="bundle-section-wrapper">
        <div className="container">
          <div className="bundle-container">
            <div className="bundle-image">
              <img
                src={bundleShowcaseImg}
                alt="Mile Cosmo Beauty Bundles"
              />
            </div>
            <div className="bundle-content">
              <span
                style={{
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  marginBottom: "0.6rem",
                  color: "var(--burgundy-700)",
                  fontWeight: 600,
                  fontSize: "0.85rem",
                }}
              >
                Curated For You
              </span>
              <h2>Exclusive Beauty Bundles</h2>
              <p
                style={{
                  fontSize: "1.05rem",
                  color: "var(--text-body)",
                  marginBottom: "2rem",
                  maxWidth: "460px",
                }}
              >
                Save up to 35% when you shop our expertly curated routine sets.
                Complete skincare, haircare, and fragrance kits at special
                bundled prices.
              </p>
              <div>
                <Link to="/bundles" className="btn btn-primary">
                  Shop All Bundles
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
