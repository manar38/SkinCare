const WISHLIST_STORAGE_KEY = "skincare_wishlist";

export class WishlistModel {
  static getWishlist() {
    const json = localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!json) return [];
    try {
      const parsed = JSON.parse(json);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      console.error("Error parsing wishlist from localStorage", e);
      return [];
    }
  }

  static saveWishlist(wishlistIds) {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch (e) {
      console.error("Error saving wishlist to localStorage", e);
    }
  }
}
