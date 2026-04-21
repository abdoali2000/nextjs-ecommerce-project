import React from "react";
import { useRouter } from "next/router";

const HomeComponent = () => {
  const router = useRouter();

  return (
    <div className="home">

      {/* HERO ONLY */}
      <section className="hero container">

        {/* TEXT */}
        <div className="text">

          <p className="tag">NEW ARRIVALS</p>

          <h1>
            New <br /> Collection
          </h1>

          <p className="desc">
            Explore products, manage CRUD operations, and build your Next.js skills.
          </p>

          <button
            className="btn btn-warning"
            onClick={() => router.push("/products")}
          >
            Shop Now →
          </button>

        </div>

        {/* IMAGE */}
        <div className="image">
          <img
            src="https://images.unsplash.com/photo-1549497538-303791108f95"
            alt="hero"
          />
        </div>

      </section>

      {/* STYLE */}
      <style jsx>{`
        .home {
          background: #f5f7fb;
          min-height: 100vh;
        }

        .hero {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 80px 20px;
        }

        .text {
          max-width: 45%;
        }

        .tag {
          letter-spacing: 2px;
          font-size: 12px;
          color: gray;
        }

        h1 {
          font-size: 60px;
          margin: 10px 0;
        }

        .desc {
          color: #666;
          margin-bottom: 20px;
        }

        .image img {
          width: 420px;
          border-radius: 15px;
        }

        @media (max-width: 768px) {
          .hero {
            flex-direction: column;
            text-align: center;
          }

          .text {
            max-width: 100%;
          }

          .image img {
            width: 100%;
            margin-top: 20px;
          }
        }
      `}</style>

    </div>
  );
};

export default HomeComponent;