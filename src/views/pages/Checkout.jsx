import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useShop } from "../../context/ShopContext.jsx";
import { ArrowLeft, CreditCard, ShieldCheck, ShoppingBag, Truck, Lock } from "lucide-react";

const Checkout = () => {
  const { cart, cartTotal, clearCart } = useShop();
  const navigate = useNavigate();

  // Form State
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    city: "",
    stateProv: "",
    zipCode: "",
    cardName: "",
    cardNum: "",
    cardExpiry: "",
    cardCvv: "",
  });

  const [formErrors, setFormErrors] = useState({});
  const [processing, setProcessing] = useState(false);

  // Auto-redirect if empty cart
  if (cart.length === 0) {
    return (
      <div id="checkout-empty-state" className="max-w-md mx-auto text-center py-16 px-4">
        <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white">Checkout Unavailable</h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">
          Your cart is currently empty. Add products to your cart before proceeding to checkout.
        </p>
        <Link
          to="/"
          className="mt-6 inline-block px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition"
        >
          Return to Storefront
        </Link>
      </div>
    );
  }

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error dynamically as the user types
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // Form Valids check
  const validateForm = () => {
    const errors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const cardRegex = /^\d{16}$/;
    const expiryRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;
    const cvvRegex = /^\d{3,4}$/;

    if (!formData.firstName.trim()) errors.firstName = "First name is required.";
    if (!formData.lastName.trim()) errors.lastName = "Last name is required.";
    if (!formData.email.trim()) {
      errors.email = "Email is required.";
    } else if (!emailRegex.test(formData.email)) {
      errors.email = "Please specify a valid email address.";
    }

    if (!formData.address.trim()) errors.address = "Shipping address is required.";
    if (!formData.city.trim()) errors.city = "City is required.";
    if (!formData.stateProv.trim()) errors.stateProv = "State/Province is required.";
    if (!formData.zipCode.trim()) errors.zipCode = "ZIP/Postal code is required.";

    if (!formData.cardName.trim()) errors.cardName = "Name on card is required.";
    if (!formData.cardNum.trim()) {
      errors.cardNum = "Card number is required.";
    } else if (!cardRegex.test(formData.cardNum.replace(/\s+/g, ""))) {
      errors.cardNum = "Please provide a valid 16-digit card number.";
    }

    if (!formData.cardExpiry.trim()) {
      errors.cardExpiry = "Expiry date is required.";
    } else if (!expiryRegex.test(formData.cardExpiry)) {
      errors.cardExpiry = "Format must be MM/YY.";
    }

    if (!formData.cardCvv.trim()) {
      errors.cardCvv = "CVV is required.";
    } else if (!cvvRegex.test(formData.cardCvv)) {
      errors.cardCvv = "Provide valid CVV digits (3-4 digits).";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Submit Order logic
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) {
      // Find first error element & scroll to it
      const errorKeys = Object.keys(formErrors);
      if (errorKeys.length > 0) {
        window.scrollTo({ top: 150, behavior: "smooth" });
      }
      return;
    }

    setProcessing(true);

    // Simulate standard credit validation delay
    setTimeout(() => {
      setProcessing(false);
      clearCart();
      navigate("/order-success");
    }, 2000);
  };

  return (
    <div id="checkout-page-container" className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 id="checkout-title" className="text-3xl font-black text-gray-900 dark:text-white">
            Secure Checkout
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-440 mt-1">
            Fill in your shipping details and credit credentials below.
          </p>
        </div>
        <Link
          to="/cart"
          id="checkout-back-link"
          className="inline-flex items-center space-x-2 text-sm font-semibold text-gray-500 dark:text-gray-400 hover:text-emerald-600 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Cart</span>
        </Link>
      </div>

      <form id="checkout-form" onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Left Columns: Forms */}
        <div id="checkout-forms-section" className="lg:col-span-2 space-y-6">
          
          {/* Shipping Address Forms Card */}
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 md:p-8 border border-gray-150 dark:border-gray-700/60 shadow-md">
            <h2 className="text-lg font-extrabold text-gray-900 dark:text-white mb-6 flex items-center space-x-2">
              <Truck className="w-5 h-5 text-emerald-500" />
              <span>1. Shipping Information</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold uppercase text-gray-505 dark:text-gray-400 mb-2">
                  First Name
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl bg-neutral-0 border ${
                    formErrors.firstName ? "border-red-400 focus:ring-red-300" : "border-gray-200 dark:border-gray-700 focus:ring-emerald-500"
                  } text-sm text-gray-900 dark:text-white dark:bg-gray-900 focus:outline-none focus:ring-2`}
                />
                {formErrors.firstName && <span className="text-xs text-red-500 font-medium mt-1.5 block">{formErrors.firstName}</span>}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-505 dark:text-gray-400 mb-2">
                  Last Name
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl bg-neutral-0 border ${
                    formErrors.lastName ? "border-red-400 focus:ring-red-300" : "border-gray-200 dark:border-gray-700 focus:ring-emerald-500"
                  } text-sm text-gray-900 dark:text-white dark:bg-gray-900 focus:outline-none focus:ring-2`}
                />
                {formErrors.lastName && <span className="text-xs text-red-500 font-medium mt-1.5 block">{formErrors.lastName}</span>}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold uppercase text-gray-505 dark:text-gray-400 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl bg-neutral-0 border ${
                    formErrors.email ? "border-red-400 focus:ring-red-300" : "border-gray-200 dark:border-gray-700 focus:ring-emerald-500"
                  } text-sm text-gray-900 dark:text-white dark:bg-gray-900 focus:outline-none focus:ring-2`}
                />
                {formErrors.email && <span className="text-xs text-red-500 font-medium mt-1.5 block">{formErrors.email}</span>}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold uppercase text-gray-505 dark:text-gray-400 mb-2">
                  Delivery Address
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Street addr, Apt #, Suite, Unit"
                  className={`w-full px-4 py-3 rounded-xl bg-neutral-0 border ${
                    formErrors.address ? "border-red-400 focus:ring-red-300" : "border-gray-200 dark:border-gray-700 focus:ring-emerald-500"
                  } text-sm text-gray-900 dark:text-white dark:bg-gray-900 focus:outline-none focus:ring-2`}
                />
                {formErrors.address && <span className="text-xs text-red-500 font-medium mt-1.5 block">{formErrors.address}</span>}
              </div>

              <div className="grid grid-cols-3 sm:col-span-2 gap-4">
                <div className="col-span-3 sm:col-span-1">
                  <label className="block text-xs font-bold uppercase text-gray-550 dark:text-gray-400 mb-2">
                    City
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl bg-neutral-0 border ${
                      formErrors.city ? "border-red-400 focus:ring-red-300" : "border-gray-200 dark:border-gray-700 focus:ring-emerald-500"
                    } text-sm text-gray-900 dark:text-white dark:bg-gray-900 focus:outline-none focus:ring-2`}
                  />
                  {formErrors.city && <span className="text-xs text-red-500 font-medium mt-1.5 block">{formErrors.city}</span>}
                </div>

                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-xs font-bold uppercase text-gray-550 dark:text-gray-400 mb-2">
                    State / Prov
                  </label>
                  <input
                    type="text"
                    name="stateProv"
                    value={formData.stateProv}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl bg-neutral-0 border ${
                      formErrors.stateProv ? "border-red-400 focus:ring-red-300" : "border-gray-200 dark:border-gray-700 focus:ring-emerald-500"
                    } text-sm text-gray-900 dark:text-white dark:bg-gray-900 focus:outline-none focus:ring-2`}
                  />
                  {formErrors.stateProv && <span className="text-xs text-red-500 font-medium mt-1.5 block">{formErrors.stateProv}</span>}
                </div>

                <div className="col-span-1">
                  <label className="block text-xs font-bold uppercase text-gray-555 dark:text-gray-450 mb-2">
                    ZIP/Postal
                  </label>
                  <input
                    type="text"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl bg-neutral-0 border ${
                      formErrors.zipCode ? "border-red-400 focus:ring-red-300" : "border-gray-200 dark:border-gray-700 focus:ring-emerald-500"
                    } text-sm text-gray-900 dark:text-white dark:bg-gray-900 focus:outline-none focus:ring-2`}
                  />
                  {formErrors.zipCode && <span className="text-xs text-red-500 font-medium mt-1.5 block">{formErrors.zipCode}</span>}
                </div>
              </div>
            </div>
          </div>

          {/* Secure Payment Card */}
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 md:p-8 border border-gray-150 dark:border-gray-700/60 shadow-md">
            <h2 className="text-lg font-extrabold text-gray-900 dark:text-white mb-6 flex items-center space-x-2">
              <CreditCard className="w-5 h-5 text-emerald-500" />
              <span>2. Payment Details</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold uppercase text-gray-550 dark:text-gray-400 mb-2">
                  Name on Credit Card
                </label>
                <input
                  type="text"
                  name="cardName"
                  value={formData.cardName}
                  onChange={handleChange}
                  placeholder="Johnathan Doe"
                  className={`w-full px-4 py-3 rounded-xl bg-neutral-0 border ${
                    formErrors.cardName ? "border-red-400 focus:ring-red-300" : "border-gray-200 dark:border-gray-700 focus:ring-emerald-500"
                  } text-sm text-gray-900 dark:text-white dark:bg-gray-900 focus:outline-none focus:ring-2`}
                />
                {formErrors.cardName && <span className="text-xs text-red-500 font-medium mt-1.5 block">{formErrors.cardName}</span>}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold uppercase text-gray-550 dark:text-gray-400 mb-2">
                  Card Number (16-digits)
                </label>
                <input
                  type="text"
                  name="cardNum"
                  maxLength="19"
                  value={formData.cardNum}
                  onChange={handleChange}
                  placeholder="4111 2222 3333 4444"
                  className={`w-full px-4 py-3 rounded-xl bg-neutral-0 border ${
                    formErrors.cardNum ? "border-red-400 focus:ring-red-300" : "border-gray-200 dark:border-gray-700 focus:ring-emerald-500"
                  } text-sm text-gray-900 dark:text-white dark:bg-gray-900 focus:outline-none focus:ring-2`}
                />
                {formErrors.cardNum && <span className="text-xs text-red-500 font-medium mt-1.5 block">{formErrors.cardNum}</span>}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-550 dark:text-gray-400 mb-2">
                  Expiration Date (MM/YY)
                </label>
                <input
                  type="text"
                  name="cardExpiry"
                  placeholder="12/28"
                  maxLength="5"
                  value={formData.cardExpiry}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl bg-neutral-0 border ${
                    formErrors.cardExpiry ? "border-red-400 focus:ring-red-300" : "border-gray-200 dark:border-gray-700 focus:ring-emerald-500"
                  } text-sm text-gray-900 dark:text-white dark:bg-gray-900 focus:outline-none focus:ring-2`}
                />
                {formErrors.cardExpiry && <span className="text-xs text-red-500 font-medium mt-1.5 block">{formErrors.cardExpiry}</span>}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-550 dark:text-gray-400 mb-2">
                  CVV Code
                </label>
                <input
                  type="password"
                  name="cardCvv"
                  placeholder="123"
                  maxLength="4"
                  value={formData.cardCvv}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl bg-neutral-0 border ${
                    formErrors.cardCvv ? "border-red-400 focus:ring-red-300" : "border-gray-200 dark:border-gray-700 focus:ring-emerald-500"
                  } text-sm text-gray-900 dark:text-white dark:bg-gray-900 focus:outline-none focus:ring-2`}
                />
                {formErrors.cardCvv && <span className="text-xs text-red-500 font-medium mt-1.5 block">{formErrors.cardCvv}</span>}
              </div>
            </div>
          </div>
        </div>

        {/* Right Summary Column */}
        <div id="checkout-pricing-summary-col" className="space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-3xl border border-gray-150 dark:border-gray-700/60 p-6 md:p-8 shadow-md">
            <h3 id="checkout-sidebar-heading" className="text-lg font-extrabold text-gray-900 dark:text-white border-b border-gray-100 dark:border-gray-700 pb-4 flex items-center space-x-2">
              <ShoppingBag className="w-5 h-5 text-emerald-500 animate-bounce" />
              <span>Order Summary</span>
            </h3>

            {/* List mini visual rows */}
            <div id="checkout-summary-mini-rows" className="max-h-[220px] overflow-y-auto py-4 space-y-3 scrollbar-none border-b border-gray-100 dark:border-gray-750">
              {cart.map((item) => (
                <div key={item.product.id} className="flex gap-3 justify-between text-sm">
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-805 dark:text-gray-150 line-clamp-1">
                      {item.product.title}
                    </p>
                    <p className="text-xs text-gray-400 dark:text-gray-500">
                      Qty: {item.quantity} &bull; Unit: ${item.product.price.toFixed(2)}
                    </p>
                  </div>
                  <span className="font-bold text-gray-900 dark:text-white shrink-0">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            {/* Price lines */}
            <div className="space-y-3 pt-4 text-xs font-medium text-gray-550 dark:text-gray-400">
              <div className="flex justify-between">
                <span>Subtotal Items</span>
                <span className="font-bold text-gray-800 dark:text-gray-200">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping Deliveries</span>
                <span className="font-bold text-emerald-600 uppercase text-[10px] bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-full">
                  Free
                </span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Taxes (8.25%)</span>
                <span className="font-bold text-gray-800 dark:text-gray-200">${(cartTotal * 0.0825).toFixed(2)}</span>
              </div>

              {/* Total Row */}
              <div className="flex justify-between items-baseline pt-4 border-t border-gray-100 dark:border-gray-750">
                <span className="text-sm font-bold text-gray-900 dark:text-white">Amount Due:</span>
                <span id="checkout-amount-due-lbl" className="text-2xl font-black text-gray-950 dark:text-gray-50">
                  ${(cartTotal * 1.0825).toFixed(2)}
                </span>
              </div>
            </div>

            {/* Complete Secure Action button */}
            <div className="pt-6">
              <button
                id="checkout-complete-order-btn"
                type="submit"
                disabled={processing}
                className="w-full py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base transition-all duration-300 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-wait flex items-center justify-center space-x-2"
              >
                {processing ? (
                  <div className="flex items-center space-x-2">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Processing Gateway...</span>
                  </div>
                ) : (
                  <>
                    <Lock className="w-5 h-5" />
                    <span>Authorize Payment &amp; Order</span>
                  </>
                )}
              </button>
            </div>

            {/* Badging */}
            <div className="mt-4 flex items-center justify-center space-x-2 text-[10px] text-gray-400 dark:text-gray-500 font-bold">
              <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>PCI-DSS SSL Compliant &bull; 256-Bit Encrypted</span>
            </div>
          </div>
        </div>

      </form>
    </div>
  );
};

export default Checkout;
