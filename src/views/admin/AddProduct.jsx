import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { ProductContext } from "../../viewmodels/ProductContext";
import { CheckCircle } from "lucide-react";

const AddProduct = () => {
  const { addProduct } = useContext(ProductContext);
  const navigate = useNavigate();
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    description: "",
    image: "",
    category: "Cleanser",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addProduct({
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
        <h2>Product Added Successfully!</h2>
        <p style={{ color: "var(--text-body)" }}>
          Redirecting to product list...
        </p>
      </div>
    );
  }

  return (
    <div className="card">
      <h1 style={{ marginBottom: "1.5rem", fontSize: "1.5rem" }}>
        Add New Product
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
              <option value="Cleanser">Cleanser</option>
              <option value="Toner">Toner</option>
              <option value="Serum">Serum</option>
              <option value="Moisturizer">Moisturizer</option>
              <option value="Sunscreen">Sunscreen</option>
              <option value="Mask">Mask</option>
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
            Add Product
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;
