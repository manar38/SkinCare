import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
  writeBatch,
  query,
  orderBy,
} from "firebase/firestore";
import { db } from "../config/firebase";
import { standardizeProductImage } from "../services/cloudinaryService";

const PRODUCTS_COLLECTION = "products";

// Old localStorage keys to clear on startup
const OLD_STORAGE_KEYS = [
  "skincare_products_v28",
  "skincare_products_v29",
  "skincare_products",
];

export class ProductModel {
  /**
   * Clear any old localStorage caches from previous versions.
   * Called once on app startup.
   */
  static clearOldCache() {
    OLD_STORAGE_KEYS.forEach((key) => {
      if (localStorage.getItem(key)) {
        localStorage.removeItem(key);
        console.info(`🧹 Cleared old cache: ${key}`);
      }
    });
  }

  /**
   * Check if real Firebase credentials are provided in environment
   */
  static isFirebaseConfigured() {
    const key = import.meta.env.VITE_FIREBASE_API_KEY;
    return Boolean(key && key.length > 15 && !key.includes("..."));
  }

  static normalizeProductImages(product, jsonProducts = []) {
    if (!product) return product;
    const match = jsonProducts.find(
      (lp) =>
        String(lp.id) === String(product.id) ||
        (product.legacyId && String(lp.legacyId) === String(product.legacyId)) ||
        (product.legacyId && String(lp.id) === String(product.legacyId)) ||
        (lp.name &&
          product.name &&
          lp.name.trim().toLowerCase() === product.name.trim().toLowerCase())
    );

    const isOffline = typeof navigator !== "undefined" && !navigator.onLine;
    const useCloudinaryUrl =
      !isOffline &&
      product.imageStandardized &&
      product.image &&
      product.image.includes("res.cloudinary.com");

    const image = useCloudinaryUrl
      ? product.image
      : match?.image || product.image;

    // Collect all valid images from product or matching jsonProduct
    let images = [];
    if (Array.isArray(product.images) && product.images.length > 0) {
      images = product.images.filter(Boolean);
    } else if (Array.isArray(match?.images) && match.images.length > 0) {
      images = match.images.filter(Boolean);
    } else if (image) {
      images = [image];
    }

    // Ensure the main image is included as first image
    if (image && !images.includes(image)) {
      images = [image, ...images];
    }

    return {
      ...product,
      image: image || images[0] || null,
      images,
    };
  }

  /**
   * Fetch all products from Firestore once (Standard Fetch / No WebSocket).
   * Falls back to products.json only if Firestore is completely unreachable.
   */
  static async getAllProducts() {
    const jsonProducts = await this.getProductsFromJSON();

    if (
      !this.isFirebaseConfigured() ||
      (typeof navigator !== "undefined" && !navigator.onLine)
    ) {
      return jsonProducts;
    }

    try {
      const q = query(
        collection(db, PRODUCTS_COLLECTION),
        orderBy("createdAt", "desc")
      );
      const snapshot = await getDocs(q);
      if (!snapshot.empty) {
        const firestoreMap = new Map(
          snapshot.docs.map((d) => [String(d.id), { id: d.id, ...d.data() }])
        );
        return this.applyLocalOverrides(
          jsonProducts.map((jp) => {
            const fDoc = firestoreMap.get(String(jp.id));
            if (!fDoc) return jp;
            const bestImages =
              Array.isArray(fDoc.images) && fDoc.images.length > 1
                ? fDoc.images
                : Array.isArray(jp.images) && jp.images.length > 1
                ? jp.images
                : fDoc.images || jp.images || [];
            return this.normalizeProductImages({ ...jp, ...fDoc, images: bestImages }, jsonProducts);
          })
        );
      }
    } catch (e) {
      console.warn("Retrying Firestore fetch without orderBy:", e.message);
      try {
        const snapshot = await getDocs(collection(db, PRODUCTS_COLLECTION));
        if (!snapshot.empty) {
          const firestoreMap = new Map(
            snapshot.docs.map((d) => [String(d.id), { id: d.id, ...d.data() }])
          );
          return this.applyLocalOverrides(
            jsonProducts.map((jp) => {
              const fDoc = firestoreMap.get(String(jp.id));
              if (!fDoc) return jp;
              const bestImages =
                Array.isArray(fDoc.images) && fDoc.images.length > 1
                  ? fDoc.images
                  : Array.isArray(jp.images) && jp.images.length > 1
                  ? jp.images
                  : fDoc.images || jp.images || [];
              return this.normalizeProductImages({ ...jp, ...fDoc, images: bestImages }, jsonProducts);
            })
          );
        }
      } catch (err2) {
        console.warn("Firestore completely unreachable:", err2);
      }
    }

    // Fallback to static JSON only if Firestore is empty or unreachable
    return this.applyLocalOverrides(jsonProducts);
  }

