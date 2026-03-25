import React, { useState, useEffect } from "react";
import { PRODUCTS_URL } from "../utils/app.constants";

const TopProducts = () => {
  // Correct useState syntax
  const [products, setProducts] = useState([]);

  // Fetch products from API
  const fetchProducts = async () => {
    try {
      const response = await fetch(PRODUCTS_URL);
      const { products } = await response.json(); // get products from API response
      setProducts(products); // update state
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  // Fetch products once when component mounts
  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="flex flex-col w-[80%] m-auto mt-28">
      <h2 className="text-4xl font-bold">Top Products</h2>

      {/* Display product images and names */}
      <div className="no-scrollbar flex gap-8 overflow-x-scroll mt-8">
        {products.length === 0 ? (
          <div>Loading...</div>
        ) : (
          products.map((prod) => (
            <div key={prod.id}
            className="max-w-70 min-w-70 h-80 flex flex-col items-center justify-center whitespace-nowrap bg-wild-sand p-4 rounded-lg">
              <img
                src={prod.thumbnail}
                alt={prod.title}
                className="w-full h-full object-fit"
              />
              <span>{prod.title}</span>
              <span className="font-medium">${prod.price}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TopProducts;