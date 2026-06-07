import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ShoppingBag, ArrowUp, Heart } from "lucide-react";

const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleScrollTo = (e, id) => {
    e.preventDefault();
    if (location.pathname === "/") {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate(`/${id === "store-products" ? "store-products" : "categories"}`);
    }
  };

  return (
    <footer
      id="main-app-footer"
      className="bg-gray-50 dark:bg-gray-950 text-gray-600 dark:text-gray-400 border-t border-gray-200 dark:border-gray-900 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          {/* Column 1: Brand & Desc */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-2 text-emerald-600 dark:text-emerald-400">
              <ShoppingBag className="w-6 h-6" />
              <span className="text-lg font-black tracking-tight text-gray-950 dark:text-white">Shop Sphere</span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm leading-relaxed">
              Experience the future of client-side commerce. Browse products dynamically fetched from FakeStoreAPI with real-time searching, sorting, categorizations, and persisted local storage states.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-4">Storefront</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" onClick={(e) => { e.preventDefault(); scrollToTop(); }} className="hover:text-emerald-600 dark:hover:text-emerald-400 transition">
                  Go to Top
                </a>
              </li>
              <li>
                <a
                  href="#categories"
                  onClick={(e) => handleScrollTo(e, "categories")}
                  className="hover:text-emerald-600 dark:hover:text-emerald-400 transition"
                >
                  Browse Categories
                </a>
              </li>
              <li>
                <a
                  href="#store-products"
                  onClick={(e) => handleScrollTo(e, "store-products")}
                  className="hover:text-emerald-600 dark:hover:text-emerald-400 transition"
                >
                  Hot Deals
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Tech Stack Info */}
          <div>
            <h4 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-4">Tech Stack</h4>
            <ul className="space-y-2 text-sm pointer-events-none">
              <li>React 19 + ES6 JavaScript</li>
              <li>Vite & Tailwind CSS</li>
              <li>React Router DOM</li>
              <li>Lucide Icons</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 dark:border-gray-900 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            &copy; {new Date().getFullYear()} Shop Sphere. All rights reserved. Created with{" "}
            <Heart className="w-3 h-3 inline text-red-500 animate-pulse fill-red-500 mx-0.5" />.
          </p>

          <div className="flex items-center space-x-4">
            <button
              id="footer-back-to-top-btn"
              onClick={scrollToTop}
              className="p-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-emerald-500 dark:text-gray-300 transition-all flex items-center space-x-1 text-xs font-semibold shadow-sm"
              title="Back to top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
