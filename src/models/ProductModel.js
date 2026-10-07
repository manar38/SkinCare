import { v4 as uuidv4 } from "uuid";

const PRODUCTS_STORAGE_KEY = "skincare_products_v26";

export class ProductModel {
  static async fetchFromAPI() {
    try {
      const res = await fetch("/products.json?t=" + Date.now());
      const data = await res.json();
      return data.products;
    } catch (e) {
      console.error("Error fetching from API", e);
      return [];
    }
  }

  static async getAllProducts() {
    const productsJson = localStorage.getItem(PRODUCTS_STORAGE_KEY);
    if (!productsJson) {
      const apiProducts = await this.fetchFromAPI();
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(apiProducts));
      return apiProducts;
    }
    try {
      const parsed = JSON.parse(productsJson);
      const hasBundles = parsed.some(p => p.category === 'Bundles');
      if (!hasBundles || parsed.length < 100) {
        const apiProducts = await this.fetchFromAPI();
        localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(apiProducts));
        return apiProducts;
      }
      return parsed;
    } catch (e) {
      console.error("Error parsing products from local storage", e);
      return [];
    }
  }

  static async getProductById(id) {
    const products = await this.getAllProducts();
    return products.find((p) => p.id === id);
  }

  static async addProduct(productData) {
    const products = await this.getAllProducts();
    const newProduct = {
      id: uuidv4(),
      ...productData,
    };
    products.push(newProduct);
    localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
    return newProduct;
  }

  static async updateProduct(id, updatedData) {
    const products = await this.getAllProducts();
    const index = products.findIndex((p) => p.id === id);
    if (index !== -1) {
      products[index] = { ...products[index], ...updatedData };
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
      return products[index];
    }
    return null;
  }

  static async deleteProduct(id) {
    let products = await this.getAllProducts();
    products = products.filter((p) => p.id !== id);
    localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
    return products;
  }
}