  /**
   * Backward-compatible helper for one-time fetch
   */
  static subscribeProducts(onSuccess, onError) {
    this.getAllProducts()
      .then((items) => {
        if (onSuccess) onSuccess(items);
      })
      .catch((err) => {
        if (onError) onError(err);
      });
    return () => {};
  }

  /**
   * Load products from static products.json.
   * products.json contains Cloudinary URLs already in `image` and `images` fields.
   */
  static async getProductsFromJSON() {
    try {
      const res = await fetch("/products.json?t=" + Date.now());
      const json = await res.json();
      return json.products || [];
    } catch (e) {
      console.error("Error fetching products.json:", e);
      return [];
    }
  }

  /**
   * Fetch a single product by ID from Firestore.
   */
  static async getProductById(id) {
    if (
      this.isFirebaseConfigured() &&
      (typeof navigator === "undefined" || navigator.onLine)
    ) {
      try {
        const docRef = doc(db, PRODUCTS_COLLECTION, String(id));
        const snap = await getDoc(docRef);
        if (snap.exists()) {
          const jsonProducts = await this.getProductsFromJSON();
          const match = jsonProducts.find(
            (jp) =>
              String(jp.id) === String(id) ||
              (jp.legacyId && String(jp.legacyId) === String(id))
          );
          if (match) {
            return this.normalizeProductImages(
              { ...match, ...snap.data(), id: snap.id, images: match.images, image: match.image },
              jsonProducts
            );
          }
        }
      } catch (e) {
        console.warn("Error getting single product from Firestore:", e);
      }
    }
    // Fallback: search in all products
    const all = await this.getAllProducts();
    return all.find(
      (p) => String(p.id) === String(id) || String(p.legacyId) === String(id)
    );
  }

  /**
   * Add a new product to Firestore.
   */
  static async addProduct(productData) {
    const canonicalId = productData.id || `mc-prod-${Date.now().toString(36)}`;
    const payload = {
      ...productData,
      id: canonicalId,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      price: Number(productData.price) || 0,
      oldPrice: productData.oldPrice ? Number(productData.oldPrice) : null,
      isNewArrival: Boolean(productData.isNewArrival ?? true),
      isOffer: Boolean(
        productData.oldPrice &&
          Number(productData.oldPrice) > Number(productData.price)
      ),
      stock: productData.stock !== undefined ? Number(productData.stock) : 50,
      inStock:
        productData.inStock !== undefined ? Boolean(productData.inStock) : true,
      imageStandardized: Boolean(
        productData.image && productData.image.includes("res.cloudinary.com")
      ),
      images:
        Array.isArray(productData.images) && productData.images.length > 0
          ? productData.images
          : [productData.image],
    };

    const docRef = doc(db, PRODUCTS_COLLECTION, canonicalId);
    await setDoc(docRef, payload);
    return { id: canonicalId, ...payload };
  }

