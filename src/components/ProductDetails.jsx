import React from "react";

const ProductDetails = ({ product }) => {
  return (
    <div className="container py-4">
      <h1>{product.title}</h1>
      <p>{product.description}</p>
      <h3>Price: {product.price}</h3>
    </div>
  );
};

export default ProductDetails;