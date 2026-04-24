"use client";

import Link from "next/link";

export default function ProductCard({ product }) {
  return (
    <div className="card h-100 shadow-sm hover-shadow">
      <div
        className="card-img-top bg-light d-flex align-items-center justify-content-center"
        style={{ height: "250px", overflow: "hidden" }}
      >
        <img
          src={product.thumbnail || product.image}
          alt={product.title}
          className="img-fluid"
          style={{ maxHeight: "100%", maxWidth: "100%" }}
        />
      </div>
      <div className="card-body d-flex flex-column">
        <h5 className="card-title text-truncate">{product.title}</h5>
        <p className="card-text text-muted small flex-grow-1">
          {product.description?.substring(0, 80)}...
        </p>
        <div className="mb-2">
          <span className="badge bg-info">{product.category}</span>
          {product.brand && <span className="badge bg-secondary ms-2">{product.brand}</span>}
        </div>
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <h4 className="mb-0">${product.price}</h4>
            <small className="text-warning">★ {product.rating || "N/A"}</small>
          </div>
          <Link
            href={`/products/${product.id}`}
            className="btn btn-sm btn-primary"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
}
