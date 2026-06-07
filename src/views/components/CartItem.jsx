import React from "react";
import { Link } from "react-router-dom";
import { Plus, Minus, Trash2 } from "lucide-react";
import { useShop } from "../../context/ShopContext.jsx";

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useShop();
  const { product, quantity } = item;

  return (
    <div
      id={`cart-item-row-${product.id}`}
      className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 md:p-5 bg-white dark:bg-gray-800 rounded-2xl border border-gray-150 dark:border-gray-700/60 shadow-sm transition"
    >
      {/* Product Image & Info Group */}
      <div className="flex items-center space-x-4 w-full sm:w-auto">
        <Link
          to={`/product/${product.id}`}
          id={`cart-item-img-link-${product.id}`}
          className="w-20 h-20 bg-white p-3 rounded-xl border border-gray-100 dark:border-gray-700 overflow-hidden flex-shrink-0"
        >
          <img
            src={product.image}
            alt={product.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain mix-blend-multiply transition-transform hover:scale-105"
          />
        </Link>

        {/* Text descriptions */}
        <div className="flex-1 min-w-0">
          <Link
            to={`/product/${product.id}`}
            id={`cart-item-title-link-${product.id}`}
            className="text-sm font-semibold text-gray-800 dark:text-gray-150 hover:text-emerald-600 dark:hover:text-emerald-400 line-clamp-2 transition-colors"
          >
            {product.title}
          </Link>
          <p className="text-xs text-gray-400 dark:text-gray-500 uppercase font-bold tracking-wider mt-1">
            {product.category}
          </p>
          <span className="text-sm font-bold text-gray-900 dark:text-gray-300 sm:hidden block mt-1">
            ${product.price.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Pricing / Stepper Operations */}
      <div className="flex items-center justify-between sm:justify-start gap-6 w-full sm:w-auto mt-2 sm:mt-0 border-t sm:border-t-0 pt-3 sm:pt-0 border-gray-100 dark:border-gray-700">
        {/* Unit Price (Desktop version) */}
        <span className="text-sm font-semibold text-gray-700 dark:text-gray-400 hidden sm:block">
          ${product.price.toFixed(2)}
        </span>

        {/* Stepper controls */}
        <div className="flex items-center border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 rounded-xl p-1">
          <button
            id={`cart-dec-qty-${product.id}`}
            onClick={() => updateQuantity(product.id, quantity - 1)}
            className="p-1.5 hover:bg-white dark:hover:bg-gray-800 rounded-lg text-gray-500 dark:text-gray-400 hover:text-gray-800 transition focus:outline-none"
            title="Decrease quantity"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span id={`cart-qty-lbl-${product.id}`} className="px-3.5 text-sm font-bold text-gray-800 dark:text-gray-100 min-w-[28px] text-center">
            {quantity}
          </span>
          <button
            id={`cart-inc-qty-${product.id}`}
            onClick={() => updateQuantity(product.id, quantity + 1)}
            className="p-1.5 hover:bg-white dark:hover:bg-gray-800 rounded-lg text-gray-500 dark:text-gray-400 hover:text-gray-800 transition focus:outline-none"
            title="Increase quantity"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Subtotal & Trash */}
        <div className="flex items-center space-x-4">
          <span id={`cart-subtotal-lbl-${product.id}`} className="text-base font-bold text-gray-900 dark:text-white min-w-[70px] text-right">
            ${(product.price * quantity).toFixed(2)}
          </span>

          <button
            id={`cart-remove-btn-${product.id}`}
            onClick={() => removeFromCart(product.id)}
            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-xl transition"
            title="Remove item"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
