import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ShoppingBag, ShoppingCart, Menu, X } from "lucide-react";
import { useShop } from "../../context/ShopContext.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import SearchBar from "./SearchBar.jsx";

const Navbar = () => {
  const { cartCount, theme } = useShop();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Check if current page is Home or path-related
  const isHomePage = location.pathname === "/";

  const handleLogoClick = () => {
    navigate("/");
    setMobileMenuOpen(false);
  };

  return (
    <nav
      id="main-app-navbar"
      className="sticky top-0 z-50 bg-white/90 dark:bg-gray-900/95 backdrop-blur-md border-b border-gray-200/80 dark:border-gray-800 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20 gap-4">
          
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center">
            <button
              id="navbar-logo-btn"
              onClick={handleLogoClick}
              className="flex items-center space-x-2 text-emerald-600 dark:text-emerald-400 focus:outline-none"
            >
              <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <span className="text-xl md:text-2xl font-black tracking-tight bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
                Shop Sphere
              </span>
            </button>
          </div>

          {/* Center Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-4">
            {isHomePage ? (
              <SearchBar />
            ) : (
              <div
                onClick={() => navigate("/")}
                className="w-full text-left text-gray-400 bg-gray-50 hover:bg-gray-100 dark:bg-gray-850 dark:hover:bg-gray-800 border border-gray-100 dark:border-gray-700/60 rounded-full px-4 py-2 cursor-pointer text-sm"
              >
                Search storefront...
              </div>
            )}
          </div>

          {/* Desktop Right Navigation Menu */}
          <div className="hidden md:flex items-center space-x-5">
            <Link
              to="/"
              id="nav-link-home-desktop"
              className={`text-sm font-semibold transition-colors duration-200 ${
                isHomePage
                  ? "text-emerald-600 dark:text-emerald-400"
                  : "text-gray-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400"
              }`}
            >
              Storefront
            </Link>

            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Shopping Cart Button */}
            <Link
              to="/cart"
              id="nav-link-cart-desktop"
              className="relative p-2.5 text-gray-700 dark:text-gray-200 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
              title="Shopping Cart"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span
                  id="navbar-cart-badge-desktop"
                  className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 dark:bg-emerald-500 text-[11px] font-extrabold text-white ring-2 ring-white dark:ring-gray-900 animate-pulse"
                >
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Interactive Elements (Cart, Hamburger) */}
          <div className="flex md:hidden items-center space-x-3">
            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Cart Icon */}
            <Link
              to="/cart"
              id="nav-link-cart-mobile"
              className="relative p-2 text-gray-700 dark:text-gray-200"
              onClick={() => setMobileMenuOpen(false)}
            >
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span
                  id="navbar-cart-badge-mobile"
                  className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-600 text-[10px] font-bold text-white ring-2 ring-white dark:ring-gray-950"
                >
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Hamburger Button */}
            <button
              id="navbar-hamburger-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div id="mobile-menu-drawer" className="md:hidden border-t border-gray-100 dark:border-gray-850 bg-white dark:bg-gray-900 px-4 py-5 space-y-4 shadow-xl">
          {/* Mobile Search */}
          <div className="w-full">
            {isHomePage ? (
              <SearchBar />
            ) : (
              <div
                onClick={() => {
                  navigate("/");
                  setMobileMenuOpen(false);
                }}
                className="w-full text-center text-gray-400 bg-gray-50 dark:bg-gray-850 dark:hover:bg-gray-800 border border-gray-150 dark:border-gray-850 rounded-full py-2.5 cursor-pointer text-sm font-medium"
              >
                Search storefront...
              </div>
            )}
          </div>

          {/* Navigation Links */}
          <div className="flex flex-col space-y-2">
            <Link
              to="/"
              id="nav-link-home-mobile"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-4 py-2.5 rounded-xl text-base font-semibold ${
                isHomePage
                  ? "bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400"
                  : "text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-850"
              }`}
            >
              Storefront
            </Link>
            <Link
              to="/cart"
              id="nav-link-cart-mobile-btn"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-base font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-850"
            >
              Cart ({cartCount} items)
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
