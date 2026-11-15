import React, { createContext, useState, useContext } from "react";
import QuickViewModal from "../views/components/QuickViewModal";

export const QuickViewContext = createContext();

export const QuickViewProvider = ({ children }) => {
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  const openQuickView = (product) => {
    if (!product) return;
    setQuickViewProduct(product);
    setIsOpen(true);
  };

  const closeQuickView = () => {
    setIsOpen(false);
    setTimeout(() => {
      setQuickViewProduct(null);
    }, 200);
  };

  return (
    <QuickViewContext.Provider
      value={{
        quickViewProduct,
        isOpen,
        openQuickView,
        closeQuickView,
      }}
    >
      {children}
      <QuickViewModal
        product={quickViewProduct}
        isOpen={isOpen}
        onClose={closeQuickView}
      />
    </QuickViewContext.Provider>
  );
};

export const useQuickView = () => {
  const context = useContext(QuickViewContext);
  if (!context) {
    throw new Error("useQuickView must be used within a QuickViewProvider");
  }
  return context;
};
