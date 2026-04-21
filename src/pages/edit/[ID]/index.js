import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";

const EditProduct = () => {
  const router = useRouter();
  const { ID } = router.query;

  const [product, setProduct] = useState({
    title: "",
    price: "",
    description: "",
  });

  // 1. GET product by ID
  useEffect(() => {
    if (!ID) return;

    const fetchProduct = async () => {
      const res = await fetch(`http://localhost:3001/products/${ID}`);
      const data = await res.json();
      setProduct(data);
    };

    fetchProduct();
  }, [ID]);

  // 2. handle change
  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  // 3. handle update (PUT)
  const handleUpdate = async (e) => {
    e.preventDefault();

    await fetch(`http://localhost:3001/products/${ID}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(product),
    });

    alert("Updated successfully");

    router.push("/products");
  };

  if (!product) return <h3>Loading...</h3>;

  return (
    <div className="container mt-4">
      <h2>Edit Product</h2>

      <form onSubmit={handleUpdate} className="d-flex flex-column gap-3">
        <input
          type="text"
          name="title"
          value={product.title}
          onChange={handleChange}
          placeholder="Title"
          className="form-control"
        />

        <input
          type="number"
          name="price"
          value={product.price}
          onChange={handleChange}
          placeholder="Price"
          className="form-control"
        />

        <textarea
          name="description"
          value={product.description}
          onChange={handleChange}
          placeholder="Description"
          className="form-control"
        />

        <button className="btn btn-success">Update Product</button>
      </form>
    </div>
  );
};

export default EditProduct;
