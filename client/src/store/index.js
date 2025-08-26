import { configureStore } from '@reduxjs/toolkit'
import auth from './slices/authSlice'
import tmdb from './slices/tmdbSlice'
import savedMovie from './slices/savedMovieSlice'
import ai from './slices/aiSlice'

export default configureStore({
  reducer: { auth, tmdb, savedMovie, ai }
})
