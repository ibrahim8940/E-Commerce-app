import { ShoppingCart } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/useCart";

const ProductListView = ({ products, emptyText }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  if (!products.length) {
    return (
      <p className="text-center text-gray-500 py-20">
        {emptyText || "No products found"}
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <div
          key={product.id}
          className="
            bg-white rounded-xl shadow-md
            hover:shadow-xl transition
            cursor-pointer overflow-hidden
          "
        >
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full h-48 sm:h-56 md:h-50 object-cover"
            onClick={() => navigate(`/products/${product.id}`)}
          />

          <div className="p-4 space-y-1">
            <h2 className="font-semibold text-lg line-clamp-1">
              {product.title}
            </h2>
            <p className="text-red-500 font-semibold text-lg">
              <span className="text-4xl">${product.price}</span>
              {product.discount}% off
            </p>
            <p>
              Free Delivery Fri, 18 Apr Or <br /> fastest delivery Tomorrow, 17
              Apr
            </p>
            <button
              onClick={() => addToCart(product)}
              className="flex gap-2 bg-red-500 text-white px-3 py-1 rounded-md"
            >
              <ShoppingCart className="w-5 h-5" /> Add to Cart
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductListView;
