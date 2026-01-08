import { useContext, useEffect, useState } from "react";
import { DataContext } from "../context/DataContext";
import ProductCard from "../components/ProductCard";
import FilterSection from "../components/FilterSection";
import Pagination from "../components/Pagination";
import MobileFilter from "../components/MobileFilter";

const ITEMS_PER_PAGE = 8;

const ProductPage = () => {
  const { data, loading, error, fetchAllProducts } = useContext(DataContext);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [brand, setBrand] = useState("All");
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [page, setPage] = useState(1);
  const [openFilter, setOpenFilter] = useState(false);

  useEffect(() => {
    fetchAllProducts();

  }, [fetchAllProducts]);

  useEffect(() => {
    setPage(1);
    window.scrollTo(0, 0);
  }, [search, category, brand, priceRange]);

  const resetFilters = () => {
    setSearch("");
    setCategory("All");
    setBrand("All");
    setPriceRange([0, 5000]);
  };

  if (loading) return <p className="text-center py-20">Loading...</p>;
  if (error) return <p className="text-center py-20 text-red-500">{error}</p>;

  const filteredProducts = data
    .filter((p) => p.title.toLowerCase().includes(search.toLowerCase()))
    .filter((p) => (category === "All" ? true : p.category === category))
    .filter((p) => (brand === "All" ? true : p.brand === brand))
    .filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const startIndex = (page - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = filteredProducts.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );
  const categories = ["All", ...new Set(data.map((p) => p.category))];
  const brands = ["All", ...new Set(data.map((p) => p.brand))];

  return (
    <div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-10">
        <MobileFilter
          openFilter={openFilter}
          setOpenFilter={setOpenFilter}
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
          brand={brand}
          setBrand={setBrand}
          priceRange={priceRange}
          setPriceRange={setPriceRange}
          resetFilters={resetFilters}
          categories={categories}
          brands={brands}
        />
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters */}
          <div className="hidden lg:block w-64 shrink-0">
            <FilterSection
              search={search}
              setSearch={setSearch}
              category={category}
              setCategory={setCategory}
              brand={brand}
              setBrand={setBrand}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              resetFilters={resetFilters}
            />
          </div>

          {/* Products */}
          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {paginatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-10 flex justify-center">
                <Pagination
                  page={page}
                  setPage={setPage}
                  totalPages={totalPages}
                  maxVisible={5} // show fewer pages on mobile
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
