export class ThemeModel {
  /**
   * Evaluates persistent or system hardware-backed default styling options.
   */
  static getSavedTheme() {
    try {
      const savedTheme = localStorage.getItem("shop_sphere_theme");
      if (savedTheme === "dark" || savedTheme === "light") return savedTheme;
      if (typeof window !== "undefined") {
        return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      }
    } catch (e) {
      console.error("Failed to query theme credentials:", e);
    }
    return "light";
  }

  /**
   * Commits preference choice updates to localized space.
   */
  static saveTheme(theme) {
    try {
      localStorage.setItem("shop_sphere_theme", theme);
    } catch (e) {
      console.error("Failed to persist chosen theme:", e);
    }
  }

  /**
   * Refreshes active runtime classes on document roots.
   */
  static applyThemeToDocument(theme) {
    if (typeof window === "undefined") return;
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }
}