  static getLocalOverrides() {
    try {
      const raw = localStorage.getItem("milecosmo_product_overrides");
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  static saveLocalOverride(id, data) {
    try {
      const overrides = this.getLocalOverrides();
      overrides[String(id)] = { ...(overrides[String(id)] || {}), ...data };
      localStorage.setItem("milecosmo_product_overrides", JSON.stringify(overrides));
    } catch (e) {
      console.warn("Could not save local product override:", e);
    }
  }

  static applyLocalOverrides(products) {
    const overrides = this.getLocalOverrides();
    if (!overrides || Object.keys(overrides).length === 0) return products;
    return products.map((p) => {
      const ov = overrides[String(p.id)];
      return ov ? { ...p, ...ov } : p;
    });
  }

  /**
   * Update an existing product in Firestore (with local override persistence).
   */
  static async updateProduct(id, updatedData) {
    const cleanData = {};
    for (const [k, v] of Object.entries(updatedData)) {
      if (v !== undefined) cleanData[k] = v;
    }

    const payload = {
      ...cleanData,
      updatedAt: new Date().toISOString(),
    };
    if (updatedData.price !== undefined) payload.price = Number(updatedData.price);
    if (updatedData.oldPrice !== undefined) {
      payload.oldPrice = updatedData.oldPrice ? Number(updatedData.oldPrice) : null;
      payload.originalPrice = payload.oldPrice;
      payload.isOffer = Boolean(payload.oldPrice && payload.oldPrice > payload.price);
    }
    if (updatedData.image && (!payload.images || payload.images.length === 0)) {
      payload.images = [updatedData.image];
    }
    if (updatedData.image && updatedData.image.includes("res.cloudinary.com")) {
      payload.imageStandardized = true;
    }

    // Always persist locally so edits immediately reflect in UI and across reloads
    this.saveLocalOverride(id, payload);

    try {
      const docRef = doc(db, PRODUCTS_COLLECTION, String(id));
      await setDoc(docRef, { ...payload, updatedAt: serverTimestamp() }, { merge: true });
    } catch (err) {
      console.warn("Firestore updateProduct warning (saved locally):", err.message);
    }

    return { id, ...payload };
  }

  /**
   * Delete a product from Firestore.
   */
  static async deleteProduct(id) {
    const docRef = doc(db, PRODUCTS_COLLECTION, String(id));
    await deleteDoc(docRef);
  }

  /**
   * Batch migration: Standardize and upload all local product images to Cloudinary
   * (1000x1000 1:1 square, #FCF8F3 background, 10% padding) and update Firestore.
   * @param {Function} onProgress - (current, total, productName) => void
   */
  static async migrateImagesToCloudinary(onProgress) {
    const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
    const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

    if (!cloudName || !uploadPreset) {
      throw new Error("Cloudinary not configured in .env");
    }

    const jsonProducts = await this.getProductsFromJSON();

    const q = query(collection(db, PRODUCTS_COLLECTION));
    const snapshot = await getDocs(q);
    const products = snapshot.docs.map((d) =>
      this.normalizeProductImages({ id: d.id, ...d.data() }, jsonProducts)
    );

    const localProducts = products.filter(
      (p) =>
        p.image && (p.image.startsWith("/images/") || p.image.startsWith("/public/"))
    );

    let migrated = 0;
    const total = localProducts.length;

    for (const product of localProducts) {
      try {
        const res = await fetch(product.image);
        if (!res.ok) {
          console.warn(`Could not fetch image for ${product.name}:`, product.image);
          migrated++;
          if (onProgress) onProgress(migrated, total, product.name);
          continue;
        }
        const rawBlob = await res.blob();
        const standardizedBlob = await standardizeProductImage(rawBlob);
        const baseName = product.image.split("/").pop().replace(/\.[^.]+$/, "");

        const formData = new FormData();
        formData.append("file", standardizedBlob, `${baseName}.webp`);
        formData.append("upload_preset", uploadPreset);
        formData.append("folder", "mile-cosmo/products");

        const uploadRes = await fetch(
          `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
          { method: "POST", body: formData }
        );
        const uploadData = await uploadRes.json();

        if (uploadData.secure_url) {
          const docRef = doc(db, PRODUCTS_COLLECTION, String(product.id));
          await updateDoc(docRef, {
            image: uploadData.secure_url,
            images: [uploadData.secure_url],
            imageStandardized: true,
            updatedAt: serverTimestamp(),
          });
          console.info(`✅ Migrated standardized image: ${product.name} → ${uploadData.secure_url}`);
        }
      } catch (err) {
        console.warn(`Failed to migrate image for ${product.name}:`, err);
      }
      migrated++;
      if (onProgress) onProgress(migrated, total, product.name);
    }

    return { migrated, total };
  }

  /**
   * Batch seed: Load all products from products.json into Firestore.
   * @param {Object} options - { uploadImages: boolean, onProgress: function }
   */
  static async seedDatabaseFromJSON(options = {}) {
    const { uploadImages = false, onProgress } =
      typeof options === "function" ? { onProgress: options } : options;

    const res = await fetch("/products_enhanced.json?t=" + Date.now());
    const json = await res.json();
    const products = json.products || [];

    const mapped = products.map((p) => {
      const img = p.imagePath || p.image || null;
      return {
        ...p,
        image: img,
        images: img ? [img] : [],
      };
    });

    const batchSize = 100;
    let written = 0;

    for (let i = 0; i < mapped.length; i += batchSize) {
      const chunk = mapped.slice(i, i + batchSize);
      const batch = writeBatch(db);

      for (const item of chunk) {
        const docRef = doc(db, PRODUCTS_COLLECTION, String(item.id));
        batch.set(
          docRef,
          {
            ...item,
            price: Number(item.price) || 0,
            oldPrice: item.oldPrice ? Number(item.oldPrice) : null,
            createdAt: item.createdAt || new Date().toISOString(),
            updatedAt: serverTimestamp(),
            isNewArrival: Boolean(item.isNewArrival),
            isOffer: Boolean(item.isOffer),
            inStock: Boolean(item.inStock !== false),
            stock: Number(item.stock) || 50,
            images: [item.image],
          },
          { merge: true }
        );
      }

      await batch.commit();
      written += chunk.length;
      if (onProgress && !uploadImages) {
        onProgress(Math.round((written / mapped.length) * 100));
      }
    }

    if (uploadImages) {
      await this.migrateImagesToCloudinary((cur, tot) => {
        if (onProgress && tot > 0) {
          onProgress(Math.round((cur / tot) * 100));
        }
      });
    }

    return written;
  }
}
