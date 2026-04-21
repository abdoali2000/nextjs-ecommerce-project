import React, { useState } from "react";
import { useRouter } from "next/router";

const AddProduct = () => {
  const router = useRouter();

  const [form, setForm] = useState({
    title: "",
    price: "",
    thumbnail: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await fetch("http://localhost:3001/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          id: Date.now(), // fake id
        }),
      });

      alert("Product Added Successfully");
      router.push("/products");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="container mt-5">
      <h2>Add Product</h2>

      <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
        <input
          name="title"
          placeholder="Title"
          className="form-control"
          onChange={handleChange}
        />

        <input
          name="price"
          placeholder="Price"
          className="form-control"
          onChange={handleChange}
        />

        <input
          name="thumbnail"
          placeholder="Image URL"
          className="form-control"
          onChange={handleChange}
        />

        <button className="btn btn-success">Add Product</button>
      </form>
    </div>
  );
};

export default AddProduct;
