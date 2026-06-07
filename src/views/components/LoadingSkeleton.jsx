import React from "react";

const LoadingSkeleton = ({ variant = "card", count = 8 }) => {
  if (variant === "grid") {
    return (
      <div id="skeleton-grid" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {Array.from({ length: count }).map((_, index) => (
          <LoadingSkeleton key={index} variant="card" />
        ))}
      </div>
    );
  }

  if (variant === "detail") {
    return (
      <div id="skeleton-detail" className="max-w-6xl mx-auto p-4 md:p-8 animate-pulse">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
          {/* Product Image Skeleton */}
          <div className="aspect-[4/5] bg-gray-200 dark:bg-gray-700 rounded-2xl w-full h-96 md:h-[500px]"></div>

          {/* Product Text/Checkout Skeleton */}
          <div className="flex flex-col space-y-4">
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4"></div>
            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
            <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-1/3"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4"></div>
            <div className="pt-2 flex space-x-1">
              <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-24"></div>
            </div>
            <div className="space-y-2 pt-4">
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-2/3"></div>
            </div>
            <div className="pt-6">
              <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded-xl w-full sm:w-48"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Card view (default)
  return (
    <div id="skeleton-card" className="border border-gray-150 dark:border-gray-800 rounded-2xl overflow-hidden bg-white dark:bg-gray-800 p-4 flex flex-col space-y-3 shadow-sm animate-pulse">
      {/* Image space */}
      <div className="aspect-[1/1] w-full bg-gray-200 dark:bg-gray-700 rounded-xl"></div>
      {/* Category */}
      <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/3 mt-2"></div>
      {/* Title */}
      <div className="space-y-2">
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6"></div>
      </div>
      {/* Rating / Pricing flex */}
      <div className="flex items-center justify-between pt-2">
        <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-1/4"></div>
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/6"></div>
      </div>
      {/* Button */}
      <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded-xl w-full pt-1"></div>
    </div>
  );
};

export default LoadingSkeleton;
