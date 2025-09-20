import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  movies: [],
  votes: {},
  theaters: [],
  bookings: []
};

const movieSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {
    setMovies: (state, action) => {
      state.movies = action.payload;
    },
    addVote: (state, action) => {
      const { movieId, region } = action.payload;
      if (!state.votes[region]) {
        state.votes[region] = {};
      }
      if (!state.votes[region][movieId]) {
        state.votes[region][movieId] = 0;
      }
      state.votes[region][movieId]++;
    },
    addBooking: (state, action) => {
      state.bookings.push(action.payload);
    }
  }
});

export const { setMovies, addVote, addBooking } = movieSlice.actions;
export default movieSlice.reducer;
