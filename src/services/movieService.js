/**
 * Movie Service
 * 
 * Purpose:
 * - Centralized movie API calls
 * - Handle movie listing, search, filtering
 * - Handle movie details and reviews
 * - Handle voting system
 * 
 * Features:
 * - Get all movies with pagination
 * - Search movies by title
 * - Filter by genre, rating
 * - Get movie details
 * - Get movie reviews
 * - Vote for movies
 * 
 * Integration:
 * - Uses React Query for caching
 * - Works with Redux movie slice
 * - Uses apiRequest for API calls
 * 
 * Usage:
 * import { getMovies, getMovieDetails } from './services/movieService'
 * const movies = await getMovies({ page: 1, limit: 10 })
 */

import { apiRequest } from './api'

/**
 * GET ALL MOVIES
 * 
 * @param {Object} params - Query parameters
 * @param {number} params.page - Page number (default: 1)
 * @param {number} params.limit - Items per page (default: 10)
 * @param {string} params.search - Search query
 * @param {string} params.genre - Filter by genre
 * @param {string} params.region - Filter by region
 * @returns {Promise<Object>} - { movies, total, page, limit }
 */
export const getMovies = async (params = {}) => {
  const queryString = new URLSearchParams(params).toString()
  return apiRequest(`/movies?${queryString}`, { method: 'GET' })
}

/**
 * GET MOVIE DETAILS
 * 
 * @param {string|number} movieId - Movie ID
 * @returns {Promise<Object>} - Movie object with details
 */
export const getMovieDetails = async (movieId) => {
  return apiRequest(`/movies/${movieId}`, { method: 'GET' })
}

/**
 * GET MOVIE REVIEWS
 * 
 * @param {string|number} movieId - Movie ID
 * @param {Object} params - Pagination params
 * @returns {Promise<Object>} - { reviews, total }
 */
export const getMovieReviews = async (movieId, params = {}) => {
  const queryString = new URLSearchParams(params).toString()
  return apiRequest(`/movies/${movieId}/reviews?${queryString}`, { method: 'GET' })
}

/**
 * ADD MOVIE REVIEW
 * 
 * @param {string|number} movieId - Movie ID
 * @param {Object} reviewData - { rating, comment }
 * @returns {Promise<Object>} - Created review
 */
export const addMovieReview = async (movieId, reviewData) => {
  return apiRequest(`/movies/${movieId}/reviews`, {
    method: 'POST',
    body: JSON.stringify(reviewData),
  })
}

/**
 * VOTE FOR MOVIE
 * 
 * @param {string|number} movieId - Movie ID
 * @param {Object} voteData - { cinemaHallId, region }
 * @returns {Promise<Object>} - Vote confirmation
 */
export const voteForMovie = async (movieId, voteData) => {
  return apiRequest(`/movies/${movieId}/vote`, {
    method: 'POST',
    body: JSON.stringify(voteData),
  })
}

/**
 * REQUEST MOVIE FOR REGION
 * 
 * @param {Object} requestData - { movieId, region, cinemaHallId }
 * @returns {Promise<Object>} - Request confirmation
 */
export const requestMovieForRegion = async (requestData) => {
  return apiRequest('/movies/requests', {
    method: 'POST',
    body: JSON.stringify(requestData),
  })
}

/**
 * GET MOVIE VOTES
 * 
 * @param {string|number} movieId - Movie ID
 * @returns {Promise<Object>} - { votes, status }
 */
export const getMovieVotes = async (movieId) => {
  return apiRequest(`/movies/${movieId}/votes`, { method: 'GET' })
}

/**
 * SEARCH MOVIES
 * 
 * @param {string} query - Search query
 * @returns {Promise<Object>} - { results }
 */
export const searchMovies = async (query) => {
  return getMovies({ search: query })
}

export default {
  getMovies,
  getMovieDetails,
  getMovieReviews,
  addMovieReview,
  voteForMovie,
  requestMovieForRegion,
  getMovieVotes,
  searchMovies,
}