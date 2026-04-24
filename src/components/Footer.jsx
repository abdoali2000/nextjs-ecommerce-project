"use client";

export default function Footer() {
  return (
    <footer className="bg-dark text-white py-4 mt-5">
      <div className="container">
        <div className="row">
          <div className="col-md-4">
            <h5>About</h5>
            <p className="text-muted">
              Complete Product Management System built with Next.js 15+ and
              Bootstrap.
            </p>
          </div>
          <div className="col-md-4">
            <h5>Links</h5>
            <ul className="list-unstyled">
              <li>
                <a href="/" className="text-muted text-decoration-none">
                  Home
                </a>
              </li>
              <li>
                <a href="/products" className="text-muted text-decoration-none">
                  Products
                </a>
              </li>
            </ul>
          </div>
          <div className="col-md-4">
            <h5>Contact</h5>
            <p className="text-muted">Email: info@storeapp.com</p>
          </div>
        </div>
        <hr className="bg-secondary" />
        <div className="text-center text-muted">
          <p className="mb-0">
            &copy; 2026 Store App. All rights reserved. Data from{" "}
            <a href="https://dummyjson.com" className="text-decoration-none">
              DummyJSON
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
