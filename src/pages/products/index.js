import Link from "next/link";
import Image from "next/image";
import dbConnect from "@/lib/dbConnect";
import Product from "@/models/Product";

export default function ProductsPage({ products }) {
  return (
    <div className="container mx-auto py-10 px-4">
      <h1 className="text-4xl font-bold mb-8">🛍️ Products</h1>

      {products.length === 0 ? (
        <p className="text-gray-500 text-lg">
          No products found. Visit /api/seed to add sample products.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <Link href={`/products/${product._id}`} key={product._id}>
              <div className="border rounded-lg shadow-md hover:shadow-lg transition-shadow p-4 cursor-pointer h-full flex flex-col">
                {/* Image Container with proper position: relative */}
                <div
                  className="relative w-full h-48 mb-4"
                  style={{ position: "relative" }}
                >
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-cover rounded"
                    style={{ objectFit: "cover" }}
                  />
                </div>

                {/* Product Info */}
                <div className="flex-grow">
                  <h2 className="text-xl font-semibold mb-2">
                    {product.title}
                  </h2>
                  <p className="text-gray-600 mb-1 text-sm">
                    Brand: {product.brand}
                  </p>
                  <p className="text-gray-600 mb-2 text-sm">
                    Category: {product.category}
                  </p>
                  <p className="text-2xl font-bold text-green-600 mb-2">
                    ${product.price}
                  </p>
                  <p
                    className={`mb-4 text-sm font-semibold ${product.stock > 0 ? "text-green-600" : "text-red-600"}`}
                  >
                    {product.stock > 0
                      ? `✅ In Stock (${product.stock})`
                      : "❌ Out of Stock"}
                  </p>
                </div>

                {/* View Details Button */}
                <button
                  className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition-colors font-semibold"
                  onClick={(e) => {
                    // Link already handles navigation, but this ensures visibility
                    e.preventDefault();
                  }}
                >
                  View Details & Buy →
                </button>
              </div>
            </Link>
          ))}
        </div>
      )}

      <style jsx>{`
        .grid {
          display: grid;
          gap: 1.5rem;
        }
      `}</style>
    </div>
  );
}

// ISR: Revalidate every 10 seconds
export async function getStaticProps() {
  try {
    await dbConnect();

    const products = await Product.find({}).sort({ createdAt: -1 }).lean(); // .lean() for better performance

    // Convert MongoDB documents to JSON-serializable objects
    const serializedProducts = products.map((product) => ({
      ...product,
      _id: product._id.toString(),
    }));

    return {
      props: {
        products: serializedProducts,
      },
      revalidate: 10, // ISR: Revalidate every 10 seconds
    };
  } catch (error) {
    console.error("Error fetching products:", error);
    return {
      props: {
        products: [],
      },
      revalidate: 5, // Retry sooner if error
    };
  }
}
