import Image from "next/image";
import { useState } from "react";
import dbConnect from "@/lib/dbConnect";
import Product from "@/models/Product";

export default function ProductDetailsPage({ product, error }) {
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  if (error) {
    return (
      <div className="container mx-auto py-10 px-4">
        <p className="text-red-600 text-lg">{error}</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto py-10 px-4">
        <p className="text-gray-500 text-lg">Product not found.</p>
      </div>
    );
  }

  const totalPrice = (product.price * quantity).toFixed(2);

  // Handle Buy Product
  const handleBuy = async () => {
    if (quantity <= 0) {
      setMessage("❌ Quantity must be greater than 0");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(`/api/products/${product._id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ quantity: parseInt(quantity) }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(`❌ ${data.error}`);
      } else {
        setMessage(
          `✅ ${data.message} | Total: $${data.totalPrice} | Remaining stock: ${data.remainingStock}`,
        );
        // Reset form
        setQuantity(1);
        // Refresh page after 2 seconds to see updated stock
        setTimeout(() => window.location.reload(), 2000);
      }
    } catch (err) {
      setMessage(`❌ Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto py-10 px-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Product Image */}
        <div>
          <div className="relative w-full h-96">
            <Image
              src={product.image}
              alt={product.title}
              fill
              className="object-cover rounded-lg"
            />
          </div>
        </div>

        {/* Product Details */}
        <div>
          <h1 className="text-4xl font-bold mb-4">{product.title}</h1>

          <div className="mb-6 space-y-2">
            <p className="text-lg">
              <span className="font-semibold">Brand:</span> {product.brand}
            </p>
            <p className="text-lg">
              <span className="font-semibold">Category:</span>{" "}
              {product.category}
            </p>
            <p className="text-lg">
              <span className="font-semibold">Description:</span>{" "}
              {product.description || "No description available"}
            </p>
          </div>

          {/* Price */}
          <div className="mb-6">
            <p className="text-3xl font-bold text-green-600 mb-2">
              ${product.price}
            </p>
            <p
              className={`text-lg font-semibold ${product.stock > 0 ? "text-green-600" : "text-red-600"}`}
            >
              {product.stock > 0 ? `Stock: ${product.stock}` : "Out of Stock"}
            </p>
          </div>

          {/* Buy Section */}
          {product.stock > 0 && (
            <div className="border-t pt-6">
              <div className="mb-4">
                <label className="block text-lg font-semibold mb-2">
                  Quantity:
                </label>
                <div className="flex items-center gap-4">
                  <input
                    type="number"
                    min="1"
                    max={product.stock}
                    value={quantity}
                    onChange={(e) =>
                      setQuantity(Math.max(1, parseInt(e.target.value) || 1))
                    }
                    className="border rounded px-4 py-2 w-20 text-center"
                  />
                  <span className="text-lg font-semibold">
                    Total: ${totalPrice}
                  </span>
                </div>
              </div>

              <button
                onClick={handleBuy}
                disabled={loading}
                className="w-full bg-blue-600 text-white py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400"
              >
                {loading ? "Processing..." : "🛒 Buy Now"}
              </button>

              {message && (
                <div
                  className={`mt-4 p-4 rounded ${message.startsWith("✅") ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}
                >
                  {message}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ISR: Revalidate every 10 seconds
export async function getStaticProps(context) {
  const { ID } = context.params;

  try {
    await dbConnect();

    const product = await Product.findById(ID).lean();

    if (!product) {
      return {
        notFound: true,
        revalidate: 10,
      };
    }

    return {
      props: {
        product: {
          ...product,
          _id: product._id.toString(),
        },
      },
      revalidate: 10, // ISR: Revalidate every 10 seconds
    };
  } catch (error) {
    console.error("Error fetching product:", error);
    return {
      props: {
        error: "Failed to load product",
      },
      revalidate: 5,
    };
  }
}

// Generate static paths for pre-rendering
// Start with empty paths and build on-demand using ISR with fallback: 'blocking'
export async function getStaticPaths() {
  // Return empty paths array - pages will be built on first request
  return {
    paths: [], // Empty array: let ISR build paths on-demand
    fallback: "blocking", // ISR: Build pages on-demand and cache them
  };
}
