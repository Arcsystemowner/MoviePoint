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

import { Layout, ConfigProvider, theme } from "antd";
import { Routes, Route } from "react-router-dom";
import { useSelector } from "react-redux";
import { ThemeProvider, useTheme } from "./contexts/ThemeContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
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
 * Main layout component that handles the application's structure and routing.
 * It uses Ant Design's ConfigProvider for theming and Layout for overall structure.
 * 
 * Features:
 * 1. Theme Configuration:
 *    - Uses Ant Design's theme system
 *    - Supports dark/light mode through ThemeContext
 *    - Custom primary color configuration
 * 
 * 2. Routing Structure:
 *    - Public routes (accessible to all users)
 *    - Protected routes (requires authentication)
 *    - Role-based routes (admin, user, theater owner)
 * 
 * 3. Layout:
 *    - Responsive navbar
 *    - Content area with padding
 *    - Dynamic background based on theme
 * 
 * @component
 * @example
 * return (
 *   <ThemeProvider>
 *     <AppContent />
 *   </ThemeProvider>
 * )
 */
/**
 * Main Application Component
 * This component wraps the entire application with necessary providers and layout
 */
const App = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};

/**
 * Internal component that handles the main application content and routing
 * @private
 */
function AppContent() {
  // Get the current theme mode from ThemeContext
  const { isDarkMode } = useTheme();
  
  return (
    <ConfigProvider
      theme={{
        algorithm: isDarkMode ? theme.darkAlgorithm : theme.defaultAlgorithm,
        token: {
          colorPrimary: '#1890ff',
        },
      }}
    >
      <Layout className={`min-h-screen ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-white text-black'}`}>
        <Navbar />
        <Content className="p-6">
          <Routes>
          {/* Public Routes - Accessible without authentication */}
          {/* Home page - Landing page with featured movies and promotions */}
          <Route path="/" element={<Home />} />
          
          {/* Authentication Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Public Information Routes */}
          <Route path="/about" element={<About />} />
          
          {/* Movie Browsing Routes */}
          <Route path="/movies" element={<MovieList />} />
          <Route path="/movies/:id" element={<MovieDetails />} />

          {/* Protected Routes - Regular User Access
           * These routes require user authentication and 'user' role.
           * Protected by ProtectedRoute component which checks auth status and role.
           */}
          <Route
            path="/user"
            element={
              <ProtectedRoute role="user">
                <UserDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/book/:movieId"
            element={
              <ProtectedRoute role="user">
                <BookingPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/payment/:bookingId"
            element={
              <ProtectedRoute role="user">
                <PaymentPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/vote"
            element={
              <ProtectedRoute role="user">
                <VotingPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/feedback"
            element={
              <ProtectedRoute role="user">
                <Feedback />
              </ProtectedRoute>
            }
          />
          <Route
            path="/request-movie"
            element={
              <ProtectedRoute role="user">
                <MovieRequest />
              </ProtectedRoute>
            }
          />

          {/* Protected Routes - Theater Owner Access
           * Routes specifically for theater owners to manage their theaters.
           * Requires authentication and 'theater' role.
           * Theater owners can manage:
           * - Movie schedules
           * - Theater details
           * - Seating arrangements
           * - Show timings
           */}
          <Route
            path="/theater"
            element={
              <ProtectedRoute role="theater">
                <TheaterDashboard />
              </ProtectedRoute>
            }
          />

          {/* Protected Routes - Administrator Access
           * Routes for system administrators.
           * Requires authentication and 'admin' role.
           * Administrators can:
           * - Manage users and roles
           * - Approve theater registrations
           * - Monitor system activity
           * - Handle user reports
           * - Manage global settings
           */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute role="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          {/* Protected Routes - All Authenticated Users */}
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Content>
    </Layout>
     </ConfigProvider>
   
  );
}

export default App;