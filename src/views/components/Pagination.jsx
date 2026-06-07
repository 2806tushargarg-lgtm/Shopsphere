import React from "react";
import { useShop } from "../../context/ShopContext.jsx";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Pagination = () => {
  const { filteredProducts, currentPage, productsPerPage, setCurrentPage } = useShop();

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  if (totalPages <= 1) return null;

  const handlePrev = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
      window.scrollTo({ top: 300, behavior: "smooth" });
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
      window.scrollTo({ top: 300, behavior: "smooth" });
    }
  };

  const handlePageClick = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 300, behavior: "smooth" });
  };

  const renderPageNumbers = () => {
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
      pages.push(
        <button
          key={i}
          id={`page-btn-${i}`}
          onClick={() => handlePageClick(i)}
          className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all focus:outline-none ${
            currentPage === i
              ? "bg-emerald-600 text-white shadow-sm"
              : "bg-white hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700"
          }`}
        >
          {i}
        </button>
      );
    }
    return pages;
  };

  return (
    <div id="pagination-controls" className="flex items-center justify-center space-x-2 pt-8 mt-4 border-t border-gray-100 dark:border-gray-800">
      <button
        id="prev-page-btn"
        onClick={handlePrev}
        disabled={currentPage === 1}
        className="w-10 h-10 rounded-full border border-gray-200 dark:border-gray-700 bg-white hover:bg-gray-150 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 flex items-center justify-center transition disabled:opacity-40 disabled:cursor-not-allowed focus:outline-none"
        title="Previous Page"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <div className="flex items-center space-x-1.5">{renderPageNumbers()}</div>

      <button
        id="next-page-btn"
        onClick={handleNext}
        disabled={currentPage === totalPages}
        className="w-10 h-10 rounded-full border border-gray-200 dark:border-gray-700 bg-white hover:bg-gray-150 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 flex items-center justify-center transition disabled:opacity-40 disabled:cursor-not-allowed focus:outline-none"
        title="Next Page"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
};

export default Pagination;
