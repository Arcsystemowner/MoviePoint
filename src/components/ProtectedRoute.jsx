/**
 * Protected Route Component
 *
 * Purpose:
 * - Guard routes that require authentication
 * - Enforce role-based access control
 * - Redirect unauthorized users
 *
 * Usage:
 * <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
 *   <Route path="/admin" element={<AdminPage />} />
 * </Route>
 *
 * allowedRoles:
 * - Empty array []: Any authenticated user
 * - ['admin']: Only admin users
 * - ['user', 'theater']: User or theater owner
 */

import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  selectIsAuthenticated,
  selectCurrentRole,
} from "../features/authSlice";

const ProtectedRoute = ({ allowedRoles = [] }) => {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const role = useSelector(selectCurrentRole);

  // Not authenticated -> redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Check role if roles are specified
  if (Array.isArray(allowedRoles) && allowedRoles.length > 0) {
    if (!role || !allowedRoles.includes(role)) {
      return <Navigate to="/" replace />;
    }
  }

  // Authorized -> render nested routes
  return <Outlet />;
};

export default ProtectedRoute;
