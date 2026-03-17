import React, { use, useContext, useEffect, useState } from "react";
import { CartItem, Product } from "../../utils/product";
import { CartContext } from "@/context/cartcontext";
import { useRouter } from "next/router";
import ProductListSkeleton from "./skeleton/productlistskeleton";

const Filter = () => {
  const [checked, setChecked] = useState<boolean>(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [filter, setFilter] = useState<string>("All");
  const context = useContext(CartContext);
  const { cart, addToCart } = context!;
  const router = useRouter();
  const categories = [
    "All",
    "men's clothing",
    "women's clothing",
    "Electronics",
    "Jewelery",
  ];
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();
        // console.log(data, "data");
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);
  const handleFilter = (category: string) => {
    setChecked((prev) => !prev);
    setFilter(category);
  };
  const filteredProducts = (category: string) => {
    if (category === "All") {
      return products;
    } else
      return products.filter(
        (product) => product.category.toLowerCase() === category.toLowerCase(),
      );
  };

  useEffect(() => {
    console.log(cart, "cart item");
  }, [cart]);
  return (
    <div className="md:w-8xl mx-auto w-[95%] flex flex-col items-center justify-center  py-12  md:py-20 gap-6">
      <p className="md:text-3xl text-lg font-semibold">Latest Products</p>
      <div className="flex items-center justify-center md:w-full w-[95%] md:overflow-x-hidden overflow-x-scroll  gap-6">
        {categories.map((category, index) => (
          <div key={index}
            onClick={() => {
              handleFilter(category);
            }}
            className="flex items-center gap-2 cursor-pointer"
          >
            <div className="md:h-4 md:w-4  h-2 w-2 border-2 border-pink-500 rounded-full flex items-center justify-center">
              <div className="md:h-2 md:w-2 h-1 w-1 bg-pink-500 rounded-full"></div>
            </div>
            <p
              onClick={() => {
                handleFilter(category);
              }}
              className=" md:text-lg text-xs w-full font-semibold"
            >
              {category}
            </p>
          </div>
        ))}
      </div>
      {loading ? (
        <ProductListSkeleton />
      ) : (
        <div className="w-full grid grid-cols-1  sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.length < 0 ? (
            <h1 className="text-lg font-semibold text-center">
              No Products To Display
            </h1>
          ) : (
            filteredProducts(filter).map((product) => (
              <div
                key={product.id}
                className="border p-4 rounded-lg text-center items-center justify-center flex flex-col"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-40 w-full object-contain mb-4"
                />
                <h2 className="text-lg font-semibold mb-2">{product.title}</h2>
                <p className="text-gray-600 mb-2">${product.price}</p>
                <p className="text-sm text-gray-500">{product.category}</p>
                <button
                  onClick={() => router.push(`/product/${product.id}`)}
                  className="mt-2 bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 transition-colors"
                >
                  View Product
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default Filter;
