import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper/modules";

const ProductsComponent = ({ products }) => {
  const router = useRouter();

  const [localProducts, setLocalProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    setLocalProducts(products?.products || []);
  }, [products]);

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
      <Swiper
        modules={[Autoplay]}
        spaceBetween={20}
        slidesPerView={3}
        loop={true}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
      >
        {filteredProducts.map((r) => (
          <SwiperSlide key={r.id}>
            <div className="card h-100 shadow-sm">

              <img
                src={r.thumbnail}
                className="card-img-top"
                style={{ height: "200px", objectFit: "cover" }}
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
  );
};

export default ProductsComponent;