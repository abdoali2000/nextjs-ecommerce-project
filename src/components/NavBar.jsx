'use client';

import Link from 'next/link';
import React, { useEffect, useState } from 'react';

const NavBar = () => {
  const [toastMessage, setToastMessage] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [isMounted, setIsMounted] = useState(false); // Prevent hydration mismatch

  // Fetch news every 30 seconds - Only runs on client after mount
  useEffect(() => {
    // Set mounted flag to true after component mounts (client-side only)
    setIsMounted(true);

    const fetchNews = async () => {
      try {
        const response = await fetch('/api/news');
        const data = await response.json();
        setToastMessage(data.news);
        setShowToast(true);

        // Auto-hide toast after 5 seconds
        setTimeout(() => {
          setShowToast(false);
        }, 5000);
      } catch (error) {
        console.error('Error fetching news:', error);
      }
    };

    // Fetch immediately on mount
    fetchNews();

    // Fetch every 30 seconds
    const interval = setInterval(fetchNews, 30000);

    // Cleanup interval on unmount
    return () => clearInterval(interval);
  }, []); // Empty dependency array - runs only once after mount

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-3" style={{ position: 'relative', zIndex: 100 }}>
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

              <li className="nav-item">
                <Link className="nav-link" href="/quotes">
                  Quotes
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" href="/users">
                  Users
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

      {/* News Toast - Only render after component mounts to prevent hydration mismatch */}
      {/* Conditional rendering ensures this only shows on client-side after mount */}
      {isMounted && showToast && (
        <div
          style={{
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            backgroundColor: '#f8f9fa',
            border: '1px solid #ddd',
            borderRadius: '8px',
            padding: '16px',
            maxWidth: '350px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            zIndex: 9999,
            animation: 'slideIn 0.3s ease-in-out',
          }}
        >
          <div className="d-flex justify-content-between align-items-start">
            <p style={{ margin: 0, fontSize: '14px', lineHeight: '1.5' }}>
              {toastMessage}
            </p>
            <button
              onClick={() => setShowToast(false)}
              style={{
                background: 'none',
                border: 'none',
                fontSize: '20px',
                cursor: 'pointer',
                marginLeft: '12px',
                padding: 0,
              }}
              aria-label="Close notification"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes slideIn {
          from {
            transform: translateX(400px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
    </>
  );
};

export default NavBar;