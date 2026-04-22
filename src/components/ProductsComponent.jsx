import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

const ProductsComponent = ({ products }) => {
  const router = useRouter();

  // Initialize with props data to match SSR and client render
  const [localProducts, setLocalProducts] = useState(products?.products || []);
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Update only if products prop changes (e.g., refetch from API)
  useEffect(() => {
    if (products?.products) {
      setLocalProducts(products.products);
    }
  }, [products?.products]);

  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:3001/products/${id}`, {
        method: "DELETE",
      });

      setLocalProducts((prev) => prev.filter((p) => p.id !== id));
      alert("Deleted successfully");
    } catch (err) {
      console.log(err);
    }
  };

  const categories = [
    "all",
    ...new Set(products?.products?.map((p) => p.category)),
  ];

  const filteredProducts =
    selectedCategory === "all"
      ? localProducts
      : localProducts.filter((p) => p.category === selectedCategory);

  return (
    <div className="container py-3">

      {/* ADD BUTTON */}
      <div className="d-flex justify-content-end mb-3">
        <button
          className="btn btn-success"
          onClick={() => router.push("/add")}
        >
          + Add Product
        </button>
      </div>

      {/* FILTER */}
      <div className="mb-3 d-flex gap-2 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`btn btn-sm ${
              selectedCategory === cat ? "btn-dark" : "btn-outline-dark"
            }`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* SWIPER */}
      <div className="swiper-container">
        <Swiper
          modules={[Autoplay, Navigation, Pagination]}
          spaceBetween={20}
          slidesPerView={3}
          loop={true}
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
          }}
          navigation={true}
          pagination={{
            clickable: true,
            dynamicBullets: true,
          }}
          breakpoints={{
            320: {
              slidesPerView: 1,
              spaceBetween: 10,
            },
            768: {
              slidesPerView: 2,
              spaceBetween: 15,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
          }}
        >
          {localProducts.map((r) => (
            <SwiperSlide key={r.id}>
              <div className="card h-100 shadow-sm">

                <img
                  src={r.thumbnail}
                  className="card-img-top"
                  style={{ height: "200px", objectFit: "cover" }}
                  alt={r.title}
                />

                <div className="card-body">

                  <h5 className="mb-3">{r.title}</h5>

                  <div className="d-flex gap-2 flex-wrap">

                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => router.push(`/products/${r.id}`)}
                    >
                      See More
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(r.id)}
                    >
                      Delete
                    </button>

                    <button
                      className="btn btn-warning btn-sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        router.push(`/edit/${r.id}`);
                      }}
                    >
                      Edit
                    </button>

                  </div>

                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <style jsx>{`
        .swiper-container {
          position: relative;
          padding: 20px 0;
        }

        :global(.swiper) {
          width: 100%;
          height: auto;
          padding-bottom: 50px;
        }

        :global(.swiper-slide) {
          height: auto;
          display: flex;
          align-items: stretch;
        }

        :global(.swiper-button-next),
        :global(.swiper-button-prev) {
          background: white;
          border-radius: 50%;
          width: 50px;
          height: 50px;
          top: 50%;
          transform: translateY(-50%);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
          z-index: 10;
        }

        :global(.swiper-button-next:after),
        :global(.swiper-button-prev:after) {
          font-size: 20px;
          color: #333;
          font-weight: bold;
        }

        :global(.swiper-pagination) {
          bottom: 0;
          display: flex;
          justify-content: center;
          gap: 8px;
        }

        :global(.swiper-pagination-bullet) {
          background: #ccc;
          opacity: 1;
          border-radius: 50%;
          width: 8px;
          height: 8px;
          margin: 0 4px;
        }

        :global(.swiper-pagination-bullet-active) {
          background: #333;
        }

        @media (max-width: 768px) {
          :global(.swiper-button-next),
          :global(.swiper-button-prev) {
            width: 40px;
            height: 40px;
          }
        }
      `}</style>

    </div>
  );
};

export default ProductsComponent;