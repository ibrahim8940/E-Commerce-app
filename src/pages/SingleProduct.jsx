import { useParams, useNavigate } from "react-router-dom";
import { useContext, useEffect } from "react";
import { DataContext } from "../context/DataContext";
import { ShoppingCart, ArrowLeft } from "lucide-react";
import { useCart } from "../context/useCart";

const SingleProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, loading, error, fetchAllProducts } = useContext(DataContext);
  const { addToCart } = useCart();

  // Fetch products if empty
  useEffect(() => {
    if (!data.length) {
      fetchAllProducts();
    }
  }, [data.length, fetchAllProducts]);

  // ✅ DERIVED STATE (NO useEffect, NO setState)
  const product = data.find((item) => item.id === Number(id));

  if (loading) {
    return (
      <p className="text-center py-20 text-gray-500">Loading product...</p>
    );
  }

  if (error) {
    return <p className="text-center py-20 text-red-500">{error}</p>;
  }

  if (!product) {
    return <p className="text-center py-20 text-gray-500">Product not found</p>;
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 mb-6 text-gray-600 hover:text-red-500 transition"
      >
        <ArrowLeft size={18} />
        Back
      </button>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Image */}
        <div className="flex justify-center">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full max-w-md rounded-xl shadow-xl"
          />
        </div>

        {/* Info */}
        <div className="space-y-6">
          <h1 className="text-3xl font-bold">{product.title}</h1>

          <p className="text-gray-600">{product.description}</p>

          <div className="text-3xl font-bold text-red-500">
            ${product.price}
          </div>

          <button
            onClick={() => addToCart(product)}
            className="
              flex items-center gap-2
              bg-red-500 hover:bg-red-600
              text-white px-6 py-3
              rounded-md font-semibold
              transition
            "
          >
            <ShoppingCart />
            Add to Cart
          </button>

          <div className="border-t pt-4 text-sm text-gray-500 space-y-1">
            <p>Category: {product.category}</p>
            <p>Brand: {product.brand}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleProduct;
