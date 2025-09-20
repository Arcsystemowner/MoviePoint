import { Layout } from "antd";
import { Routes, Route } from "react-router-dom";
import { useSelector } from "react-redux";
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

function App() {
  return (
    <Layout className="min-h-screen">
      <Navbar />
      <Content className="p-6">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/about" element={<About />} />
          <Route path="/movies" element={<MovieList />} />
          <Route path="/movies/:id" element={<MovieDetails />} />

          {/* Protected Routes - User */}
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

          {/* Protected Routes - Theater Owner */}
          <Route
            path="/theater"
            element={
              <ProtectedRoute role="theater">
                <TheaterDashboard />
              </ProtectedRoute>
            }
          />

          {/* Protected Routes - Admin */}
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
  );
}

export default App;
