import React, { useContext, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ProductContext } from '../viewmodels/ProductContext';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const categories = [
  { name: 'Skin Care', image: '/cat-skincare.jpg' },
  { name: 'Body Care', image: '/cat-bodycare.jpg' },
  { name: 'Hair Care', image: '/cat-haircare.jpg' },
  { name: 'Kids', image: '/cat-kids.jpg' },
  { name: 'Korean', image: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?q=80&w=400&auto=format&fit=crop' },
  { name: 'Makeup', image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=400&auto=format&fit=crop' }
];

const reviews = [
  {
    text: "المنتجات فرقت جداً في ملمس بشرتي، الترطيب عميق ومفيش أي تحسس. أحلى روتين جربته.",
    author: "Nourhan M."
  },
  {
    text: "The delivery was so fast and the packaging is gorgeous. The Korean mask set is an absolute game-changer for me.",
    author: "Salma A."
  },
  {
    text: "جودة ممتازة وسعر رائع. الـ Hair Care وفر عليا كتير وشعري بقى أنعم بكتير من الأول.",
    author: "Menna Y."
  }
];

const heroSlides = [
  {
    image: "/hero.jpg",
    title: "Discover Your True Glow",
    subtitle: "Elevate your daily routine with our curated selection of premium skincare, haircare, and K-Beauty essentials."
  },
  {
    image: "https://www.slidescarnival.com/wp-content/uploads/Cute-Floral-Online-Beauty-Shop-Marketing-Plan-2.jpg",
    title: "The Korean Beauty Secret",
    subtitle: "Unlock glass skin with our authentic, top-rated Korean skincare routines and masks."
  },
  {
    image: "https://static.vecteezy.com/system/resources/previews/028/193/706/non_2x/natural-skin-care-illustration-of-women-applying-cosmetics-face-skincare-products-with-organic-ingredients-in-flat-cartoon-background-template-vector.jpg",
    title: "Flawless Everyday Makeup",
    subtitle: "From intense kohl to matte lipsticks, express yourself with our premium cosmetics."
  }
];

const Home = () => {
  const { products } = useContext(ProductContext);
  const newArrivals = products.slice(0, 8);
  
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  return (
    <div className="animate-fade-in">
      {/* === HERO SLIDER === */}
      <section style={{ position: 'relative', height: '80vh', minHeight: '600px', overflow: 'hidden' }}>
        {heroSlides.map((slide, index) => (
          <div 
            key={index} 
            style={{ 
              position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
              opacity: currentSlide === index ? 1 : 0,
              transition: 'opacity 1s ease-in-out',
              zIndex: currentSlide === index ? 1 : 0
            }}
          >
            <img 
              src={slide.image} 
              alt={slide.title} 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div style={{
              position: 'absolute',
              top: 0, left: 0, width: '100%', height: '100%',
              backgroundColor: 'rgba(26, 33, 29, 0.4)',
              display: 'flex',
              alignItems: 'center'
            }}>
              <div className="container" style={{ textAlign: 'center', color: 'white' }}>
                <span style={{ textTransform: 'uppercase', letterSpacing: '0.15em', fontWeight: '500', marginBottom: '0.75rem', display: 'block', color: 'var(--accent-gold)' }}>
                  Mile Cosmo • It starts with a step. We’ll walk the mile with you.
                </span>
                <h1 style={{ fontSize: '4.5rem', marginBottom: '1.5rem', color: 'white' }}>
                  {slide.title}
                </h1>
                <p style={{ fontSize: '1.25rem', marginBottom: '2.5rem', maxWidth: '650px', margin: '0 auto 2.5rem auto', opacity: '0.9' }}>
                  {slide.subtitle}
                </p>
                <div className="flex gap-4 justify-center">
                  <Link to="/products" className="btn btn-primary" style={{ backgroundColor: 'white', color: 'var(--text-dark)' }}>Shop Collection</Link>
                  <Link to="/bundles" className="btn btn-outline" style={{ borderColor: 'white', color: 'white' }}>Shop Bundles</Link>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {/* Slider Controls */}
        <button onClick={prevSlide} style={{ position: 'absolute', left: '2rem', top: '50%', transform: 'translateY(-50%)', zIndex: 10, background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white', padding: '1rem', borderRadius: '50%', cursor: 'pointer', backdropFilter: 'blur(4px)' }}>
          <ChevronLeft size={24} />
        </button>
        <button onClick={nextSlide} style={{ position: 'absolute', right: '2rem', top: '50%', transform: 'translateY(-50%)', zIndex: 10, background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white', padding: '1rem', borderRadius: '50%', cursor: 'pointer', backdropFilter: 'blur(4px)' }}>
          <ChevronRight size={24} />
        </button>
        <div style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '0.5rem', zIndex: 10 }}>
          {heroSlides.map((_, idx) => (
            <button 
              key={idx} 
              onClick={() => setCurrentSlide(idx)}
              style={{ width: '12px', height: '12px', borderRadius: '50%', background: currentSlide === idx ? 'white' : 'rgba(255,255,255,0.5)', border: 'none', cursor: 'pointer' }}
            />
          ))}
        </div>
      </section>

      {/* === OUR PRODUCTS (CATEGORIES) === */}
      <section style={{ padding: '8rem 0', backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Products</h2>
            <p className="section-subtitle">Explore our specialized collections for every need.</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8">
            {categories.map(cat => (
              <Link to={`/products?cat=${encodeURIComponent(cat.name)}`} className="cat-circle-wrap" key={cat.name}>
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
      <section style={{ padding: '6rem 0' }}>
        <div className="container">
          <div className="flex justify-between items-center" style={{ marginBottom: '3rem' }}>
            <h2 className="section-title" style={{ margin: 0, fontSize: '2.5rem' }}>New Arrivals</h2>
            <Link to="/products" className="btn btn-outline" style={{ padding: '0.6rem 1.5rem', fontSize: '0.85rem' }}>View All</Link>
          </div>
          
          <div className="grid grid-cols-4 md-grid-cols-4 gap-6">
            {newArrivals.map(product => (
              <Link to={`/product/${product.id}`} key={product.id} className="product-card" style={{display: "flex", flexDirection: "column", height: "100%"}}>
                <div className="product-image-container">
                  <img src={product.image} alt={product.name} />
                  <span className="product-badge" style={{ fontSize: '0.65rem', padding: '0.15rem 0.5rem' }}>{product.category}</span>
                  <button className="product-add-btn" onClick={(e) => { e.preventDefault(); e.stopPropagation(); }} style={{ padding: '0.6rem', fontSize: '0.75rem' }}>
                    Quick Add
                  </button>
                </div>
                <div className="product-card-body" style={{ padding: '1rem' }}>
                  <h3 className="product-title" style={{ fontSize: '1rem' }}>{product.name}</h3>
                  <p className="product-price" style={{ fontSize: '0.95rem' }}>{product.price} ج.م</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* === BUNDLES === */}
      <section className="bundle-container">
        <div className="bundle-image">
          <img src="/images/source_beauty_body_mist_discovery_set.png" alt="Mile Cosmetics Beauty Bundles" style={{ objectFit: 'cover' }} />
        </div>
        <div className="bundle-content">
          <span style={{ textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem', color: 'var(--text-body)' }}>Curated For You</span>
          <h2>Exclusive Beauty Bundles</h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-body)', marginBottom: '3rem', maxWidth: '400px' }}>
            Save up to 35% when you shop our expertly curated routine sets. Complete skincare, haircare, and fragrance kits at special bundled prices.
          </p>
          <div>
            <Link to="/bundles" className="btn btn-primary">Shop All Bundles</Link>
          </div>
        </div>
      </section>

      {/* === CUSTOMER REVIEWS === */}
      <section style={{ padding: '8rem 0' }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Customer Reviews</h2>
            <p className="section-subtitle">Real results from our Mile Cosmo community.</p>
          </div>
          
          <div className="grid lg-grid-cols-3 gap-6">
            {reviews.map((review, i) => (
              <div key={i} className="review-card">
                <div className="review-stars">
                  {[1,2,3,4,5].map(star => <Star key={star} size={18} fill="currentColor" />)}
                </div>
                <p className="review-text">"{review.text}"</p>
                <p className="review-author">- {review.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
