import React, { createContext, useState, useEffect } from "react";
import { CartModel } from "../models/CartModel";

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
  const [cart, setCart] = useState([]);
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  useEffect(() => {
    setCart(CartModel.getCart());
  }, []);

  useEffect(() => {
    CartModel.saveCart(cart);
  }, [cart]);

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
