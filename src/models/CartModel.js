const CART_STORAGE_KEY = "skincare_cart";

export class CartModel {
  static getCart() {
    const cartJson = localStorage.getItem(CART_STORAGE_KEY);
    if (!cartJson) return [];
    try {
      return JSON.parse(cartJson);
    } catch (e) {
      console.error("Error parsing cart from local storage", e);
      return [];
    }
  }

  static saveCart(cart) {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }
}
