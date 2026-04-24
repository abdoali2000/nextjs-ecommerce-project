import ProductActions from "@/components/ProductActions";
import { notFound } from "next/navigation";

async function getProduct(id) {
  try {
    const res = await fetch(`https://dummyjson.com/products/${id}`, {
      cache: "force-cache",
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      return null;
    }

    return await res.json();
  } catch (error) {
    console.error("Error fetching product:", error);
    return null;
  }
}

export async function generateMetadata({ params }) {
  const p = await params;
  const product = await getProduct(p.id);

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  return {
    title: `${product.title} | Product Details`,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }) {
  const p = await params;
  const product = await getProduct(p.id);

  if (!product) {
    notFound();
  }

  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-lg-6">
          <div
            className="bg-light rounded p-4 d-flex align-items-center justify-content-center"
            style={{ height: "500px" }}
          >
            <img
              src={product.thumbnail || product.image}
              alt={product.title}
              className="img-fluid"
              style={{ maxHeight: "100%", maxWidth: "100%" }}
            />
          </div>
        </div>

        <div className="col-lg-6">
          <div className="ps-lg-4">
            <div className="mb-3">
              <span className="badge bg-info me-2">{product.category}</span>
              {product.brand && (
                <span className="badge bg-secondary">{product.brand}</span>
              )}
            </div>

            <h1 className="display-6 fw-bold mb-3">{product.title}</h1>

            <p className="text-muted mb-4 lead">{product.description}</p>

            <div className="mb-4">
              <h3 className="mb-2">${product.price}</h3>
              <p className="mb-2">
                <strong>Rating:</strong>{" "}
                <span className="text-warning">
                  ★ {product.rating || "N/A"}
                </span>
              </p>
              <p className="mb-2">
                <strong>Stock:</strong>{" "}
                <span
                  className={product.stock > 0 ? "text-success" : "text-danger"}
                >
                  {product.stock > 0
                    ? `${product.stock} in stock`
                    : "Out of stock"}
                </span>
              </p>
              {product.discountPercentage && (
                <p className="mb-0">
                  <strong>Discount:</strong>{" "}
                  <span className="badge bg-warning text-dark">
                    {product.discountPercentage}% OFF
                  </span>
                </p>
              )}
            </div>

            {product.tags && product.tags.length > 0 && (
              <div className="mb-4">
                <strong>Tags:</strong>
                <div className="mt-2">
                  {product.tags.map((tag) => (
                    <span key={tag} className="badge bg-light text-dark me-2">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {product.reviews && product.reviews.length > 0 && (
              <div className="mt-5 pt-4 border-top">
                <h4 className="mb-3">Reviews ({product.reviews.length})</h4>
                <div className="row g-3">
                  {product.reviews.slice(0, 3).map((review, idx) => (
                    <div key={idx} className="col-12">
                      <div className="card border-light">
                        <div className="card-body">
                          <div className="d-flex justify-content-between mb-2">
                            <strong>{review.reviewerName}</strong>
                            <span className="text-warning">
                              ★ {review.rating}
                            </span>
                          </div>
                          <p className="card-text">{review.comment}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <ProductActions productId={product.id} />
    </div>
  );
}
