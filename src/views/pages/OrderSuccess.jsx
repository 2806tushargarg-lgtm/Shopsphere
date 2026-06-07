import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle, ShoppingBag, ArrowRight } from "lucide-react";

const OrderSuccess = () => {
  const [orderNumber, setOrderNumber] = useState("");

  useEffect(() => {
    // Generate a unique purchase sequence sequence ID
    const randomHex = Math.floor(100000 + Math.random() * 900000).toString();
    setOrderNumber(`SS-ORDER-${randomHex}`);
  }, []);

  return (
    <div id="order-success-page" className="max-w-xl mx-auto py-12 md:py-20 px-4">
      <div id="success-banner-card" className="bg-white dark:bg-gray-800 rounded-3xl p-8 md:p-12 border border-gray-150 dark:border-gray-700/60 shadow-xl text-center space-y-6">
        
        {/* Animated Check */}
        <div id="check-icon-circle" className="inline-flex p-4 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400">
          <CheckCircle className="w-16 h-16 animate-pulse" />
        </div>

        {/* Title */}
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            Payment Authorized
          </p>
          <h1 id="success-main-headline" className="text-3xl font-black text-gray-900 dark:text-white leading-tight">
            Order Placed Successfully!
          </h1>
        </div>

        {/* Description & metadata details */}
        <div className="space-y-4 pt-2">
          <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
            Thank you for shopping at **Shop Sphere**. Your order is being processed and will ship short-to-medium-term. We've emailed you a full summary invoice receipt.
          </p>

          <div id="order-serial-box" className="bg-neutral-50 dark:bg-neutral-900 rounded-2xl p-4 inline-block border border-gray-100 dark:border-gray-750">
            <span className="block text-[11px] uppercase tracking-wider text-gray-400 dark:text-gray-500 font-bold">Your Receipt Serial:</span>
            <span id="order-serial-lbl" className="font-mono text-base font-bold text-gray-905 dark:text-gray-205">
              {orderNumber || "SS-ORDER-PENDING"}
            </span>
          </div>
        </div>

        {/* Core Actions */}
        <div className="pt-6 flex flex-col sm:flex-row gap-3 justify-center items-center">
          <Link
            to="/"
            id="success-shop-more-btn"
            className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition shadow-md flex items-center justify-center space-x-2"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Continue Shopping</span>
          </Link>
          <Link
            to="/"
            className="w-full sm:w-auto px-6 py-3.5 rounded-full border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 font-bold text-sm transition flex items-center justify-center space-x-2"
          >
            <span>View Receipt Trace</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </div>
  );
};

export default OrderSuccess;
