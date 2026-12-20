import React, { createContext, useState, useEffect, useContext, useRef } from "react";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../config/firebase";
import { CartModel } from "../models/CartModel";
import { AuthContext } from "./AuthContext";

export const CartContext = createContext();

export const AVAILABLE_COUPONS = [
  {
    code: "KGLOW15",
    type: "percent",
    value: 15,
    label: "خصم 15% على جميع المنتجات",
  },
  {
    code: "BEAUTY20",
    type: "percent",
    value: 20,
    label: "خصم 20% لفترة محدودة",
  },
  {
    code: "GLOW10",
    type: "percent",
    value: 10,
    label: "خصم 10% على العناية بالبشرة",
  },
  {
    code: "SAVE50",
    type: "fixed",
    value: 50,
    label: "خصم 50 ج.م على إجمالي الطلب",
  },
  {
    code: "MILE10",
    type: "percent",
    value: 10,
    label: "خصم 10% كود ترحيبي مايل كوزمو",
  },
  {
    code: "FIRSTBUY",
    type: "percent",
    value: 15,
    label: "خصم 15% للطلب الأول",
  },
];

export const CartProvider = ({ children }) => {
  const { currentUser } = useContext(AuthContext) || {};
  const [cart, setCart] = useState([]);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const isHydratingRef = useRef(false);

  useEffect(() => {
    setCart(CartModel.getCart());
  }, []);

  // Load & merge cart from Firestore when user logs in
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

        const localCart = CartModel.getCart();
        const remoteCart = snap.exists() && Array.isArray(snap.data().cart) ? snap.data().cart : [];

        // Merge local + remote by product.id + variant
        const merged = [...remoteCart];
        for (const localItem of localCart) {
          const idx = merged.findIndex(
            (r) =>
              r.product?.id === localItem.product?.id &&
              (r.variant || null) === (localItem.variant || null)
          );
          if (idx >= 0) {
            merged[idx] = { ...merged[idx], quantity: Math.max(merged[idx].quantity, localItem.quantity) };
          } else {
            merged.push(localItem);
          }
        }

        setCart(merged);
        CartModel.saveCart(merged);
        await setDoc(userRef, { cart: merged, updatedAt: serverTimestamp() }, { merge: true });
      } catch (err) {
        console.warn("Cart Firestore sync failed:", err);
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
    CartModel.saveCart(cart);
    const uid = currentUser?.uid;
    if (uid && !isHydratingRef.current) {
      setDoc(doc(db, "users", uid), { cart, updatedAt: serverTimestamp() }, { merge: true }).catch((err) =>
        console.warn("Failed to save cart to Firestore:", err)
      );
    }
  }, [cart, currentUser?.uid]);

  const addToCart = (product, quantity = 1, variant = null) => {
    setCart((prevCart) => {
      const normVariant = variant || null;
      const existingItemIndex = prevCart.findIndex(
        (item) =>
          item.product.id === product.id &&
          (item.variant || null) === normVariant,
      );
      if (existingItemIndex >= 0) {
        const newCart = [...prevCart];
        newCart[existingItemIndex].quantity += quantity;
        return newCart;
      } else {
        return [...prevCart, { product, quantity, variant: normVariant }];
      }
    });
  };

  const removeFromCart = (productId, variant = null) => {
    const normVariant = variant || null;
    setCart((prevCart) =>
      prevCart.filter(
        (item) =>
          !(
            item.product.id === productId &&
            (item.variant || null) === normVariant
          ),
      ),
    );
  };

  const updateQuantity = (productId, quantity, variant = null) => {
    if (quantity <= 0) {
      removeFromCart(productId, variant);
      return;
    }
    const normVariant = variant || null;
    setCart((prevCart) => {
      const newCart = [...prevCart];
      const itemIndex = newCart.findIndex(
        (item) =>
          item.product.id === productId &&
          (item.variant || null) === normVariant,
      );
      if (itemIndex >= 0) {
        newCart[itemIndex].quantity = quantity;
      }
      return newCart;
    });
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  const cartTotal = cart.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );
  const cartItemCount = cart.reduce((count, item) => count + item.quantity, 0);

  // Discount calculation
  let discountAmount = 0;
  if (appliedCoupon && cartTotal > 0) {
    if (appliedCoupon.type === "percent") {
      discountAmount = Math.round((cartTotal * appliedCoupon.value) / 100);
    } else if (appliedCoupon.type === "fixed") {
      discountAmount = Math.min(cartTotal, appliedCoupon.value);
    }
  }

  const finalTotal = Math.max(0, cartTotal - discountAmount);

  const applyCoupon = (rawCode) => {
    if (!rawCode || !rawCode.trim()) {
      return { success: false, message: "يرجى إدخال كود الخصم أولاً" };
    }
    const cleanCode = rawCode.trim().toUpperCase();
    const found = AVAILABLE_COUPONS.find(
      (c) => c.code.toUpperCase() === cleanCode,
    );

    if (found) {
      setAppliedCoupon(found);
      return {
        success: true,
        coupon: found,
        message: `تم تطبيق كود الخصم "${found.code}" بنجاح!`,
      };
    } else {
      return {
        success: false,
        message: "كود الخصم غير صحيح أو منتهي الصلاحية",
      };
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        cartItemCount,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        discountAmount,
        finalTotal,
        availableCoupons: AVAILABLE_COUPONS,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
