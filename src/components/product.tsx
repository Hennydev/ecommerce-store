import React from "react";

const Products = () => {
  return (
    <div>
      <div className="w-full h-64 bg-gray-200 flex items-center justify-between px-4">
        <h1 className="text-2xl font-bold">Products Page</h1>
        <div className="flex items-center space-x-4">
          <p>Home</p>
          <p>Product Lists</p>
          <p>Product Details</p>
        </div>
      </div>
      <div className="w-full h-64 bg-gray-300 flex items-center justify-center">
        <img
          src="/asset/product.png"
          alt="product"
          className="h-40 w-40 object-contain"
        />
        <div>
          <h2 className="text-xl font-semibold">Product Title</h2>
          <p className="text-gray-600">$99.99</p>
          <p className="text-sm text-gray-500">Category: Electronics</p>
          <button className="mt-2 bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 transition-colors">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default Products;
