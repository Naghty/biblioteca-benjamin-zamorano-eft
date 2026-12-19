import { configureStore } from '@reduxjs/toolkit'
import usuariosReducer from './usuariosSlice.js'
import librosReducer from './librosSlice.js'

export const crearStore = (preloadedState) =>
  configureStore({
    reducer: { usuarios: usuariosReducer, libros: librosReducer },
    preloadedState,
  })
