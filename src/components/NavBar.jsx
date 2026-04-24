'use client';

import { signOut, useSession } from 'next-auth/react';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';

const NavBar = () => {
  const { data: session } = useSession();

  const [toastMessage, setToastMessage] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);

    if (!session) return;

    const fetchNews = async () => {
      try {
        const response = await fetch('/api/news');
        const data = await response.json();
        setToastMessage(data.news);
        setShowToast(true);

        setTimeout(() => {
          setShowToast(false);
        }, 5000);
      } catch (error) {
        console.error('Error fetching news:', error);
      }
    };

    fetchNews();
    const interval = setInterval(fetchNews, 30000);

    return () => clearInterval(interval);
  }, [session]);

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-3" style={{ position: 'relative', zIndex: 100 }}>
        <div className="container-fluid">
          <Link className="navbar-brand fw-bold" href="/">
            🛍️ MyStore
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link" href="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" href="/products">Products</Link>
              </li>
              {session ? (
                <li className="nav-item">
                  <Link className="nav-link" href="#" onClick={() => signOut()}>
                    Sign Out ({session.user?.email})
                  </Link>
                </li>
              ) : (
                <li className="nav-item">
                  <Link className="nav-link" href="/api/auth/signin">Login</Link>
                </li>
              )}
            </ul>
          </div>
        </div>
      </nav>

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