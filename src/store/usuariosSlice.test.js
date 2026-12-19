import { http, HttpResponse } from 'msw'
import { server } from '../mocks/server.js'
import { crearStore } from './store.js'
import { cargarUsuarios } from './usuariosSlice.js'

describe('usuariosSlice', () => {
  test('el estado inicial esta inactivo y vacio', () => {
    const store = crearStore()
    expect(store.getState().usuarios).toEqual({ items: [], estado: 'inactivo', error: null })
  })

  test('cargarUsuarios guarda los usuarios al terminar', async () => {
    const store = crearStore()
    const promesa = store.dispatch(cargarUsuarios())
    expect(store.getState().usuarios.estado).toBe('cargando')
    await promesa
    const { estado, items } = store.getState().usuarios
    expect(estado).toBe('listo')
    expect(items).toHaveLength(8)
  })

  test('cargarUsuarios guarda el error si la API falla', async () => {
    server.use(http.get('*/api/usuarios', () => new HttpResponse(null, { status: 500 })))
    const store = crearStore()
    await store.dispatch(cargarUsuarios())
    const { estado, error } = store.getState().usuarios
    expect(estado).toBe('error')
    expect(error).toBe('No se pudieron cargar los usuarios')
  })
})
