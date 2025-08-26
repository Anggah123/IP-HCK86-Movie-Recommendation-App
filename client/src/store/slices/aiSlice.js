import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../libs/api'

export const getRecommendations = createAsyncThunk('ai/reco', async (pref)=>{
  const { data } = await api.post('/ai/recommendations', pref)
  return data.recommendations || []
})

const slice = createSlice({
  name: 'ai',
  initialState: { list: [], loading: false },
  reducers: {},
  extraReducers: (b)=>{
    b.addCase(getRecommendations.pending, (s)=>{s.loading=true})
     .addCase(getRecommendations.fulfilled, (s,a)=>{s.loading=false; s.list=a.payload})
  }
})
export default slice.reducer
