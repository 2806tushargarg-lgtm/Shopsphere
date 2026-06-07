import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Star, ShoppingCart, ArrowLeft, ShieldCheck, Truck, RefreshCw } from "lucide-react";
import { useShop } from "../../context/ShopContext.jsx";
import LoadingSkeleton from "../components/LoadingSkeleton.jsx";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, products, loading: contextLoading } = useShop();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // 1. Check if the product can be found in our loaded/cached context products list
    const foundProduct = products.find((p) => p.id === parseInt(id));
    if (foundProduct) {
      setProduct(foundProduct);
      setLoading(false);
      setError(null);
      return;
    }

    // 2. Fallback to API if not present in the initial context list
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await axios.get(`https://fakestoreapi.com/products/${id}`);
        if (!res.data) {
          throw new Error("Product details not available.");
        }
        setProduct(res.data);
      } catch (err) {
        setError(err.message || "Failed to find this item. It might not exist.");
      } finally {
        setLoading(false);
      }
    };

    if (!contextLoading) {
      fetchProduct();
    }
  }, [id, products, contextLoading]);

  const renderStars = (rate) => {
    const stars = [];
    const fullStars = Math.floor(rate);
    const hasHalf = rate % 1 >= 0.5;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />);
      } else if (i === fullStars + 1 && hasHalf) {
        stars.push(
          <div key={i} className="relative text-gray-300">
            <Star className="w-5 h-5 text-gray-300" />
            <div className="absolute top-0 left-0 overflow-hidden w-1/2">
              <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
            </div>
          </div>
        );
      } else {
        stars.push(<Star key={i} className="w-5 h-5 text-gray-300 dark:text-gray-600" />);
      }
    }
    return stars;
  };

  if (loading) {
    return <LoadingSkeleton variant="detail" />;
  }

  if (error || !product) {
    return (
      <div id="details-error-view" className="max-w-md mx-auto text-center py-16 px-4">
        <p className="text-sm font-semibold uppercase tracking-wider text-red-500 mb-2">Notice</p>
        <h2 className="text-2xl font-black text-gray-900 dark:text-white">Product details not found</h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">
          {error || "Unable to parse response parameters from standard APIs."}
        </p>
        <div className="mt-8 flex justify-center space-x-3">
          <button
            onClick={() => navigate(-1)}
            className="px-5 py-2.5 rounded-full border border-gray-300 dark:border-gray-700 hover:bg-gray-105 transition text-sm font-semibold"
          >
            Go Back
          </button>
          <Link
            to="/"
            className="px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition"
          >
            Catalog Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div id="product-details-container" className="max-w-6xl mx-auto space-y-8">
      {/* Back Button Navigation */}
      <button
        id="details-back-to-catalog-btn"
        onClick={() => navigate(-1)}
        className="inline-flex items-center space-x-2 text-sm font-semibold text-gray-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to catalog</span>
      </button>

      {/* Main product view block */}
      <div id="details-card-block" className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 bg-white dark:bg-gray-800 rounded-3xl p-6 md:p-10 border border-gray-150 dark:border-gray-700/60 shadow-lg">
        {/* Left Side: Product Image Display */}
        <div id="details-img-view-col" className="flex items-center justify-center p-6 md:p-8 bg-white rounded-2xl border border-gray-100 dark:border-transparent md:h-[500px]">
          <div className="max-h-[400px] w-full flex items-center justify-center">
            <img
              src={product.image}
              alt={product.title}
              referrerPolicy="no-referrer"
              className="max-h-[350px] md:max-h-[400px] max-w-full object-contain mix-blend-multiply"
            />
          </div>
        </div>

        {/* Right Side: Product Details & Controls */}
        <div id="details-info-view-col" className="flex flex-col">
          {/* Category */}
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-2">
            {product.category}
          </span>
          {/* Title */}
          <h1 className="text-2xl md:text-3xl font-black text-gray-900 dark:text-white leading-tight mb-4">
            {product.title}
          </h1>

          {/* Ratings */}
          <div className="flex items-center space-x-3 mb-6 pb-6 border-b border-gray-100 dark:border-gray-700/60">
            <div className="flex items-center space-x-0.5">
              {renderStars(product.rating.rate)}
            </div>
            <span className="text-sm font-bold text-gray-900 dark:text-white">
              {product.rating.rate.toFixed(1)}
            </span>
            <span className="text-sm text-gray-400 dark:text-gray-500">
              ({product.rating.count} reviews)
            </span>
          </div>

          {/* Price Tag */}
          <div className="space-y-1 mb-6">
            <span className="text-xs text-gray-400 dark:text-gray-500 uppercase font-black tracking-wider">Purchase Price</span>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-black text-gray-950 dark:text-gray-50">
                ${product.price.toFixed(2)}
              </span>
              <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-full">
                In Stock &bull; Ships Today
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2 mb-8">
            <h4 className="text-sm font-bold text-gray-700 dark:text-gray-300">About this item:</h4>
            <p className="text-gray-600 dark:text-gray-350 text-sm leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Add to Cart Action */}
          <div className="mt-auto space-y-4 pt-6 border-t border-gray-100 dark:border-gray-700/60">
            <button
              id={`details-checkout-add-btn-${product.id}`}
              onClick={() => addToCart(product)}
              className="w-full py-4 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base transition duration-300 shadow-md hover:shadow-lg hover:shadow-emerald-950/20 flex items-center justify-center space-x-2"
            >
              <ShoppingCart className="w-5 h-5" />
              <span>Add to Shopping Cart</span>
            </button>

            {/* Guaranteed Badges */}
            <div className="grid grid-cols-3 gap-2 text-center pt-3">
              <div className="flex flex-col items-center p-2 bg-neutral-50 dark:bg-neutral-900 rounded-xl">
                <Truck className="w-5 h-5 text-emerald-500 mb-1" />
                <span className="text-[10px] font-bold text-gray-700 dark:text-gray-300">Free Delivery</span>
              </div>
              <div className="flex flex-col items-center p-2 bg-neutral-50 dark:bg-neutral-900 rounded-xl">
                <RefreshCw className="w-5 h-5 text-emerald-500 mb-1" />
                <span className="text-[10px] font-bold text-gray-700 dark:text-gray-300">30-Day Return</span>
              </div>
              <div className="flex flex-col items-center p-2 bg-neutral-50 dark:bg-neutral-900 rounded-xl">
                <ShieldCheck className="w-5 h-5 text-emerald-500 mb-1" />
                <span className="text-[10px] font-bold text-gray-700 dark:text-gray-300">100% Genuine</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
