import Link from "next/link";
import React from "react";

const NavBar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-3">

      <div className="container-fluid">

        {/* LOGO */}
        <Link className="navbar-brand fw-bold" href="/">
          🛍️ MyStore
        </Link>

        {/* TOGGLER */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* LINKS */}
        <div className="collapse navbar-collapse" id="navbarSupportedContent">

          <ul className="navbar-nav me-auto mb-2 mb-lg-0">

            <li className="nav-item">
              <Link className="nav-link" href="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" href="/blog">
                Blog
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" href="/about">
                About
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" href="/products">
                Products
              </Link>
            </li>

          </ul>

          <div className="d-flex gap-2">
            <button className="btn btn-outline-dark btn-sm">
              Login
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default NavBar;