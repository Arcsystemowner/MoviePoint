/**
 * Redux Store Configuration
 * 
 * Purpose:
 * - Configure Redux store using Redux Toolkit
 * - Combine all slices (auth, movies, etc.)
 * - Enable Redux DevTools for debugging
 * 
 * Slices included:
 * - auth: User authentication state
 * - movies: Movie listing and details state
 * 
 * Usage:
 * - import store from './store.js'
 * - Wrap app with <Provider store={store}>
 * - Access state with useSelector hook
 * - Dispatch actions with useDispatch hook
 * 
 * To add new slice:
 * 1. Create new slice file: features/newSlice.js
 * 2. Import it here
 * 3. Add to reducer object in configureStore
 */

import { configureStore } from '@reduxjs/toolkit'
import authReducer from './features/authSlice'
import movieReducer from './features/movieSlice'

/**
 * Redux Store
 * Combines all reducers and configures the store
 */
const store = configureStore({
  reducer: {
    auth: authReducer,
    movies: movieReducer,
  },
  // Redux DevTools will be enabled in development
  devTools: process.env.NODE_ENV !== 'production',
})

export default store
