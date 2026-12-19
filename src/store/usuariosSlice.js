import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { obtenerUsuarios } from '../services/restApi.js'

export const cargarUsuarios = createAsyncThunk('usuarios/cargar', async (_, { rejectWithValue }) => {
  try {
    return await obtenerUsuarios()
  } catch (e) {
    return rejectWithValue(e.message)
  }
})

const usuariosSlice = createSlice({
  name: 'usuarios',
  initialState: { items: [], estado: 'inactivo', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(cargarUsuarios.pending, (state) => {
        state.estado = 'cargando'
        state.error = null
      })
      .addCase(cargarUsuarios.fulfilled, (state, action) => {
        state.estado = 'listo'
        state.items = action.payload
      })
      .addCase(cargarUsuarios.rejected, (state, action) => {
        state.estado = 'error'
        state.error = action.payload
      })
  },
})

export default usuariosSlice.reducer
