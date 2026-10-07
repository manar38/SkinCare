import React, { useState, useContext, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ProductContext } from "../../viewmodels/ProductContext";
import { CheckCircle } from "lucide-react";

const EditProduct = () => {
  const { id } = useParams();
  const { getProductById, updateProduct } = useContext(ProductContext);
  const navigate = useNavigate();
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    description: "",
    image: "",
    category: "Skin Care",
  });

  useEffect(() => {
    const product = getProductById(id);
    if (product) {
      setFormData({
        name: product.name,
        price: product.price,
        description: product.description,
        image: product.image,
        category: product.category,
      });
    }
  }, [id, getProductById]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProduct(id, {
      ...formData,
      price: parseFloat(formData.price),
    });
    setSuccess(true);
    setTimeout(() => {
      navigate("/admin");
    }, 1500);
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
        <h2>Product Updated Successfully!</h2>
        <p style={{ color: "var(--text-body)" }}>
          Redirecting to product list...
        </p>
      </div>
    );
  }

  return (
    <div className="card">
      <h1 style={{ marginBottom: "1.5rem", fontSize: "1.5rem" }}>
        Edit Product
      </h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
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
            <label>Price (ج.م)</label>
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
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="input-group">
            <label>Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="input-field"
              required
            >
              <option value="Skin Care">Skin Care</option>
              <option value="Hair Care">Hair Care</option>
              <option value="Body Care">Body Care</option>
              <option value="Korean">Korean</option>
              <option value="Makeup">Makeup</option>
              <option value="Kids">Kids</option>
            </select>
          </div>
          <div className="input-group">
            <label>Image URL</label>
            <input
              type="url"
              name="image"
              value={formData.image}
              onChange={handleChange}
              className="input-field"
              placeholder="https://..."
              required
            />
          </div>
        </div>

        <div className="input-group">
          <label>Description</label>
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

        <div className="flex justify-end gap-4 mt-4">
          <button
            type="button"
            onClick={() => navigate("/admin")}
            className="btn btn-outline"
          >
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditProduct;
