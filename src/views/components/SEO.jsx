import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";

const DEFAULT_TITLE = "Mile Cosmo | It starts with a step. We’ll walk the mile with you.";
const DEFAULT_DESCRIPTION =
  "Discover luxury skincare, haircare, makeup, and authentic 100% Korean beauty essentials in Egypt at Mile Cosmo. Fast delivery and premium quality guaranteed.";
const DEFAULT_IMAGE = "https://milecosmo.com/logo.png";
const SITE_NAME = "Mile Cosmo";
const SITE_URL = "https://milecosmo.com";

/**
 * Enterprise SEO & Structured Data (JSON-LD) Component
 * Manages Title, Meta Description, Open Graph, Twitter Cards, Canonical URL, and Schema Markup.
 */
const SEO = ({
  title,
  description = DEFAULT_DESCRIPTION,
  image = DEFAULT_IMAGE,
  canonicalUrl,
  type = "website",
  noindex = false,
  schema = null,
  productData = null,
}) => {
  const location = useLocation();

  const fullTitle = title
    ? `${title} | ${SITE_NAME}`
    : DEFAULT_TITLE;

  const currentUrl = canonicalUrl || `${SITE_URL}${location.pathname}${location.search || ""}`;
  const fullImage = image.startsWith("http") ? image : `${SITE_URL}${image}`;

  // Synchronize document elements directly to ensure compatibility across all rendering modes
  useEffect(() => {
    document.title = fullTitle;

    const setMeta = (name, content, isProperty = false) => {
      const attr = isProperty ? "property" : "name";
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta("description", description);
    setMeta("robots", noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1");

    // Open Graph
    setMeta("og:title", fullTitle, true);
    setMeta("og:description", description, true);
    setMeta("og:type", type, true);
    setMeta("og:url", currentUrl, true);
    setMeta("og:image", fullImage, true);
    setMeta("og:image:alt", fullTitle, true);
    setMeta("og:site_name", SITE_NAME, true);
    setMeta("og:locale", "ar_EG", true);

    // Twitter
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", fullTitle);
    setMeta("twitter:description", description);
    setMeta("twitter:image", fullImage);

    // Canonical Link
    let canonicalEl = document.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement("link");
      canonicalEl.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute("href", currentUrl);

    // Product specific Open Graph
    if (productData) {
      if (productData.price) setMeta("product:price:amount", String(productData.price), true);
      setMeta("product:price:currency", "EGP", true);
      setMeta("product:availability", productData.inStock !== false ? "in stock" : "out of stock", true);
    }

    // JSON-LD Structured Data script management
    const scriptId = "seo-json-ld";
    let scriptEl = document.getElementById(scriptId);
    if (schema) {
      if (!scriptEl) {
        scriptEl = document.createElement("script");
        scriptEl.id = scriptId;
        scriptEl.type = "application/ld+json";
        document.head.appendChild(scriptEl);
      }
      scriptEl.textContent = JSON.stringify(schema);
    } else if (scriptEl) {
      scriptEl.remove();
    }
  }, [fullTitle, description, fullImage, currentUrl, type, noindex, schema, productData]);

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}
      <link rel="canonical" href={currentUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:image" content={fullImage} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="ar_EG" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={fullImage} />
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}
    </>
  );
};

export default SEO;

