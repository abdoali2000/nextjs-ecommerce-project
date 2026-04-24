"use client";
import React, { useEffect, useState } from 'react'

const ProductsComponents = () => {

    const [products, setProducts ] = useState([]);

    async function fetchProducts() {
        const res = await fetch("https://dummyjson.com/products")
        const data = await res.json()
        setProducts(data.products)
        console.log(data);
    }

    useEffect(() => {
        fetchProducts()
    }, [])
  return (
    <div>
        <h1>Products</h1>
    </div>
  )
}

export default ProductsComponents
