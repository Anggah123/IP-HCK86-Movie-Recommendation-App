import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../libs/api'

export const googleLogin = createAsyncThunk('auth/googleLogin', async (idToken) => {
  const { data } = await api.post('/auth/google', { idToken })
  localStorage.setItem('access_token', data.access_token)
  return data.access_token
})

const slice = createSlice({
  name: 'auth',
  initialState: { accessToken: localStorage.getItem('access_token') || null },
  reducers: {
    logout(state){
      localStorage.removeItem('access_token')
      state.accessToken = null
    }
  },
  extraReducers: (b)=>{
    b.addCase(googleLogin.fulfilled, (state, action)=>{
      state.accessToken = action.payload
    })
  }
})
export const { logout } = slice.actions
export default slice.reducer
