import React from "react";
import { useShop } from "../../context/ShopContext.jsx";
import { Search, X } from "lucide-react";

const SearchBar = () => {
  const { searchQuery, setSearchQuery } = useShop();

  return (
    <div id="search-bar-container" className="relative w-full max-w-lg">
      <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-400 dark:text-gray-500">
        <Search className="w-5 h-5" />
      </div>
      <input
        id="search-input"
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search product titles, categories..."
        className="w-full pl-10 pr-10 py-2.5 rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:focus:ring-emerald-400 focus:border-transparent transition-all shadow-sm"
      />
      {searchQuery && (
        <button
          id="search-clear-btn"
          onClick={() => setSearchQuery("")}
          className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
          title="Clear search"
        >
          <X className="w-5 h-5" />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
