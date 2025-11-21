/**
 * Movie Slice
 * 
 * Redux state management for movies
 * Stores movie list, filters, search results
 * 
 * State:
 * {
 *   movies: Array,
 *   selectedMovie: Object | null,
 *   filters: Object,
 *   loading: boolean,
 *   error: string | null
 * }
 */

import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  movies: [],
  selectedMovie: null,
  filters: {
    search: '',
    genre: '',
    region: '',
    page: 1,
    limit: 10,
  },
  total: 0,
  loading: false,
  error: null,
}

const movieSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {
    /**
     * SET MOVIES
     */
    setMovies: (state, action) => {
      state.movies = action.payload.movies || []
      state.total = action.payload.total || 0
      state.loading = false
      state.error = null
    },

    /**
     * SET SELECTED MOVIE
     */
    setSelectedMovie: (state, action) => {
      state.selectedMovie = action.payload
    },

    /**
     * SET FILTERS
     */
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload }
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
  setMovies,
  setSelectedMovie,
  setFilters,
  setLoading,
  setError,
  clearError,
} = movieSlice.actions

export default movieSlice.reducer

// Selectors
export const selectAllMovies = (state) => state.movies.movies
export const selectSelectedMovie = (state) => state.movies.selectedMovie
export const selectMovieFilters = (state) => state.movies.filters
export const selectMovieLoading = (state) => state.movies.loading
export const selectMovieError = (state) => state.movies.error
export const selectMovieTotal = (state) => state.movies.total
