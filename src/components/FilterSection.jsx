import { useData } from "../context/useData";

const FilterSection = ({
  search,
  setSearch,
  category,
  setCategory,
  brand,
  setBrand,
  priceRange,
  setPriceRange,
  resetFilters,
}) => {
  const { categoryOnlyData, brandOnlyData } = useData();

  // ✅ add All manually
  const categories = ["All", ...categoryOnlyData];
  const brands = ["All", ...brandOnlyData];

  return (
    <div className="bg-gray-100 p-4 rounded-md space-y-6">
      {/* Search */}
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-2 border rounded"
      />

      {/* Category */}
      <div>
        <h3 className="font-semibold mb-2">Category</h3>

        {categories.map((item) => (
          <label key={item} className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="category"
              checked={category === item}
              onChange={() => setCategory(item)}
            />
            <span className="capitalize">{item}</span>
          </label>
        ))}
      </div>

      {/* Brand */}
      <div>
        <h3 className="font-semibold mb-2">Brand</h3>

        <select
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          className="w-full p-2 border rounded"
        >
          {brands.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      {/* Price */}
      <div>
        <h3 className="font-semibold mb-2">Price</h3>
        <p>
          ${priceRange[0]} - ${priceRange[1]}
        </p>

        <input
          type="range"
          min="0"
          max="5000"
          value={priceRange[1]}
          onChange={(e) => setPriceRange([0, Number(e.target.value)])}
          className="w-full"
        />
      </div>
      <button
        onClick={resetFilters}
        className="
            bg-red-500 hover:bg-red-600
            text-white px-3 py-2
            rounded-md font-semibold
            transition
            w-full
                "
      >
        Reset Filters
      </button>
    </div>
  );
};

export default FilterSection;
