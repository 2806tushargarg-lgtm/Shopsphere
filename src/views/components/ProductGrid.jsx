import React from "react";
import { useShop } from "../../context/ShopContext.jsx";
import ProductCard from "./ProductCard.jsx";
import Pagination from "./Pagination.jsx";
import { FilterX, SlidersHorizontal } from "lucide-react";

const ProductGrid = () => {
  const {
    filteredProducts,
    currentPage,
    productsPerPage,
    sortBy,
    setSortBy,
    setSearchQuery,
    setSelectedCategory,
  } = useShop();

  // Pagination bounds
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("");
    setSortBy("none");
  };

  return (
    <div id="product-grid-container" className="flex flex-col space-y-6">
      {/* Grid Utility Banner: Total items & Sort selectors */}
      <div id="grid-utility-banner" className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-gray-150 dark:border-gray-800">
        <p id="total-count-lbl" className="text-sm font-medium text-gray-500 dark:text-gray-400">
          Showing <span className="text-gray-900 dark:text-white font-semibold">{currentProducts.length > 0 ? indexOfFirstProduct + 1 : 0}</span> to{" "}
          <span className="text-gray-900 dark:text-white font-semibold">
            {Math.min(indexOfLastProduct, filteredProducts.length)}
          </span>{" "}
          of <span className="text-gray-900 dark:text-white font-semibold">{filteredProducts.length}</span> products
        </p>

        {/* Sorting Dropdown */}
        <div id="sorting-dropdown-container" className="flex items-center space-x-2 w-full sm:w-auto">
          <label htmlFor="grid-sorting-select" className="text-sm text-gray-500 dark:text-gray-400 flex items-center space-x-1 whitespace-nowrap">
            <SlidersHorizontal className="w-4 h-4 shrink-0" />
            <span>Sort by:</span>
          </label>
          <select
            id="grid-sorting-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full sm:w-auto bg-white dark:bg-gray-800 text-sm font-medium text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:focus:ring-emerald-400 cursor-pointer shadow-sm"
          >
            <option value="none">Default Sorting</option>
            <option value="low-to-high">Price: Low to High</option>
            <option value="high-to-low">Price: High to Low</option>
            <option value="a-z">Alphabetical: A to Z</option>
          </select>
        </div>
      </div>

      {/* Grid Content */}
      {filteredProducts.length === 0 ? (
        <div id="empty-products-state" className="flex flex-col items-center justify-center text-center py-20 px-4 bg-gray-50 dark:bg-gray-850 rounded-2xl border border-dashed border-gray-200 dark:border-gray-800 max-w-xl mx-auto w-full shadow-sm">
          <div className="p-4 bg-red-50 dark:bg-red-950/20 text-red-500 dark:text-red-400 rounded-full mb-4">
            <FilterX className="w-10 h-10" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">No products found</h2>
          <p className="text-gray-500 dark:text-gray-450 text-sm mt-2 max-w-sm">
            We couldn't find any products matching your current combination of keyword, category filter, and sorting.
          </p>
          <button
            id="empty-reset-btn"
            onClick={handleResetFilters}
            className="mt-6 px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition shadow-md focus:outline-none"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <>
          <div id="products-cards-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {currentProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Pagination Controls */}
          <Pagination />
        </>
      )}
    </div>
  );
};

export default ProductGrid;
