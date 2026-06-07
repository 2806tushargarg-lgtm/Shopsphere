import { FALLBACK_PRODUCTS, FALLBACK_CATEGORIES } from "../data/fallbackData.jsx";

export class ProductModel {
  /**
   * Retrieves default products list to guide consistent offline-first experience.
   */
  static getFallbackProducts() {
    return FALLBACK_PRODUCTS;
  }

  /**
   * Retrieves default categories list.
   */
  static getFallbackCategories() {
    return FALLBACK_CATEGORIES;
  }

  /**
   * Caches active products to localStorage.
   */
  static cacheProducts(products) {
    try {
      localStorage.setItem("shop_sphere_products", JSON.stringify(products));
    } catch (e) {
      console.error("Failed to cache products:", e);
    }
  }

  /**
   * Retrieves localStorage-cached products if present and non-empty.
   */
  static getCachedProducts() {
    try {
      const cached = localStorage.getItem("shop_sphere_products");
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error("Error parsing cached products:", e);
    }
    return null;
  }

  /**
   * Caches categories list to localStorage.
   */
  static cacheCategories(categories) {
    try {
      localStorage.setItem("shop_sphere_categories", JSON.stringify(categories));
    } catch (e) {
      console.error("Failed to cache categories:", e);
    }
  }

  /**
   * Retrieves localStorage-cached categories if present.
   */
  static getCachedCategories() {
    try {
      const cached = localStorage.getItem("shop_sphere_categories");
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error("Error parsing cached categories:", e);
    }
    return null;
  }

  /**
   * Pure business logic method to search/filter/sort list of products.
   */
  static filterAndSort(products, query, category, sortBy) {
    if (!products) return [];
    
    let result = [...products];

    // 1. Query Search
    if (query && query.trim() !== "") {
      const cleanQuery = query.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(cleanQuery) ||
          p.description.toLowerCase().includes(cleanQuery)
      );
    }

    // 2. Category Fitment
    if (category && category !== "") {
      result = result.filter((p) => p.category === category);
    }

    // 3. Sorting sequence
    if (sortBy === "low-to-high") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "high-to-low") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "a-z") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }
}
