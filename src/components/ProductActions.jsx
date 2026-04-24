"use client";

import { useState } from "react";

export default function ProductActions({ productId, onActionComplete }) {
  const [loading, setLoading] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showUpdateForm, setShowUpdateForm] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
    brand: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAdd = async () => {
    if (
      !formData.title ||
      !formData.price ||
      !formData.category
    ) {
      alert("Please fill in all required fields");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("https://dummyjson.com/products/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      console.log("✅ Product Added:", result);
      alert(`Product "${result.title}" added successfully!`);
      setFormData({
        title: "",
        price: "",
        description: "",
        category: "",
        brand: "",
      });
      setShowAddForm(false);
      if (onActionComplete) onActionComplete();
    } catch (error) {
      console.error("❌ Add Error:", error);
      alert("Failed to add product");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    if (!productId) {
      alert("No product ID found");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(
        `https://dummyjson.com/products/${productId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );

      const result = await response.json();
      console.log("✅ Product Updated:", result);
      alert(`Product "${result.title}" updated successfully!`);
      setShowUpdateForm(false);
      if (onActionComplete) onActionComplete();
    } catch (error) {
      console.error("❌ Update Error:", error);
      alert("Failed to update product");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!productId) {
      alert("No product ID found");
      return;
    }

    if (!confirm("Are you sure you want to delete this product?")) {
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(
        `https://dummyjson.com/products/${productId}`,
        {
          method: "DELETE",
        }
      );

      const result = await response.json();
      console.log("✅ Product Deleted:", result);
      alert("Product deleted successfully!");
      if (onActionComplete) onActionComplete();
    } catch (error) {
      console.error("❌ Delete Error:", error);
      alert("Failed to delete product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card mt-4 shadow-sm">
      <div className="card-header bg-primary text-white">
        <h5 className="mb-0">Product Management</h5>
      </div>
      <div className="card-body">
        <div className="d-flex gap-2 flex-wrap mb-4">
          <button
            className="btn btn-success"
            onClick={() => setShowAddForm(!showAddForm)}
            disabled={loading}
          >
            {showAddForm ? "Cancel" : "➕ Add Product"}
          </button>
          {productId && (
            <>
              <button
                className="btn btn-info"
                onClick={() => setShowUpdateForm(!showUpdateForm)}
                disabled={loading}
              >
                {showUpdateForm ? "Cancel" : "✏️ Update Product"}
              </button>
              <button
                className="btn btn-danger"
                onClick={handleDelete}
                disabled={loading}
              >
                {loading ? "Deleting..." : "🗑️ Delete Product"}
              </button>
            </>
          )}
        </div>

        {/* Add Form */}
        {showAddForm && (
          <div className="border rounded p-3 bg-light mb-3">
            <h6 className="mb-3">Add New Product</h6>
            <input
              type="text"
              name="title"
              placeholder="Product Title"
              value={formData.title}
              onChange={handleInputChange}
              className="form-control mb-2"
            />
            <input
              type="number"
              name="price"
              placeholder="Price"
              value={formData.price}
              onChange={handleInputChange}
              className="form-control mb-2"
            />
            <textarea
              name="description"
              placeholder="Description"
              value={formData.description}
              onChange={handleInputChange}
              className="form-control mb-2"
              rows="3"
            ></textarea>
            <input
              type="text"
              name="category"
              placeholder="Category"
              value={formData.category}
              onChange={handleInputChange}
              className="form-control mb-2"
            />
            <input
              type="text"
              name="brand"
              placeholder="Brand"
              value={formData.brand}
              onChange={handleInputChange}
              className="form-control mb-2"
            />
            <button
              className="btn btn-success w-100"
              onClick={handleAdd}
              disabled={loading}
            >
              {loading ? "Adding..." : "Add Product"}
            </button>
          </div>
        )}

        {/* Update Form */}
        {showUpdateForm && productId && (
          <div className="border rounded p-3 bg-light">
            <h6 className="mb-3">Update Product</h6>
            <input
              type="text"
              name="title"
              placeholder="Product Title"
              value={formData.title}
              onChange={handleInputChange}
              className="form-control mb-2"
            />
            <input
              type="number"
              name="price"
              placeholder="Price"
              value={formData.price}
              onChange={handleInputChange}
              className="form-control mb-2"
            />
            <textarea
              name="description"
              placeholder="Description"
              value={formData.description}
              onChange={handleInputChange}
              className="form-control mb-2"
              rows="3"
            ></textarea>
            <input
              type="text"
              name="category"
              placeholder="Category"
              value={formData.category}
              onChange={handleInputChange}
              className="form-control mb-2"
            />
            <input
              type="text"
              name="brand"
              placeholder="Brand"
              value={formData.brand}
              onChange={handleInputChange}
              className="form-control mb-2"
            />
            <button
              className="btn btn-info w-100"
              onClick={handleUpdate}
              disabled={loading}
            >
              {loading ? "Updating..." : "Update Product"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
