import ProductCard from "@/components/ProductCard";
import FilterBar from "@/components/FilterBar";

async function getProducts(category = null, brand = null) {
  try {
    let url = "https://dummyjson.com/products?limit=0";
    const res = await fetch(url, {
      cache: "force-cache",
      next: { revalidate: 3600 },
    });
    const data = await res.json();

    let filteredProducts = data.products;

    if (category) {
      filteredProducts = filteredProducts.filter(
        (p) => p.category.toLowerCase() === category.toLowerCase(),
      );
    }

    if (brand) {
      filteredProducts = filteredProducts.filter(
        (p) => p.brand && p.brand.toLowerCase() === brand.toLowerCase(),
      );
    }

    return filteredProducts;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

async function getCategories() {
  try {
    const res = await fetch("https://dummyjson.com/products/categories", {
      cache: "force-cache",
      next: { revalidate: 3600 },
    });
    return await res.json();
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
}

async function getBrands() {
  try {
    const res = await fetch("https://dummyjson.com/products", {
      cache: "force-cache",
      next: { revalidate: 3600 },
    });
    const data = await res.json();
    const brands = [
      ...new Set(data.products.map((p) => p.brand).filter(Boolean)),
    ];
    return brands.sort();
  } catch (error) {
    console.error("Error fetching brands:", error);
    return [];
  }
}

export const metadata = {
  title: "Products | Product Management System",
  description: "Browse all products and manage your inventory",
};

export default async function ProductsPage({ searchParams }) {
  const params = await searchParams;
  const category = params?.category || null;
  const brand = params?.brand || null;

  const [products, categories, brands] = await Promise.all([
    getProducts(category, brand),
    getCategories(),
    getBrands(),
  ]);

  return (
    <div className="container py-5">
      <div className="mb-5">
        <h1 className="display-5 fw-bold mb-2">📦 Products</h1>
        <p className="text-muted">
          Showing {products.length} product{products.length !== 1 ? "s" : ""}
          {category && ` in ${category}`}
          {brand && ` by ${brand}`}
        </p>
      </div>

      <FilterBar categories={categories} brands={brands} />

      {products.length > 0 ? (
        <div className="row g-4">
          {products.map((product) => (
            <div key={product.id} className="col-sm-6 col-lg-4 col-xl-3">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      ) : (
        <div className="alert alert-info text-center py-5">
          <h5>No products found</h5>
          <p className="mb-0">Try adjusting your filters</p>
        </div>
      )}
    </div>
  );
}
