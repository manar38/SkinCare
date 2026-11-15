import React, { createContext, useState, useEffect } from "react";
import { WishlistModel } from "../models/WishlistModel";

export const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState([]);
  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    const saved = WishlistModel.getWishlist();
    setWishlist(saved);
  }, []);

  useEffect(() => {
    WishlistModel.saveWishlist(wishlist);
  }, [wishlist]);

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  };

  const isWishlisted = (productId) => {
    if (!productId) return false;
    return wishlist.some((id) => String(id) === String(productId));
  };

  const toggleWishlist = (productId, productName = "") => {
    if (!productId) return false;
    const strId = String(productId);
    const exists = wishlist.some((id) => String(id) === strId);

    if (exists) {
      setWishlist((prev) => prev.filter((id) => String(id) !== strId));
      showToast(
        productName
          ? `Removed "${productName}" from favorites`
          : "Removed from favorites"
      );
      return false;
    } else {
      setWishlist((prev) => [...prev, strId]);
      showToast(
        productName
          ? `Added "${productName}" to favorites ❤️`
          : "Added to favorites ❤️"
      );
      return true;
    }
  };

  const removeFromWishlist = (productId) => {
    const strId = String(productId);
    setWishlist((prev) => prev.filter((id) => String(id) !== strId));
    showToast("Removed from favorites");
  };

  const clearWishlist = () => {
    setWishlist([]);
  };

  const wishlistCount = wishlist.length;

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        isWishlisted,
        toggleWishlist,
        removeFromWishlist,
        clearWishlist,
        wishlistCount,
        toastMessage,
      }}
    >
      {children}
      {toastMessage && (
        <div className="wishlist-toast-notification">
          <span>{toastMessage}</span>
        </div>
      )}
    </WishlistContext.Provider>
  );
};
