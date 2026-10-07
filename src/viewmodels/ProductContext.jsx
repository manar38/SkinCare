import React, { createContext, useState, useEffect } from "react";
import { ProductModel } from "../models/ProductModel";

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadProducts = async () => {
    setIsLoading(true);
    const data = await ProductModel.getAllProducts();
    setProducts(data);
    setIsLoading(false);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const addProduct = async (productData) => {
    const newProduct = await ProductModel.addProduct(productData);
    const data = await ProductModel.getAllProducts();
    setProducts(data);
    return newProduct;
  };

  const deleteProduct = async (id) => {
    await ProductModel.deleteProduct(id);
    const data = await ProductModel.getAllProducts();
    setProducts(data);
  };

  const updateProduct = async (id, productData) => {
    const updated = await ProductModel.updateProduct(id, productData);
    const data = await ProductModel.getAllProducts();
    setProducts(data);
    return updated;
  };

  const getProductById = (id) => {
    // Keep this synchronous by reading from state
    return products.find(p => p.id === id);
  };

  if (isLoading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ width: '40px', height: '40px', borderRadius: '50%', border: '4px solid var(--primary-light)', borderTopColor: 'var(--primary-dark)', animation: 'spin 1s linear infinite' }} />
        <p style={{ color: 'var(--text-body)', fontFamily: 'Outfit' }}>Loading Products from API...</p>
        <style>{`
          @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        `}</style>
      </div>
    );
  }

  return (
    <ProductContext.Provider
      value={{ products, addProduct, updateProduct, deleteProduct, getProductById }}
    >
      {children}
    </ProductContext.Provider>
  );
};
