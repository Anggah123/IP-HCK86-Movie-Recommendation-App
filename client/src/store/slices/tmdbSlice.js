import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../libs/api'

export const fetchPopular = createAsyncThunk('tmdb/popular', async (page=1)=>{
  const { data } = await api.get('/tmdb/popular?page=' + page)
  return data.results || []
})
export const searchMovie = createAsyncThunk('tmdb/search', async (q)=>{
  const { data } = await api.get('/tmdb/search?query=' + encodeURIComponent(q))
  return data.results || []
})

const slice = createSlice({
  name: 'tmdb',
  initialState: { results: [], loading: false },
  reducers: {},
  extraReducers: (b)=>{
    b.addCase(fetchPopular.pending, (s)=>{s.loading=true})
     .addCase(fetchPopular.fulfilled, (s,a)=>{s.loading=false; s.results=a.payload})
     .addCase(searchMovie.pending, (s)=>{s.loading=true})
     .addCase(searchMovie.fulfilled, (s,a)=>{s.loading=false; s.results=a.payload})
  }
})
export default slice.reducer
