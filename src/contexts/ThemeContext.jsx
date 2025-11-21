/**
 * Theme Context
 *
 * Purpose:
 * - Manage dark/light mode globally
 * - Persist theme preference
 * - Provide theme utilities
 *
 * Usage:
 * - Wrap app with <ThemeProvider>
 * - Use const { isDarkMode, toggleTheme } = useTheme()
 */

import React, { createContext, useContext, useState, useEffect } from "react";

const ThemeContext = createContext();

/**
 * Theme Provider Component
 */
export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // Check localStorage first
    const saved = localStorage.getItem("theme");
    if (saved) return saved === "dark";

    // Check system preference
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  // Update localStorage when theme changes
  useEffect(() => {
    localStorage.setItem("theme", isDarkMode ? "dark" : "light");

    // Update document class for Tailwind CSS
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  const value = {
    isDarkMode,
    toggleTheme,
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

/**
 * Custom Hook to use Theme Context
 */
export const useTheme = () => {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }

  return context;
};

export default ThemeContext;
