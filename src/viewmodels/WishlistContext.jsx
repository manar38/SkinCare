import React, { createContext, useState, useEffect, useContext, useRef } from "react";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../config/firebase";
import { WishlistModel } from "../models/WishlistModel";
import { AuthContext } from "./AuthContext";

export const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const { currentUser } = useContext(AuthContext) || {};
  const [wishlist, setWishlist] = useState([]);
  const [toastMessage, setToastMessage] = useState(null);
  const isHydratingRef = useRef(false);

  useEffect(() => {
    const saved = WishlistModel.getWishlist();
    setWishlist(saved);
  }, []);

  useEffect(() => {
    const uid = currentUser?.uid;
    if (!uid) return;
    let cancelled = false;

    const syncFromCloud = async () => {
      try {
        isHydratingRef.current = true;
        const userRef = doc(db, "users", uid);
        const snap = await getDoc(userRef);
        if (cancelled) return;

        const localList = WishlistModel.getWishlist().map(String);
        const remoteList = snap.exists() && Array.isArray(snap.data().wishlist)
          ? snap.data().wishlist.map(String)
          : [];

        const merged = Array.from(new Set([...remoteList, ...localList]));
        setWishlist(merged);
        WishlistModel.saveWishlist(merged);
        await setDoc(userRef, { wishlist: merged, updatedAt: serverTimestamp() }, { merge: true });
      } catch (err) {
        console.warn("Wishlist Firestore sync failed:", err);
      } finally {
        isHydratingRef.current = false;
      }
    };

    syncFromCloud();
    return () => {
      cancelled = true;
    };
  }, [currentUser?.uid]);

  useEffect(() => {
    WishlistModel.saveWishlist(wishlist);
    const uid = currentUser?.uid;
    if (uid && !isHydratingRef.current) {
      setDoc(doc(db, "users", uid), { wishlist, updatedAt: serverTimestamp() }, { merge: true }).catch((err) =>
        console.warn("Failed to save wishlist to Firestore:", err)
      );
    }
  }, [wishlist, currentUser?.uid]);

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
