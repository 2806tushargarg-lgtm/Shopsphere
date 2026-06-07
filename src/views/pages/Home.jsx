import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useShop } from "../../context/ShopContext.jsx";
import CategoryFilter from "../components/CategoryFilter.jsx";
import ProductGrid from "../components/ProductGrid.jsx";
import LoadingSkeleton from "../components/LoadingSkeleton.jsx";
import { AlertCircle, ShoppingBag } from "lucide-react";

const Home = () => {
  const { loading, error } = useShop();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (location.pathname === "/store-products") {
        const element = document.getElementById("store-products");
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      } else if (location.pathname === "/categories") {
        const element = document.getElementById("categories");
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }
    };

    handleScroll();
    const timer = setTimeout(handleScroll, 200);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <div id="home-page-container" className="space-y-10">
      
      {/* Main Catalog View */}
      <section id="store-products" className="scroll-mt-24 space-y-8">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white flex items-center space-x-2">
            <ShoppingBag className="w-6 h-6 text-emerald-500" />
            <span>Featured Collection</span>
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-440 mt-1">
            Dynamic client-side sorting and instant search with reactive filtering logic
          </p>
        </div>

        {/* Categories horizontal chips */}
        <div id="categories">
          <CategoryFilter />
        </div>

        {/* Loading and Error blocks */}
        {loading ? (
          <LoadingSkeleton variant="grid" count={8} />
        ) : error ? (
          <div id="error-alert-banner" className="bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-400 p-6 rounded-2xl border border-red-200/50 dark:border-red-900/40 flex items-start space-x-3 max-w-2xl mx-auto shadow-sm">
            <AlertCircle className="w-6 h-6 shrink-0" />
            <div className="space-y-1">
              <h4 className="font-bold">Error loading catalog</h4>
              <p className="text-sm">{error}</p>
            </div>
          </div>
        ) : (
          <ProductGrid />
        )}
      </section>

    </div>
  );
};

export default Home;
