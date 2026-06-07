import React from "react";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import { ShopProvider } from "./context/ShopContext.jsx";

// Components
import Navbar from "./views/components/Navbar.jsx";
import Footer from "./views/components/Footer.jsx";

// Pages
import Home from "./views/pages/Home.jsx";
import ProductDetails from "./views/pages/ProductDetails.jsx";
import Cart from "./views/pages/Cart.jsx";
import Checkout from "./views/pages/Checkout.jsx";
import OrderSuccess from "./views/pages/OrderSuccess.jsx";
import NotFound from "./views/pages/NotFound.jsx";

export default function App() {
  return (
    <ShopProvider>
      <Router>
        <div id="shop-sphere-viewport-root" className="min-h-screen bg-neutral-50 dark:bg-zinc-900 text-gray-900 dark:text-gray-100 transition-colors duration-300 flex flex-col">
          {/* Global Header */}
          <Navbar />

          {/* Main Visual Frame */}
          <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/store-products" element={<Home />} />
              <Route path="/categories" element={<Home />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/order-success" element={<OrderSuccess />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>

          {/* Global Footer */}
          <Footer />
        </div>
      </Router>
    </ShopProvider>
  );
}
