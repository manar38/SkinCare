import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { ProductContext } from "../../viewmodels/ProductContext";
import { uploadProductImage, standardizeProductImage } from "../../services/storageService";
import { CheckCircle, Upload, Image as ImageIcon, AlertCircle } from "lucide-react";

const CATEGORIES = [
  { value: "Skin Care", label: "Skin Care (العناية بالبشرة)" },
  { value: "Hair Care", label: "Hair Care (العناية بالشعر)" },
  { value: "Body Care", label: "Body Care (العناية بالجسم)" },
  { value: "Korean",    label: "Korean K-Beauty (كوري)" },
  { value: "Makeup",    label: "Makeup (مكياج)" },
  { value: "Kids",      label: "Kids (الأطفال)" },
  { value: "Bundles",   label: "Bundles (باقات وعروض)" },
];

const AddProduct = () => {
  const { addProduct } = useContext(ProductContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    nameAr: "",
    price: "",
    oldPrice: "",
    category: "Skin Care",
    image: "",
    description: "",
    isNewArrival: true,
    stock: 50,
  });

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      try {
        const standardized = await standardizeProductImage(file);
        setImagePreview(URL.createObjectURL(standardized));
      } catch (_) {
        setImagePreview(URL.createObjectURL(file));
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      let finalImageUrl = formData.image;

      // If a file was selected, upload it to Firebase Storage first
      if (imageFile) {
        setIsUploading(true);
        try {
          finalImageUrl = await uploadProductImage(imageFile, (progress) => {
            setUploadProgress(progress);
          });
        } catch (uploadErr) {
          console.warn("Storage upload failed, falling back to preview URL:", uploadErr);
          // If storage upload fails (e.g. storage rules or unauthenticated during test),
          // fallback to data url or placeholder
          finalImageUrl = imagePreview || formData.image || "/hero.jpg";
        } finally {
          setIsUploading(false);
        }
      }

      if (!finalImageUrl) {
        setError("Please provide an image or upload one.");
        setIsSubmitting(false);
        return;
      }

      await addProduct({
        ...formData,
        image: finalImageUrl,
        price: parseFloat(formData.price),
        oldPrice: formData.oldPrice ? parseFloat(formData.oldPrice) : null,
        stock: parseInt(formData.stock, 10) || 50,
      });

      setSuccess(true);
      setTimeout(() => {
        navigate("/admin");
      }, 1500);
    } catch (err) {
      console.error("Error creating product:", err);
      setError(err.message || "Failed to add product");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="card text-center" style={{ padding: "4rem 2rem" }}>
        <div
          style={{
            display: "inline-block",
            padding: "1.5rem",
            backgroundColor: "var(--primary-light)",
            borderRadius: "50%",
            marginBottom: "1.5rem",
          }}
        >
          <CheckCircle size={48} color="var(--primary-dark)" />
        </div>
        <h2>Product Added to Firebase!</h2>
        <p style={{ color: "var(--text-body)" }}>
          Redirecting to product list...
        </p>
      </div>
    );
  }

  return (
    <div className="card" style={{ maxWidth: "800px", margin: "0 auto" }}>
      <h1 style={{ marginBottom: "1.5rem", fontSize: "1.5rem", borderBottom: "1px solid var(--border)", paddingBottom: "0.75rem" }}>
        Add New Product (إضافة منتج جديد)
      </h1>

      {error && (
        <div style={{ backgroundColor: "var(--burgundy-50)", color: "var(--burgundy-900)", border: "1px solid var(--burgundy-200)", padding: "1rem", borderRadius: "8px", marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <AlertCircle size={20} color="var(--burgundy-700)" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Basic Info */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="input-group">
            <label>Product Name (English / Arabic)</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="input-field"
              placeholder="e.g. Clary Hair Serum 100ml"
              required
            />
          </div>

          <div className="input-group">
            <label>Category (التصنيف)</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="input-field"
              required
            >
              {CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Pricing & Stock */}
        <div className="grid md:grid-cols-3 gap-4">
          <div className="input-group">
            <label>Selling Price (ج.م) *</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              className="input-field"
              step="0.01"
              min="0"
              placeholder="350"
              required
            />
          </div>

          <div className="input-group">
            <label>Old Price (سعر قبل الخصم - اختياري)</label>
            <input
              type="number"
              name="oldPrice"
              value={formData.oldPrice}
              onChange={handleChange}
              className="input-field"
              step="0.01"
              min="0"
              placeholder="450"
            />
          </div>

          <div className="input-group">
            <label>Stock (الكمية في المخزن)</label>
            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              className="input-field"
              min="0"
            />
          </div>
        </div>

        {/* Cloudinary Image Upload */}
        <div className="card" style={{ backgroundColor: "var(--beige-100)", border: "1px dashed var(--border)", padding: "1.5rem" }}>
          <h3 style={{ fontSize: "1rem", marginBottom: "0.75rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <ImageIcon size={18} />
            <span>Product Image (Cloudinary — مجاني 25GB)</span>
          </h3>

          <div className="grid md:grid-cols-2 gap-4 items-center">
            <div>
              <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.875rem", color: "var(--text-body)" }}>
                Upload from device (Cloudinary):
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="input-field"
                style={{ padding: "0.5rem" }}
              />
              <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block", marginTop: "0.25rem" }}>
                Supports PNG, JPG, WEBP. Uploads to Cloudinary CDN (free).
              </span>
            </div>

            <div>
              <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.875rem", color: "var(--text-body)" }}>
                Or direct Image URL:
              </label>
              <input
                type="url"
                name="image"
                value={formData.image}
                onChange={(e) => {
                  handleChange(e);
                  if (e.target.value) setImagePreview(e.target.value);
                }}
                className="input-field"
                placeholder="https://... or /images/product.png"
              />
            </div>
          </div>

          {/* Preview & Progress */}
          {imagePreview && (
            <div style={{ marginTop: "1rem", display: "flex", alignItems: "center", gap: "1rem" }}>
              <img
                src={imagePreview}
                alt="Preview"
                style={{ width: "80px", height: "80px", objectFit: "cover", borderRadius: "8px", border: "1px solid var(--border)" }}
              />
              <div style={{ flex: 1 }}>
                <span style={{ fontSize: "0.875rem", fontWeight: "500", display: "block" }}>
                  {imageFile ? imageFile.name : "Image Preview"}
                </span>
                {isUploading && (
                  <div style={{ width: "100%", backgroundColor: "var(--beige-200)", borderRadius: "4px", height: "8px", marginTop: "0.5rem", overflow: "hidden" }}>
                    <div
                      style={{
                        width: `${uploadProgress}%`,
                        backgroundColor: "var(--primary-dark)",
                        height: "100%",
                        transition: "width 0.2s ease",
                      }}
                    />
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* New Arrival & Badges */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.5rem 0" }}>
          <input
            type="checkbox"
            id="isNewArrival"
            name="isNewArrival"
            checked={formData.isNewArrival}
            onChange={handleChange}
            style={{ width: "18px", height: "18px", accentColor: "var(--primary-dark)" }}
          />
          <label htmlFor="isNewArrival" style={{ fontWeight: "500", cursor: "pointer" }}>
            Mark as New Arrival (الظهور في قسم أحدث المنتجات على الصفحة الرئيسية)
          </label>
        </div>

        {/* Description */}
        <div className="input-group">
          <label>Description (وصف المنتج)</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="input-field"
            rows="4"
            required
            placeholder="اكتب وصف المنتج ومميزاته وطريقة استخدامه..."
            style={{ resize: "vertical" }}
          ></textarea>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-4 mt-4">
          <button
            type="button"
            onClick={() => navigate("/admin")}
            className="btn btn-outline"
            disabled={isSubmitting}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting}
            style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
          >
            {isSubmitting ? "Saving to Firebase..." : "Add Product"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;
