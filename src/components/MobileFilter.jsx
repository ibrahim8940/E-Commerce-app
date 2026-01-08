import { Funnel, X } from "lucide-react";
import React from "react";

const MobileFilter = ({
  openFilter,
  setOpenFilter,
  search,
  setSearch,
  category,
  setCategory,
  brand,
  setBrand,
  priceRange,
  setPriceRange,
  resetFilters,
  categories = [],
  brands = [],
}) => {
  return (
    <>
      {/* Mobile Filter Button */}
      <div className="md:hidden flex justify-between items-center bg-gray-100 px-4 py-2 rounded-md mb-4">
        <h1 className="font-semibold text-lg">Filter</h1>
        <Funnel
          className="cursor-pointer"
          onClick={() => setOpenFilter(true)}
        />
      </div>

      {/* Mobile Filter Drawer */}
      {openFilter && (
        <div className="fixed inset-0 z-50 bg-white flex flex-col md:hidden">
          {/* Header */}
          <div className="flex justify-between items-center p-4 border-b">
            <h2 className="font-bold text-xl">Filters</h2>
            <X
              className="cursor-pointer"
              onClick={() => setOpenFilter(false)}
            />
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto p-4 pb-24 space-y-6">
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
                <label key={item} className="flex gap-2 mb-1">
                  <input
                    type="radio"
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
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>

            {/* Price */}
            <div>
              <h3 className="font-semibold mb-2">Price Range</h3>
              <input
                type="range"
                min={0}
                max={5000}
                value={priceRange[1]}
                onChange={(e) => setPriceRange([0, Number(e.target.value)])}
                className="w-full"
              />
              <p className="text-sm text-gray-600">Up to ${priceRange[1]}</p>
            </div>
          </div>

          {/* Bottom Actions */}
          <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-4 flex gap-3">
            <button
              onClick={resetFilters}
              className="w-1/2 border rounded-md py-2"
            >
              Reset
            </button>
            <button
              onClick={() => setOpenFilter(false)}
              className="w-1/2 bg-red-500 text-white rounded-md py-2"
            >
              Apply
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default MobileFilter;
