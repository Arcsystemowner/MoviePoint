/**
 * Auth Slice
 * 
 * Redux state management for authentication
 * Stores user info, token, role, and auth status
 * 
 * State:
 * {
 *   user: Object | null,
 *   role: string | null,
 *   token: string | null,
 *   isAuthenticated: boolean,
 *   loading: boolean,
 *   error: string | null
 * }
 */

import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  user: null,
  role: null,
  token: null,
  isAuthenticated: false,
  loading: false,
  error: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    /**
     * SET CREDENTIALS
     * Called after successful login/register
     */
    setCredentials: (state, action) => {
      const { user, token, role } = action.payload
      state.user = user
      state.token = token
      state.role = role || user?.role
      state.isAuthenticated = true
      state.error = null
      state.loading = false
    },

    /**
     * LOGOUT
     * Clear all auth data
     */
    logout: (state) => {
      state.user = null
      state.token = null
      state.role = null
      state.isAuthenticated = false
      state.error = null
    },

    /**
     * UPDATE PROFILE
     * Merge updated user data
     */
    updateProfile: (state, action) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload }
      }
      state.error = null
    },

    /**
     * SET LOADING
     */
    setLoading: (state, action) => {
      state.loading = action.payload
    },

    /**
     * SET ERROR
     */
    setError: (state, action) => {
      state.error = action.payload
      state.loading = false
    },

    /**
     * CLEAR ERROR
     */
    clearError: (state) => {
      state.error = null
    },
  },
})

export const {
  setCredentials,
  logout,
  updateProfile,
  setLoading,
  setError,
  clearError,
} = authSlice.actions

export default authSlice.reducer

// Selectors
export const selectCurrentUser = (state) => state.auth.user
export const selectCurrentToken = (state) => state.auth.token
export const selectCurrentRole = (state) => state.auth.role
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated
export const selectAuthLoading = (state) => state.auth.loading
export const selectAuthError = (state) => state.auth.error
