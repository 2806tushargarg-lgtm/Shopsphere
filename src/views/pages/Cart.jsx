import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useShop } from "../../context/ShopContext.jsx";
import CartItem from "../components/CartItem.jsx";
import { ShoppingBag, ArrowLeft, Trash2, ArrowRight, ShieldCheck, Ticket } from "lucide-react";

const Cart = () => {
  const { cart, cartTotal, clearCart } = useShop();
  const navigate = useNavigate();

  return (
    <div id="cart-page-container" className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 id="cart-title" className="text-3xl font-black text-gray-900 dark:text-white">
          Your Shopping Cart
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-440 mt-1">
          Review your items, manage quantities, and proceed to secure checkout.
        </p>
      </div>

      {cart.length === 0 ? (
        /* Empty State */
        <div id="empty-cart-view" className="flex flex-col items-center justify-center text-center py-20 px-4 bg-white dark:bg-gray-800 rounded-3xl border border-gray-150 dark:border-gray-700/60 max-w-lg mx-auto w-full shadow-lg">
          <div className="p-5 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 rounded-full mb-5">
            <ShoppingBag className="w-12 h-12" />
          </div>
          <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white">Your cart is empty</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-2 max-w-sm">
            Looks like you haven't added any products to your cart yet. Head back to the storefront to explore our catalog.
          </p>
          <Link
            to="/"
            id="cart-empty-shop-btn"
            className="mt-8 px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition shadow-md"
          >
            Explore products catalog
          </Link>
        </div>
      ) : (
        /* Cart Active Layout: Items Column & Summary Column split */
        <div id="cart-filled-layout" className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Left: Cart Items List */}
          <div id="cart-items-wrapper" className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-gray-150 dark:border-gray-800">
              <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">
                Product Details
              </span>
              <button
                id="cart-clear-all-btn"
                onClick={clearCart}
                className="flex items-center space-x-1 text-xs font-semibold text-red-500 hover:text-red-700 focus:outline-none"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear All Items</span>
              </button>
            </div>

            <div id="cart-items-list" className="space-y-3">
              {cart.map((item) => (
                <CartItem key={item.product.id} item={item} />
              ))}
            </div>

            {/* Back to Shopping Anchor */}
            <div className="pt-4">
              <Link
                to="/"
                className="inline-flex items-center space-x-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Continue Shopping</span>
              </Link>
            </div>
          </div>

          {/* Right: Order Summary calculations card */}
          <div id="cart-pricing-card" className="bg-white dark:bg-gray-800 rounded-3xl border border-gray-150 dark:border-gray-700/60 p-6 md:p-8 shadow-md space-y-6">
            <h3 id="summary-card-heading" className="text-lg font-extrabold text-gray-900 dark:text-white border-b border-gray-100 dark:border-gray-700 pb-4">
              Order Summary
            </h3>

            {/* Details math */}
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Subtotal</span>
                <span className="font-semibold text-gray-800 dark:text-gray-200">
                  ${cartTotal.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Shipping</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400 uppercase text-xs bg-emerald-50 dark:bg-emerald-950/35 px-2 py-0.5 rounded-full">
                  Free
                </span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-400 pb-4 border-b border-gray-100 dark:border-gray-700">
                <span>Est. Tax (8.25%)</span>
                <span className="font-semibold text-gray-800 dark:text-gray-200">
                  ${(cartTotal * 0.0825).toFixed(2)}
                </span>
              </div>

              {/* Promo Code Input stub */}
              <div className="py-2">
                <div className="relative">
                  <Ticket className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Enter Coupon Promo Code"
                    className="w-full text-xs pl-9 pr-20 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-700 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                  <button className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-bold bg-emerald-600 text-white px-2.5 py-1 rounded-lg">
                    Apply
                  </button>
                </div>
              </div>

              {/* Grand Total */}
              <div className="flex justify-between items-baseline pt-2">
                <span className="text-base font-bold text-gray-900 dark:text-white">Estimated Total</span>
                <span id="grand-total-val" className="text-2xl font-black text-gray-950 dark:text-gray-50">
                  ${(cartTotal * 1.0825).toFixed(2)}
                </span>
              </div>
            </div>

            {/* CTA action to Checkout route */}
            <div className="pt-4">
              <button
                id="cart-checkout-proceed-btn"
                onClick={() => navigate("/checkout")}
                className="w-full py-4 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base transition-all duration-300 shadow-md hover:shadow-lg hover:shadow-emerald-950/20 flex items-center justify-center space-x-2"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Buyer Trust badge */}
            <div className="pt-4 border-t border-gray-100 dark:border-gray-750 flex items-center justify-center space-x-2 text-[11px] text-gray-400 font-bold dark:text-gray-500">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>Secure Encrypted Checkout Gateway</span>
            </div>
          </div>

        </div>
      )}
    </div>
  );
};

export default Cart;
