import { useRouter } from "next/router";
import React, { use, useContext, useEffect, useState } from "react";
import { Product } from "../../../utils/product";
import { CartContext } from "@/context/cartcontext";
import Link from "next/link";
import SingleProductSkeleton from "@/components/skeleton/singleproductskelton";

const Products = () => {
  const router = useRouter();
  const { id } = router.query;
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const context = useContext(CartContext);
  const { addToCart } = context!;

  useEffect(() => {
    if (id) {
      const fetchProducts = async () => {
        // setLoading(true);
        try {
          const res = await fetch(`https://fakestoreapi.com/products/${id}`);
          const data = await res.json();
          setProduct(data);
        } catch (error) {
          console.error("Error fetching products:", error);
        } finally {
          setLoading(false);
        }
      };
      fetchProducts();
    }
    console.log(id, product, "id");
  }, [id, product]);
  useEffect(() => {
    setTimeout(() => {
      (setLoading(false), 1500);
    });
  }, []);

  return (
    <div>
      <div className="  py-20 px-16 flex items-center justify-between px-4">
        <h1 className="text-2xl font-bold">Products Page</h1>
        <div className="flex items-center space-x-4">
          <Link href="/">Home</Link>
          <Link href="/product">Product Lists</Link>
          <Link href={`/product/${id}`}>Product Details</Link>
        </div>
      </div>
      {loading ? (
        <SingleProductSkeleton />
      ) : (
        <div className="w-full px-16 h-64  flex  items-center justify-center">
          <img
            src={`${product?.image}`}
            alt="product"
            className="h-60 w-60 object-contain"
          />
          <div className="ml-4 w-[60%] space-y-2">
            <h2 className="text-xl font-semibold">{product?.title}</h2>
            <p className="text-gray-600">${product?.price?.toFixed(2)}</p>
            <p className="text-sm text-gray-500">
              Category: {product?.description}
            </p>
            <button
              onClick={() => {
                addToCart(product!);
              }}
              className="mt-2 bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 transition-colors"
            >
              Add to Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;
