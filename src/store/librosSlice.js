import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { obtenerGeneros, obtenerLibrosPorGenero } from '../services/graphqlApi.js'

export const cargarGeneros = createAsyncThunk('libros/cargarGeneros', async (_, { rejectWithValue }) => {
  try {
    return await obtenerGeneros()
  } catch (e) {
    return rejectWithValue(e.message)
  }
})

export const cargarLibros = createAsyncThunk('libros/cargarLibros', async (genero, { rejectWithValue }) => {
  try {
    return await obtenerLibrosPorGenero(genero)
  } catch (e) {
    return rejectWithValue(e.message)
  }
})

const librosSlice = createSlice({
  name: 'libros',
  initialState: {
    generos: [],
    generoSeleccionado: null,
    items: [],
    estadoGeneros: 'inactivo',
    estadoLibros: 'inactivo',
    error: null,
  },
  reducers: {
    seleccionarGenero(state, action) {
      state.generoSeleccionado = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(cargarGeneros.pending, (state) => {
        state.estadoGeneros = 'cargando'
        state.error = null
      })
      .addCase(cargarGeneros.fulfilled, (state, action) => {
        state.estadoGeneros = 'listo'
        state.generos = action.payload
        if (!state.generoSeleccionado && action.payload.length > 0) {
          state.generoSeleccionado = action.payload[0]
        }
      })
      .addCase(cargarGeneros.rejected, (state, action) => {
        state.estadoGeneros = 'error'
        state.error = action.payload
      })
      .addCase(cargarLibros.pending, (state) => {
        state.estadoLibros = 'cargando'
        state.error = null
      })
      .addCase(cargarLibros.fulfilled, (state, action) => {
        if (action.meta.arg !== state.generoSeleccionado) return
        state.estadoLibros = 'listo'
        state.items = action.payload
      })
      .addCase(cargarLibros.rejected, (state, action) => {
        state.estadoLibros = 'error'
        state.error = action.payload
      })
  },
})

export const { seleccionarGenero } = librosSlice.actions
export default librosSlice.reducer
