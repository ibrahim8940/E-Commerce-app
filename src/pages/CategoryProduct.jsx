import React, { useContext, useEffect, useMemo } from "react";
import { DataContext } from "../context/DataContext";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import ProductListView from "../components/ProductListView";

const CategoryProduct = () => {
  const { data, loading, fetchAllProducts } = useContext(DataContext);
  const { category } = useParams();
  const navigate = useNavigate();

  // Fetch products once
  useEffect(() => {
    if (!data.length) fetchAllProducts();
    window.scrollTo(0, 0);
  }, [data.length, fetchAllProducts]);

  // Memoized filtering (React 19 best practice)
  const filteredProducts = useMemo(() => {
    return data.filter((product) => product.category === category);
  }, [data, category]);

  if (loading) {
    return <p className="text-center py-20 text-gray-500">Loading...</p>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Go Back */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 mb-6 text-gray-600 hover:text-red-500 transition"
      >
        <ArrowLeft size={18} />
        Go Back
      </button>

      <h1 className="text-3xl font-bold mb-8 capitalize">
        Category: {category}
      </h1>

      <ProductListView
        products={filteredProducts}
        emptyText="No products found in this category."
      />
    </div>
  );
};

export default CategoryProduct;
