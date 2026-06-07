export class CartModel {
  /**
   * Loads saved basket item structures from storage.
   */
  static getSavedCart() {
    try {
      const savedCart = localStorage.getItem("shop_sphere_cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (e) {
      console.error("Failed to load saved cart data:", e);
      return [];
    }
  }

  /**
   * Persists items snapshot to storage.
   */
  static saveCart(cart) {
    try {
      localStorage.setItem("shop_sphere_cart", JSON.stringify(cart));
    } catch (e) {
      console.error("Failed to write cart snapshot to disk:", e);
    }
  }

  /**
   * Adds product entry to list, incrementing count if existing already.
   */
  static addItem(currentCart, productToAdd) {
    if (!productToAdd) return currentCart;
    const existingIndex = currentCart.findIndex((item) => item.product.id === productToAdd.id);
    
    if (existingIndex !== -1) {
      return currentCart.map((item, idx) =>
        idx === existingIndex ? { ...item, quantity: item.quantity + 1 } : item
      );
    }
    return [...currentCart, { product: productToAdd, quantity: 1 }];
  }

  /**
   * Removes specific item index from the basket.
   */
  static removeItem(currentCart, productIdToRemove) {
    return currentCart.filter((item) => item.product.id !== productIdToRemove);
  }

  /**
   * Modifies quantities of purchased items. Deletes item if quantity reduces to <= 0.
   */
  static updateQuantity(currentCart, productId, quantity) {
    if (quantity <= 0) {
      return this.removeItem(currentCart, productId);
    }
    return currentCart.map((item) =>
      item.product.id === productId ? { ...item, quantity } : item
    );
  }

  /**
   * Accumulates net order costs across checkout bags.
   */
  static calculateTotal(cart) {
    if (!cart || !Array.isArray(cart)) return 0;
    return cart.reduce((total, item) => total + (item.product.price || 0) * (item.quantity || 0), 0);
  }

  /**
   * Aggregates total purchase units list for badge UI highlights.
   */
  static calculateCount(cart) {
    if (!cart || !Array.isArray(cart)) return 0;
    return cart.reduce((count, item) => count + (item.quantity || 0), 0);
  }
}
