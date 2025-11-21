/**
 * @fileoverview Main application component that handles routing and theme configuration.
 * This file serves as the root component for the MoviePoint application.
 *
 * Key Features:
 * - Role-based routing protection
 * - Dark/Light theme support
 * - Responsive layout with Ant Design
 * - Authentication state management
 */

import React from "react";
import { Layout, ConfigProvider, theme as antdTheme } from "antd";
import { Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider, useTheme } from "./contexts/ThemeContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";
import About from "./pages/About";
import Feedback from "./pages/Feedback";
import MovieList from "./pages/MovieList";
import MovieDetails from "./pages/MovieDetails";
import BookingPage from "./pages/booking/BookingPage";
import PaymentPage from "./pages/booking/PaymentPage";
import VotingPage from "./pages/VotingPage";
import MovieRequest from "./pages/MovieRequest";
import Profile from "./pages/Profile";
import AdminDashboard from "./pages/admin/Dashboard";
import UserDashboard from "./pages/user/Dashboard";
import TheaterDashboard from "./pages/theater/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";

const { Content } = Layout;

/**
 * AppContent Component
 *
 * Main routing logic
 */
function AppContent() {
  const { isDarkMode } = useTheme();

  return (
    <ConfigProvider
      theme={{
        algorithm: isDarkMode
          ? antdTheme.darkAlgorithm
          : antdTheme.defaultAlgorithm,
        token: {
          colorPrimary: "#1890ff",
        },
      }}
    >
      <Layout
        className={`min-h-screen ${
          isDarkMode ? "bg-gray-900 text-white" : "bg-white text-black"
        }`}
      >
        <Navbar />
        <Content className="p-6">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/movies" element={<MovieList />} />
            <Route path="/movies/:id" element={<MovieDetails />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/about" element={<About />} />
            <Route path="/feedback" element={<Feedback />} />
            <Route path="/voting" element={<VotingPage />} />
            <Route path="/movie-request" element={<MovieRequest />} />

            {/* Protected Routes - Any authenticated user */}
            <Route element={<ProtectedRoute allowedRoles={[]} />}>
              <Route path="/profile" element={<Profile />} />
              <Route path="/book/:movieId" element={<BookingPage />} />
              <Route path="/payment/:bookingId" element={<PaymentPage />} />
              <Route path="/user/dashboard" element={<UserDashboard />} />
            </Route>

            {/* Theater Owner Routes */}
            <Route element={<ProtectedRoute allowedRoles={["theater"]} />}>
              <Route path="/theater/dashboard" element={<TheaterDashboard />} />
            </Route>

            {/* Admin Routes */}
            <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
            </Route>

            {/* Catch all */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Content>
      </Layout>
    </ConfigProvider>
  );
}

/**
 * App Component
 * Wraps with ThemeProvider
 */
export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
