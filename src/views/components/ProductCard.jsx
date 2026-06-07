import React from "react";
import { Link } from "react-router-dom";
import { Star, ShoppingCart, ArrowRight } from "lucide-react";
import { useShop } from "../../context/ShopContext.jsx";

const ProductCard = ({ product }) => {
  const { addToCart } = useShop();

  const renderStars = (rate) => {
    const stars = [];
    const fullStars = Math.floor(rate);
    const hasHalf = rate % 1 >= 0.5;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(
          <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400 shrink-0" />
        );
      } else if (i === fullStars + 1 && hasHalf) {
        stars.push(
          <div key={i} className="relative text-gray-300 dark:text-gray-600 shrink-0">
            <Star className="w-4 h-4 text-gray-300 dark:text-gray-600" />
            <div className="absolute top-0 left-0 overflow-hidden w-1/2">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            </div>
          </div>
        );
      } else {
        stars.push(
          <Star key={i} className="w-4 h-4 text-gray-300 dark:text-gray-600 shrink-0" />
        );
      }
    }
    return stars;
  };

  return (
    <div
      id={`product-card-${product.id}`}
      className="group relative flex flex-col bg-white dark:bg-gray-800 rounded-2xl border border-gray-150 dark:border-gray-700/60 overflow-hidden transform hover:-translate-y-1 transition-all duration-300 hover:shadow-lg dark:hover:shadow-emerald-950/20"
    >
      {/* Category Tag */}
      <span className="absolute top-3 left-3 z-10 px-3 py-1 rounded-full text-xs font-semibold uppercase bg-gray-100/90 dark:bg-gray-750/90 text-gray-600 dark:text-gray-355 backdrop-blur-sm shadow-sm">
        {product.category}
      </span>

      {/* Product Image */}
      <Link
        to={`/product/${product.id}`}
        id={`product-image-link-${product.id}`}
        className="block aspect-[1/1] p-6 bg-white dark:bg-zinc-850 overflow-hidden relative"
      >
        <img
          src={product.image}
          alt={product.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal group-hover:scale-105 transition-transform duration-500 ease-out"
        />
      </Link>

      {/* Product Info */}
      <div className="p-5 flex-1 flex flex-col">
        {/* Title */}
        <Link
          to={`/product/${product.id}`}
          id={`product-title-link-${product.id}`}
          className="block mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors"
        >
          <h2 className="text-sm font-semibold text-gray-800 dark:text-gray-100 line-clamp-2 leading-snug">
            {product.title}
          </h2>
        </Link>

        {/* Rating */}
        <div className="flex items-center space-x-1.5 mb-3.5 mt-auto">
          <div className="flex items-center space-x-0.5">
            {renderStars(product.rating.rate)}
          </div>
          <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
            ({product.rating.count})
          </span>
        </div>

        {/* Price & Action */}
        <div className="flex items-center justify-between pt-1 mt-auto">
          <div className="flex flex-col">
            <span className="text-xs text-gray-400 dark:text-gray-550 uppercase font-bold tracking-wider">Price</span>
            <span className="text-lg font-bold text-gray-950 dark:text-gray-50">
              ${product.price.toFixed(2)}
            </span>
          </div>

          <button
            id={`add-to-cart-btn-${product.id}`}
            onClick={(e) => {
              e.preventDefault();
              addToCart(product);
            }}
            className="flex items-center justify-center p-2.5 rounded-xl bg-gray-50 dark:bg-gray-700/70 hover:bg-emerald-600 hover:text-white dark:hover:bg-emerald-600 text-gray-750 dark:text-gray-200 transition-colors shadow-inner"
            title="Add to Cart"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>

        {/* View Details Overlay trigger link for subtle touch screen */}
        <div className="mt-4 border-t border-gray-100 dark:border-gray-700/40 pt-3 flex items-center justify-center">
          <Link
            to={`/product/${product.id}`}
            className="text-xs font-medium text-emerald-600 dark:text-emerald-400 group-hover:translate-x-1 transition-transform flex items-center space-x-1"
          >
            <span>View full details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
