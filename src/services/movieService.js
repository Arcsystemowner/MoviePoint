import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from './api';

// Query keys
export const QUERY_KEYS = {
  MOVIES: 'movies',
  MOVIE: 'movie',
  SHOWS: 'shows',
  BOOKINGS: 'bookings',
};

// Movie queries
export const useMovies = (filters) => {
  return useQuery({
    queryKey: [QUERY_KEYS.MOVIES, filters],
    queryFn: () => api.get('/movies', { params: filters }),
  });
};

export const useMovie = (movieId) => {
  return useQuery({
    queryKey: [QUERY_KEYS.MOVIE, movieId],
    queryFn: () => api.get(`/movies/${movieId}`),
    enabled: !!movieId,
  });
};

// Show queries
export const useShows = (movieId) => {
  return useQuery({
    queryKey: [QUERY_KEYS.SHOWS, movieId],
    queryFn: () => api.get(`/movies/${movieId}/shows`),
    enabled: !!movieId,
  });
};

// Booking mutations
export const useCreateBooking = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (bookingData) => api.post('/bookings', bookingData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.BOOKINGS] });
    },
  });
};

// Movie voting mutations
export const useVoteMovie = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ movieId, vote }) => api.post(`/movies/${movieId}/vote`, { vote }),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ 
        queryKey: [QUERY_KEYS.MOVIE, variables.movieId] 
      });
    },
  });
};

// Movie request mutations
export const useRequestMovie = () => {
  return useMutation({
    mutationFn: (movieData) => api.post('/movie-requests', movieData),
  });
};

// User bookings
export const useUserBookings = (userId) => {
  return useQuery({
    queryKey: [QUERY_KEYS.BOOKINGS, userId],
    queryFn: () => api.get(`/users/${userId}/bookings`),
    enabled: !!userId,
  });
};