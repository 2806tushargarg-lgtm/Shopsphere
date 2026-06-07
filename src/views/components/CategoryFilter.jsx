import React from "react";
import { useShop } from "../../context/ShopContext.jsx";

const CategoryFilter = () => {
  const { categories, selectedCategory, setSelectedCategory } = useShop();

  const formatCategoryName = (name) => {
    return name
      .replace(/'s/g, "'s")
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  return (
    <div id="category-filter-container" className="py-4">
      <div className="flex items-center justify-between mb-3">
        <h3 id="category-filter-heading" className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
          Filter by Category
        </h3>
        {selectedCategory && (
          <button
            id="category-reset-btn"
            onClick={() => setSelectedCategory("")}
            className="text-xs font-medium text-emerald-600 dark:text-emerald-400 hover:underline hover:text-emerald-700 focus:outline-none"
          >
            Clear Filters
          </button>
        )}
      </div>

      <div id="categories-scrollable" className="flex flex-wrap gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          id={`category-btn-all`}
          onClick={() => setSelectedCategory("")}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap focus:outline-none ${
            selectedCategory === ""
              ? "bg-emerald-600 text-white shadow-sm"
              : "bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
          }`}
        >
          All Categories
        </button>

        {categories.map((category) => (
          <button
            id={`category-btn-${category.replace(/\s+/g, "-")}`}
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap focus:outline-none ${
              selectedCategory === category
                ? "bg-emerald-600 text-white shadow-sm"
                : "bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
            }`}
          >
            {formatCategoryName(category)}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;
