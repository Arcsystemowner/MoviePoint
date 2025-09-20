import { configureStore } from '@reduxjs/toolkit';
import movieReducer from './features/movieSlice';
import authReducer from './features/authSlice';

const store = configureStore({
  reducer: {
    movies: movieReducer,
    auth: authReducer,
  },
});

export default store;
