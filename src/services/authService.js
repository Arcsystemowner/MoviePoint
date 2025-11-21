/**
 * Auth Service
 * 
 * Purpose:
 * - Centralized authentication API calls
 * - Handle user registration, login, logout
 * - Handle password reset flow
 * - Manage JWT tokens
 * 
 * Features:
 * - User registration with role selection
 * - Email/password login
 * - Password reset via email
 * - Token management
 * - Error handling
 * 
 * Integration:
 * - Works with Redux auth slice
 * - Stores token in localStorage
 * - Uses apiRequest for API calls
 * 
 * Usage:
 * import { login, register, logout } from './services/authService'
 * const response = await login({ email, password })
 */

import { apiRequest, API_BASE_URL } from './api'

/**
 * USER REGISTRATION
 * 
 * @param {Object} userData - { email, password, fullName, role }
 * @returns {Promise<Object>} - { token, user, message }
 */
export const register = async (userData) => {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Registration failed')
  }

  // Store token
  if (data.token) {
    localStorage.setItem('authToken', data.token)
  }

  // Store user
  if (data.user) {
    localStorage.setItem('user', JSON.stringify(data.user))
  }

  return data
}

/**
 * USER LOGIN
 * 
 * @param {Object} credentials - { email, password }
 * @returns {Promise<Object>} - { token, user, message }
 */
export const login = async (credentials) => {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Login failed')
  }

  // Store token
  if (data.token) {
    localStorage.setItem('authToken', data.token)
  }

  // Store user
  if (data.user) {
    localStorage.setItem('user', JSON.stringify(data.user))
  }

  return data
}

/**
 * USER LOGOUT
 * Clear stored credentials
 */
export const logout = () => {
  localStorage.removeItem('authToken')
  localStorage.removeItem('user')
}

/**
 * REQUEST PASSWORD RESET
 * 
 * @param {Object} data - { email }
 * @returns {Promise<Object>} - { message }
 */
export const requestPasswordReset = async (data) => {
  return apiRequest('/auth/forgot-password', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

/**
 * VERIFY RESET TOKEN
 * 
 * @param {Object} data - { email, token }
 * @returns {Promise<Object>} - { message }
 */
export const verifyResetToken = async (data) => {
  return apiRequest('/auth/verify-reset-token', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

/**
 * RESET PASSWORD
 * 
 * @param {Object} data - { email, newPassword, token }
 * @returns {Promise<Object>} - { message }
 */
export const resetPassword = async (data) => {
  return apiRequest('/auth/reset-password', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

/**
 * GET CURRENT USER
 * 
 * @returns {Promise<Object>} - User object
 */
export const getCurrentUser = async () => {
  return apiRequest('/auth/me', {
    method: 'GET',
  })
}

/**
 * UPDATE USER PROFILE
 * 
 * @param {Object} userData - Updated user fields
 * @returns {Promise<Object>} - Updated user object
 */
export const updateProfile = async (userData) => {
  const response = await apiRequest('/auth/profile', {
    method: 'PUT',
    body: JSON.stringify(userData),
  })

  // Update stored user
  if (response.user) {
    localStorage.setItem('user', JSON.stringify(response.user))
  }

  return response
}

export default {
  register,
  login,
  logout,
  requestPasswordReset,
  verifyResetToken,
  resetPassword,
  getCurrentUser,
  updateProfile,
}