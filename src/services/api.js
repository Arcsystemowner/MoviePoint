/**
 * API Base Configuration
 * 
 * Purpose:
 * - Centralized API configuration
 * - Base URL setup
 * - Common headers
 * - Error handling middleware
 * 
 * Configuration:
 * - Base URL from environment variables
 * - Default timeout
 * - Default headers
 * - Interceptors for auth
 * 
 * Usage:
 * - import api from './services/api'
 * - api.get('/endpoint')
 * - api.post('/endpoint', data)
 * 
 * To modify:
 * - Add interceptors for request/response
 * - Add retry logic
 * - Add loading indicators
 */

/**
 * API Configuration
 * Set base URL from environment or use default
 */
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'

/**
 * Get Authorization Header
 * Retrieves JWT token from localStorage
 * 
 * @returns {Object} Headers object with Authorization if token exists
 */
export const getAuthHeader = () => {
  const token = localStorage.getItem('authToken')
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  }
}

/**
 * Handle API Response
 * Standardizes response handling
 * 
 * @param {Response} response - Fetch API response
 * @returns {Object} Parsed JSON response
 * @throws {Error} If response is not OK
 */
export const handleResponse = async (response) => {
  const data = await response.json()

  if (!response.ok) {
    // Handle 401 Unauthorized
    if (response.status === 401) {
      localStorage.removeItem('authToken')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }

    const error = new Error(data.message || 'API Error')
    error.response = { status: response.status, data }
    throw error
  }

  return data
}

/**
 * Make API Request
 * Generic function to make API calls
 * 
 * @param {string} endpoint - API endpoint (e.g., '/users')
 * @param {Object} options - Fetch options (method, body, headers)
 * @returns {Promise<Object>} Response data
 */
export const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`

  const response = await fetch(url, {
    headers: getAuthHeader(),
    ...options,
  })

  return handleResponse(response)
}

export default {
  API_BASE_URL,
  getAuthHeader,
  handleResponse,
  apiRequest,
}