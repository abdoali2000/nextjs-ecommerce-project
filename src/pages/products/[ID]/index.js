import React from "react";
import ProductsComponent from "@/components/ProductsComponent";

const ProductsPage = (props) => {
  return (
    <div>
      <h1>Products Page</h1>
      <ProductsComponent {...props} />
    </div>
  );
};

export default ProductsPage;

export async function getStaticProps() {
  const res = await fetch("https://dummyjson.com/products");
  const data = await res.json();

  return {
    props: {
      products: data,
    },
  };
}
