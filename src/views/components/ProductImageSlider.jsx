import React, { useState, useEffect, useRef, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getResponsiveImageProps } from "../../services/storageService";

/**
 * ProductImageSlider
 * 
 * Auto-sliding image carousel supporting:
 * - 5-second auto transition
 * - Pause on hover / resume on mouse leave
 * - Mobile touch swipe (left / right)
 * - Prev / Next navigation arrows
 * - Interactive pagination dots
 * - Current image counter (e.g. 1/3)
 * - Rotating product effect with smooth fade & subtle zoom transition
 */
const ProductImageSlider = ({
  images = [],
  alt = "Product Image",
  aspectRatio = "1/1",
  autoPlayInterval = 10000,
  showDots = true,
  showArrows = true,
  showCounter = true,
  showThumbnails = false,
  className = "",
  style = {},
  variant = "card", // "card" | "detail"
}) => {
  // Normalize images list
  const validImages = Array.isArray(images) && images.length > 0
    ? images.filter(Boolean)
    : ["/images/products/placeholder.png"];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef(null);

  // Viewport observer: only auto-play when card is near or within viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { rootMargin: "150px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Min swipe distance for touch trigger (in px)
  const minSwipeDistance = 45;

  // Next / Prev slide handlers
  const nextSlide = useCallback(() => {
    if (validImages.length <= 1) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev + 1) % validImages.length);
  }, [validImages.length]);

  const prevSlide = useCallback(() => {
    if (validImages.length <= 1) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev - 1 + validImages.length) % validImages.length);
  }, [validImages.length]);

  const goToSlide = (idx, e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (idx !== currentIndex) {
      setIsTransitioning(true);
      setCurrentIndex(idx);
    }
  };

  // Reset transition flag after animation completes
  useEffect(() => {
    if (!isTransitioning) return;
    const timer = setTimeout(() => setIsTransitioning(false), 450);
    return () => clearTimeout(timer);
  }, [currentIndex, isTransitioning]);

  // Auto-play interval effect (pauses when isPaused = true or card is outside viewport)
  useEffect(() => {
    if (validImages.length <= 1 || isPaused || !isVisible) return;

    const timer = setInterval(() => {
      nextSlide();
    }, autoPlayInterval);

    return () => clearInterval(timer);
  }, [validImages.length, isPaused, isVisible, autoPlayInterval, nextSlide]);

  // Touch handlers for mobile swipe
  const onTouchStartHandler = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMoveHandler = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEndHandler = (e) => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      if (e) {
        e.preventDefault();
      }
      nextSlide();
    } else if (isRightSwipe) {
      if (e) {
        e.preventDefault();
      }
      prevSlide();
    }
  };

  const handleArrowClick = (e, direction) => {
    e.preventDefault();
    e.stopPropagation();
    if (direction === "prev") {
      prevSlide();
    } else {
      nextSlide();
    }
  };

  return (
    <div
      ref={containerRef}
      className={`product-slider-wrapper ${variant === "detail" ? "detail-slider" : "card-slider"} ${className}`}
      style={{
        position: "relative",
        width: "100%",
        aspectRatio,
        overflow: "hidden",
        backgroundColor: "#ffffff",
        ...style,
      }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={onTouchStartHandler}
      onTouchMove={onTouchMoveHandler}
      onTouchEnd={onTouchEndHandler}
      role="region"
      aria-label={`${alt} Image Gallery`}
    >
      {/* Slides Container */}
      <div
        className="product-slider-stage"
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
        }}
      >
        {validImages.map((imgSrc, idx) => {
          const isActive = idx === currentIndex;
          return (
            <div
              key={`${imgSrc}-${idx}`}
              className={`product-slider-slide ${isActive ? "active" : ""}`}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                opacity: isActive ? 1 : 0,
                transform: isActive ? "scale(1)" : "scale(1.02)",
                transition: "opacity 0.45s ease-in-out, transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)",
                pointerEvents: isActive ? "auto" : "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img
                {...getResponsiveImageProps(imgSrc, variant)}
                alt={`${alt} - view ${idx + 1}`}
                decoding="async"
                loading={variant === "card" ? "lazy" : (idx === 0 ? "eager" : "lazy")}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  userSelect: "none",
                  WebkitUserDrag: "none",
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Angle Rotation Badge / Counter (e.g. 1/3) */}
      {showCounter && validImages.length > 1 && (
        <div
          className="product-slider-counter"
          aria-live="polite"
        >
          <span>{currentIndex + 1}</span>
          <span className="counter-sep">/</span>
          <span>{validImages.length}</span>
        </div>
      )}

      {/* Navigation Arrows */}
      {showArrows && validImages.length > 1 && (
        <>
          <button
            type="button"
            className="product-slider-arrow prev"
            onClick={(e) => handleArrowClick(e, "prev")}
            aria-label="Previous image"
            title="الصورة السابقة"
          >
            <ChevronLeft size={variant === "detail" ? 22 : 16} />
          </button>
          <button
            type="button"
            className="product-slider-arrow next"
            onClick={(e) => handleArrowClick(e, "next")}
            aria-label="Next image"
            title="الصورة التالية"
          >
            <ChevronRight size={variant === "detail" ? 22 : 16} />
          </button>
        </>
      )}

      {/* Pagination Dots */}
      {showDots && validImages.length > 1 && (
        <div
          className="product-slider-dots"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
        >
          {validImages.map((_, idx) => (
            <button
              key={idx}
              type="button"
              className={`product-slider-dot ${idx === currentIndex ? "active" : ""}`}
              onClick={(e) => goToSlide(idx, e)}
              aria-label={`Go to slide ${idx + 1}`}
              title={`زاوية ${idx + 1}`}
            />
          ))}
        </div>
      )}

      {/* Thumbnail Strip (for ProductDetail) */}
      {showThumbnails && validImages.length > 1 && (
        <div className="product-slider-thumbnails">
          {validImages.map((imgSrc, idx) => (
            <button
              key={idx}
              type="button"
              className={`slider-thumb-btn ${idx === currentIndex ? "active" : ""}`}
              onClick={(e) => goToSlide(idx, e)}
            >
              <img src={imgSrc} alt={`${alt} thumb ${idx + 1}`} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductImageSlider;

