"use client";

import { useSearchParams, useRouter } from "next/navigation";

export default function FilterBar({ categories, brands }) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const currentCategory = searchParams.get("category") || "";
  const currentBrand = searchParams.get("brand") || "";

  const handleCategoryChange = (e) => {
    const params = new URLSearchParams(searchParams);
    if (e.target.value) {
      params.set("category", e.target.value);
      params.delete("brand"); // Reset brand when category changes
    } else {
      params.delete("category");
    }
    router.push(`/products?${params.toString()}`);
  };

  const handleBrandChange = (e) => {
    const params = new URLSearchParams(searchParams);
    if (e.target.value) {
      params.set("brand", e.target.value);
      params.delete("category"); // Reset category when brand changes
    } else {
      params.delete("brand");
    }
    router.push(`/products?${params.toString()}`);
  };

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-body">
        <h5 className="card-title mb-3">🔍 Filters</h5>
        <div className="row g-3">
          <div className="col-md-6">
            <label htmlFor="categoryFilter" className="form-label">
              <strong>Filter by Category</strong>
            </label>
            <select
              id="categoryFilter"
              className="form-select"
              value={currentCategory}
              onChange={handleCategoryChange}
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
{(cat.name || cat).toString().charAt(0).toUpperCase() + (cat.name || cat).toString().slice(1)}                </option>
              ))}
            </select>
          </div>

          <div className="col-md-6">
            <label htmlFor="brandFilter" className="form-label">
              <strong>Filter by Brand</strong>
            </label>
            <select
              id="brandFilter"
              className="form-select"
              value={currentBrand}
              onChange={handleBrandChange}
            >
              <option value="">All Brands</option>
              {brands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
