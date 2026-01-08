import { ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/useCart";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  return (
    <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-xl transition flex flex-col">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="w-full h-25 object-cover rounded-md mb-4"
        loading="lazy"
        onClick={() => navigate(`/products/${product.id}`)}
      />

      <h2 className="text-lg font-semibold mb-2">{product.title}</h2>

      <p className="text-gray-500 text-sm line-clamp-3 mb-4">
        {product.description}
      </p>

      <div className="flex justify-between items-center mt-auto">
        <span className="text-red-500 font-bold">${product.price}</span>
      </div>
      <button
        className="
            bg-red-500 hover:bg-red-600
            text-white px-3 py-2
            rounded-md font-semibold
            transition flex gap-1.5
            w-full
          "
        onClick={() => addToCart(product)}
      >
        <ShoppingCart className="w-5 h-5" />
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
