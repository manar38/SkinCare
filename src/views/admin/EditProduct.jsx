import React, { useState, useContext, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ProductContext } from "../../viewmodels/ProductContext";
import { uploadProductImage, standardizeProductImage } from "../../services/storageService";
import { CheckCircle, AlertCircle, ImageIcon } from "lucide-react";

const CATEGORIES = [
  { value: "Skin Care", label: "Skin Care (العناية بالبشرة)" },
  { value: "Hair Care", label: "Hair Care (العناية بالشعر)" },
  { value: "Body Care", label: "Body Care (العناية بالجسم)" },
  { value: "Sun Care",  label: "Sun Care (الحماية من الشمس)" },
  { value: "Fragrances", label: "Fragrances (العطور ورذاذ الجسم)" },
  { value: "Baby & Kids", label: "Baby & Kids (الأطفال والرضع)" },
  { value: "Men's Care", label: "Men's Care (العناية بالرجل)" },
  { value: "Korean",    label: "Korean K-Beauty (كوري)" },
  { value: "Makeup",    label: "Makeup (مكياج)" },
  { value: "Kids",      label: "Kids (الأطفال)" },
  { value: "Bundles",   label: "Bundles (باقات وعروض)" },
];

const EditProduct = () => {
  const { id } = useParams();
  const { getProductById, updateProduct } = useContext(ProductContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    oldPrice: "",
    category: "Skin Care",
    image: "",
    description: "",
    isNewArrival: true,
    stock: 50,
    variantsText: "",
  });

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const product = getProductById(id);
    if (product) {
      setFormData({
        name: product.name || "",
        price: product.price || "",
        oldPrice: product.oldPrice || product.originalPrice || "",
        category: product.category || "Skin Care",
        image: product.image || "",
        description: product.description || "",
        isNewArrival: product.isNewArrival !== undefined ? product.isNewArrival : true,
        stock: product.stock !== undefined ? product.stock : 50,
        variantsText: Array.isArray(product.variants) ? product.variants.join(", ") : "",
      });
      setImagePreview(product.image || "");
    }
  }, [id, getProductById]);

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

      if (imageFile) {
        setIsUploading(true);
        try {
          finalImageUrl = await uploadProductImage(imageFile, (progress) => {
            setUploadProgress(progress);
          });
        } catch (uploadErr) {
          console.warn("Storage upload failed, keeping current image:", uploadErr);
          finalImageUrl = formData.image;
        } finally {
          setIsUploading(false);
        }
      }

      const parsedVariants = formData.variantsText
        ? formData.variantsText.split(",").map((s) => s.trim()).filter(Boolean)
        : [];

      const { variantsText, ...restForm } = formData;
      await updateProduct(id, {
        ...restForm,
        image: finalImageUrl,
        price: parseFloat(formData.price),
        oldPrice: formData.oldPrice ? parseFloat(formData.oldPrice) : null,
        stock: parseInt(formData.stock, 10) || 50,
        variants: parsedVariants,
      });

      setSuccess(true);
      setTimeout(() => {
        navigate("/admin");
      }, 1500);
    } catch (err) {
      console.error("Error updating product:", err);
      setError(err.message || "Failed to update product");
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
        <h2>Product Updated Successfully in Firebase!</h2>
        <p style={{ color: "var(--text-body)" }}>
          Redirecting to product list...
        </p>
      </div>
    );
  }

  return (
    <div className="card" style={{ maxWidth: "800px", margin: "0 auto" }}>
      <h1 style={{ marginBottom: "1.5rem", fontSize: "1.5rem", borderBottom: "1px solid var(--border)", paddingBottom: "0.75rem" }}>
        Edit Product (تعديل المنتج)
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
            <label>Product Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="input-field"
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
            <span>Update Product Image (Cloudinary — مجاني 25GB)</span>
          </h3>

          <div className="grid md:grid-cols-2 gap-4 items-center">
            <div>
              <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.875rem", color: "var(--text-body)" }}>
                Upload new image (Cloudinary):
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="input-field"
                style={{ padding: "0.5rem" }}
              />
            </div>

            <div>
              <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.875rem", color: "var(--text-body)" }}>
                Or Direct Image URL:
              </label>
              <input
                type="text"
                name="image"
                value={formData.image}
                onChange={(e) => {
                  handleChange(e);
                  if (e.target.value) setImagePreview(e.target.value);
                }}
                className="input-field"
              />
            </div>
          </div>

          {/* Preview */}
          {imagePreview && (
            <div style={{ marginTop: "1rem", display: "flex", alignItems: "center", gap: "1rem" }}>
              <img
                src={imagePreview}
                alt="Preview"
                style={{ width: "80px", height: "80px", objectFit: "cover", borderRadius: "8px", border: "1px solid var(--border)" }}
              />
              <div style={{ flex: 1 }}>
                <span style={{ fontSize: "0.875rem", fontWeight: "500", display: "block" }}>
                  {imageFile ? imageFile.name : "Current Image"}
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
            Mark as New Arrival (الظهور في قسم أحدث المنتجات)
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
            style={{ resize: "vertical" }}
          ></textarea>
        </div>

        {/* Variants / Scents */}
        <div className="input-group">
          <label>Scents / Variants (الروائح أو الأنواع - افصل بينها بفاصلة ، اتركه فارغًا إذا لم يوجد)</label>
          <input
            type="text"
            name="variantsText"
            value={formData.variantsText}
            onChange={handleChange}
            className="input-field"
            placeholder="مثال: Ice Chill, Black Night, Dark Temptation"
          />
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
          >
            {isSubmitting ? "Saving to Firebase..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditProduct;
