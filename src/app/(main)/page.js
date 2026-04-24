import Link from "next/link";

export default function Home() {
  return (
    <div className="container py-5">
      <div className="row align-items-center min-vh-75">
        <div className="col-lg-6">
          <h1 className="display-4 fw-bold mb-4">Welcome to Store App 🛍️</h1>
          <p className="lead mb-4 text-muted">
            Discover our complete product management system built with Next.js
            15+ and Bootstrap. Browse through our collection of products, filter
            by category or brand, and manage products with ease.
          </p>
          <div className="d-flex gap-3">
            <Link href="/products" className="btn btn-primary btn-lg">
              Browse Products →
            </Link>
            <a
              href="https://dummyjson.com"
              target="_blank"
              className="btn btn-outline-secondary btn-lg"
            >
              Data Source
            </a>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="card bg-light border-0 shadow">
            <div className="card-body p-5 text-center">
              <h3 className="mb-4">✨ Features</h3>
              <ul className="list-unstyled">
                <li className="mb-3">
                  <strong>🔍 Smart Filtering</strong>
                  <p className="text-muted">Filter by category or brand</p>
                </li>
                <li className="mb-3">
                  <strong>➕ Add Products</strong>
                  <p className="text-muted">Create new products easily</p>
                </li>
                <li className="mb-3">
                  <strong>✏️ Update Products</strong>
                  <p className="text-muted">Modify existing products</p>
                </li>
                <li className="mb-3">
                  <strong>🗑️ Delete Products</strong>
                  <p className="text-muted">Remove products from catalog</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
