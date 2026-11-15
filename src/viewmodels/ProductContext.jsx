import React, { createContext, useState, useEffect } from "react";
import { ProductModel } from "../models/ProductModel";

// Create context for product data
export const ProductContext = createContext();

// Provider component
export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load products (Firestore or fallback JSON)
  const loadProducts = async () => {
    setIsLoading(true);
    try {
      const items = await ProductModel.getAllProducts();
      setProducts(items);
    } catch (err) {
      console.warn("ProductContext load error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // Run once on mount: clear old cache & fetch products
  useEffect(() => {
    ProductModel.clearOldCache();
    loadProducts();
  }, []);

  // CRUD helpers delegating to ProductModel
  const addProduct = async (productData) => {
    const newProduct = await ProductModel.addProduct(productData);
    setProducts((prev) => [newProduct, ...prev]);
    return newProduct;
  };

  const deleteProduct = async (id) => {
    await ProductModel.deleteProduct(id);
    setProducts((prev) => prev.filter((p) => String(p.id) !== String(id)));
  };

  const updateProduct = async (id, productData) => {
    const updated = await ProductModel.updateProduct(id, productData);
    setProducts((prev) =>
      prev.map((p) => (String(p.id) === String(id) ? { ...p, ...updated } : p))
    );
    return updated;
  };

  const getProductById = (id) => {
    return products.find((p) => String(p.id) === String(id));
  };

  const seedProducts = async (onProgress) => {
    const res = await ProductModel.seedDatabaseFromJSON(onProgress);
    await loadProducts();
    return res;
  };

  // Loading UI while fetching initial data
  if (isLoading && products.length === 0) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          flexDirection: "column",
          gap: "1rem",
        }}
      >
        <div
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            border: "4px solid var(--primary-light)",
            borderTopColor: "var(--primary-dark)",
            animation: "spin 1s linear infinite",
          }}
        />
        <p style={{ color: "var(--text-body)", fontFamily: "Outfit" }}>
          Loading Products from Firestore...
        </p>
        <style>{`
          @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        `}</style>
      </div>
    );
  }

  // Provide context values to children
  return (
    <ProductContext.Provider
      value={{
        products,
        isLoading,
        refreshProducts: loadProducts,
        addProduct,
        updateProduct,
        deleteProduct,
        getProductById,
        seedProducts,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export default ProductProvider;
