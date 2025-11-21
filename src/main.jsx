/**
 * Main Entry Point
 *
 * Purpose:
 * - Initialize the React application
 * - Set up Redux store provider
 * - Set up React Query provider
 * - Set up React Router
 *
 * Setup Order (Important):
 * 1. BrowserRouter (Router)
 * 2. QueryClientProvider (React Query)
 * 3. Provider (Redux)
 * 4. App Component
 *
 * This ensures all context providers are available to child components
 */

import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import App from "./App.jsx";
import store from "./store.js";
import "./index.css";

/**
 * Create React Query client with default options
 * This client manages all API requests and caching
 */
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <Provider store={store}>
          <App />
        </Provider>
      </QueryClientProvider>
    </BrowserRouter>
  </React.StrictMode>
);
