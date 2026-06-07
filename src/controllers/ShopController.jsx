import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import { ProductModel } from "../models/ProductModel.js";
import { CartModel } from "../models/CartModel.js";
import { ThemeModel } from "../models/ThemeModel.js";

const ShopContext = createContext(undefined);

/**
 * Controller Provider that initializes state, resolves API loading & handles
 * actions from the user input (e.g., changes in filters, adding to shopping basket).
 */
export const ShopProvider = ({ children }) => {
  // 1. Initial State Load leveraging pure Model structures
  const [products, setProducts] = useState(() => {
    const cached = ProductModel.getCachedProducts();
    return cached ? cached : ProductModel.getFallbackProducts();
  });

  const [categories, setCategories] = useState(() => {
    const cached = ProductModel.getCachedCategories();
    return cached ? cached : ProductModel.getFallbackCategories();
  });

  const [loading, setLoading] = useState(() => {
    const cached = ProductModel.getCachedProducts();
    // If cached products exist, load instantly to prevent flickering
    return !cached;
  });

  const [error, setError] = useState(null);

  const [cart, setCart] = useState(() => {
    return CartModel.getSavedCart();
  });

  // Query parameters state
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sortBy, setSortBy] = useState("none");
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8;

  const [theme, setThemeState] = useState(() => {
    return ThemeModel.getSavedTheme();
  });

  // 2. Controller Side Effects
  // Pull data from APIs silently or via full loader
  useEffect(() => {
    const fetchApiData = async () => {
      try {
        setError(null);
        // Dispatch parallel server-side requests
        const [productsRes, categoriesRes] = await Promise.all([
          axios.get("https://fakestoreapi.com/products"),
          axios.get("https://fakestoreapi.com/products/categories"),
        ]);
        
        if (productsRes.data && Array.isArray(productsRes.data) && productsRes.data.length > 0) {
          setProducts(productsRes.data);
          ProductModel.cacheProducts(productsRes.data);
        }
        
        if (categoriesRes.data && Array.isArray(categoriesRes.data) && categoriesRes.data.length > 0) {
          setCategories(categoriesRes.data);
          ProductModel.cacheCategories(categoriesRes.data);
        }
      } catch (err) {
        console.warn("FakeStoreAPI connection failed, falling back gracefully to offline structures:", err.message);
        // Only trigger visible blocking error if no products are available in-memory
        if (!products || products.length === 0) {
          setError(err.message || "Failed to load shop items. Please try refreshing or check your connection.");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchApiData();
  }, []);

  // Update localStorage when basket updates
  useEffect(() => {
    CartModel.saveCart(cart);
  }, [cart]);

  // Synchronize document stylesheets on theme alterations
  useEffect(() => {
    ThemeModel.applyThemeToDocument(theme);
  }, [theme]);

  // Reset pagination when filter criteria changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory, sortBy]);

  // 3. User Trigger Controllers (the command layer exposed to the View)
  const handleAddToCart = (product) => {
    setCart((prevCart) => CartModel.addItem(prevCart, product));
  };

  const handleRemoveFromCart = (productId) => {
    setCart((prevCart) => CartModel.removeItem(prevCart, productId));
  };

  const handleUpdateQuantity = (productId, quantity) => {
    setCart((prevCart) => CartModel.updateQuantity(prevCart, productId, quantity));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleSetTheme = (newTheme) => {
    setThemeState(newTheme);
    ThemeModel.saveTheme(newTheme);
  };

  // 4. Derived evaluations computed using pure Model capabilities
  const cartTotal = CartModel.calculateTotal(cart);
  const cartCount = CartModel.calculateCount(cart);
  const filteredProducts = ProductModel.filterAndSort(
    products,
    searchQuery,
    selectedCategory,
    sortBy
  );

  return (
    <ShopContext.Provider
      value={{
        products,
        categories,
        filteredProducts,
        loading,
        error,
        cart,
        searchQuery,
        selectedCategory,
        sortBy,
        theme,
        currentPage,
        productsPerPage,
        setSearchQuery,
        setSelectedCategory,
        setSortBy,
        setTheme: handleSetTheme,
        setCurrentPage,
        addToCart: handleAddToCart,
        removeFromCart: handleRemoveFromCart,
        updateQuantity: handleUpdateQuantity,
        clearCart: handleClearCart,
        cartTotal,
        cartCount,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (context === undefined) {
    throw new Error("useShop must be used within a ShopProvider");
  }
  return context;
};
