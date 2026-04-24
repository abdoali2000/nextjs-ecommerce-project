import React from "react";
import { useRouter } from "next/router";
import Image from "next/image";
import { signIn, useSession } from "next-auth/react";
import Link from "next/link";


const HomeComponent = () => {
  const router = useRouter();

  const {data: session} = useSession()

  if(!session) {
    return(
      <>
      <h1>Home Page</h1>
      <Link href="/api/auth/signin" onClick={signIn} className="btn btn-dark">Sing In </Link>
      </>
    )

  }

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

        {/* IMAGE - Using Next.js Image with fill for proper responsive sizing */}
        <div className="image">
          <Image
            src="https://images.unsplash.com/photo-1549497538-303791108f95"
            alt="hero"
            fill
            className="image-fill"
            style={{ objectFit: 'cover' }}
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
          gap: 40px;
        }

        .text {
          max-width: 45%;
          flex: 1;
        }

        .tag {
          letter-spacing: 2px;
          font-size: 12px;
          color: gray;
          text-transform: uppercase;
        }

        h1 {
          font-size: 60px;
          margin: 10px 0;
          font-weight: 700;
        }

        .desc {
          color: #666;
          margin-bottom: 20px;
          line-height: 1.6;
        }

        .image {
          position: relative;
          width: 420px;
          height: 420px;
          flex: 1;
          border-radius: 15px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }

        .image-fill {
          border-radius: 15px !important;
        }

        @media (max-width: 768px) {
          .hero {
            flex-direction: column;
            text-align: center;
            padding: 40px 20px;
          }

          .text {
            max-width: 100%;
          }

          .image {
            width: 100%;
            height: 300px;
          }
        }
      `}</style>

    </div>
  );
};

export default HomeComponent;