import React from "react";
import { Link } from "react-router-dom";
import { AlertOctagon, ArrowLeft } from "lucide-react";

const NotFound = () => {
  return (
    <div id="notfound-page-container" className="max-w-md mx-auto text-center py-16 px-4">
      <div className="p-4 bg-orange-55/90 dark:bg-orange-950/20 text-orange-500 rounded-full inline-block mb-4">
        <AlertOctagon className="w-12 h-12" />
      </div>
      <h2 className="text-3xl font-black text-gray-900 dark:text-white">Page Not Found</h2>
      <p className="text-gray-500 dark:text-gray-400 text-sm mt-3 max-w-sm mx-auto leading-relaxed">
        The route you are trying to visit contains broken traces or refers to unavailable pages. Check the URL and try again.
      </p>
      <div className="mt-8">
        <Link
          to="/"
          className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Storefront</span>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
