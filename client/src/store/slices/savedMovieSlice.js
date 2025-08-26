import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../libs/api'

export const listSaved = createAsyncThunk('saved/list', async ()=>{
  const { data } = await api.get('/movies')
  return data
})
export const saveMovie = createAsyncThunk('saved/create', async (payload)=>{
  const { data } = await api.post('/movies', payload)
  return data
})
export const removeSaved = createAsyncThunk('saved/remove', async (id)=>{
  await api.delete('/movies/' + id)
  return id
})
export const updateNote = createAsyncThunk('saved/update', async ({id, note})=>{
  const { data } = await api.put('/movies/' + id, { note })
  return data
})

const slice = createSlice({
  name: 'savedMovie',
  initialState: { items: [] },
  reducers: {},
  extraReducers: (b)=>{
    b.addCase(listSaved.fulfilled, (s,a)=>{ s.items = a.payload })
     .addCase(saveMovie.fulfilled, (s,a)=>{ s.items.push(a.payload) })
     .addCase(removeSaved.fulfilled, (s,a)=>{ s.items = s.items.filter(i=>i.id!==a.payload) })
     .addCase(updateNote.fulfilled, (s,a)=>{ const i=s.items.findIndex(x=>x.id===a.payload.id); if(i>-1) s.items[i]=a.payload })
  }
})
export default slice.reducer
