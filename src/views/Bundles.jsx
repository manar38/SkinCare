import React, { useContext, useState } from "react";
import { ProductContext } from "../viewmodels/ProductContext";
import { CartContext } from "../viewmodels/CartContext";
import { WishlistContext } from "../viewmodels/WishlistContext";
import ProductCard from "./components/ProductCard";
import SEO from "./components/SEO";

const Bundles = () => {
  const { products } = useContext(ProductContext);
  const { addToCart } = useContext(CartContext);
  const { isWishlisted, toggleWishlist } = useContext(WishlistContext);
  const [addedId, setAddedId] = useState(null);

  const bundleProducts = products.filter((p) => {
    const cat = (p.category || "").toLowerCase();
    const name = (p.name || "").toLowerCase();
    const nameAr = (p.nameAr || "").toLowerCase();

    // 1. Must be categorized as Bundles / Routines
    const isBundleCategory =
      cat === "bundles" ||
      cat === "bundles & offers" ||
      cat === "routines";

    // 2. Or explicitly named bundle, offer, routine, kit, set, collection
    // (excluding single products from brands like Aloekita and hair coloring kits)
    const hasBundleKeyword =
      /\b(bundle|offer|routine|kit)\b/i.test(name) &&
      !/aloekita/i.test(name) &&
      !/coloring\s*kit/i.test(name);

    const hasArabicBundleKeyword =
      /\b(باقة|مجموعة|عرض|بوكس|بكج|روتين)\b/i.test(nameAr);

    return isBundleCategory || hasBundleKeyword || hasArabicBundleKeyword;
  });

  const handleAddToCart = (e, bundle) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(bundle, 1);
    setAddedId(bundle.id);
    setTimeout(() => setAddedId(null), 2000);
  };

  const handleToggleFav = (e, bundle) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(bundle.id, bundle.name);
  };

  const bundlesSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "باقات وعروض الجمال الحصرية • Mile Cosmo",
    "description": "تسوقي باقات ومجموعات العناية المتكاملة للبشرة والشعر والجسم من Mile Cosmo بأسعار توفير خاصة وشحن سريع لجميع محافظات مصر.",
    "url": "https://milecosmo.com/bundles",
  };

  return (
    <div
      className="container animate-fade-in"
      style={{ padding: "3rem 1.5rem 5rem" }}
    >
      <SEO
        title="Exclusive Beauty Bundles • Save up to 35%"
        description="Shop curated routine bundles for skincare, haircare, and body care at special discounted prices from Mile Cosmo. Fast delivery across Egypt."
        canonicalUrl="https://milecosmo.com/bundles"
        schema={bundlesSchema}
      />

      <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
        <h1 className="section-title">Bundles</h1>
        <p className="section-subtitle">
          Curated skincare, haircare, and body care sets at special prices.
        </p>
      </div>

      <div className="grid grid-cols-4 md-grid-cols-4 sm-grid-cols-2 gap-6">
        {bundleProducts.map((bundle) => (
          <ProductCard
            key={bundle.id}
            product={bundle}
            isFav={isWishlisted(bundle.id)}
            isAdded={addedId === bundle.id}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleFav}
            actionLabel="Details"
          />
        ))}
      </div>

      {bundleProducts.length === 0 && (
        <div
          style={{
            textAlign: "center",
            padding: "4rem 0",
            color: "var(--text-body)",
          }}
        >
          <p>Loading bundles...</p>
        </div>
      )}
    </div>
  );
};

export default Bundles;
