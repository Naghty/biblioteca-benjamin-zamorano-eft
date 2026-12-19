import { http, HttpResponse } from 'msw'
import { server } from '../mocks/server.js'
import { crearStore } from './store.js'
import librosReducer, { cargarGeneros, cargarLibros, seleccionarGenero } from './librosSlice.js'

describe('librosSlice', () => {
  test('cargarGeneros guarda los generos y selecciona el primero', async () => {
    const store = crearStore()
    const promesa = store.dispatch(cargarGeneros())
    expect(store.getState().libros.estadoGeneros).toBe('cargando')
    await promesa
    const { generos, generoSeleccionado, estadoGeneros } = store.getState().libros
    expect(estadoGeneros).toBe('listo')
    expect(generos).toHaveLength(6)
    expect(generoSeleccionado).toBe('Novela')
  })

  test('cargarGeneros no cambia el genero si ya hay uno seleccionado', async () => {
    const store = crearStore()
    store.dispatch(seleccionarGenero('Poesia'))
    await store.dispatch(cargarGeneros())
    expect(store.getState().libros.generoSeleccionado).toBe('Poesia')
  })

  test('cargarGeneros guarda el error si la API falla', async () => {
    server.use(http.post('*/graphql', () => new HttpResponse(null, { status: 500 })))
    const store = crearStore()
    await store.dispatch(cargarGeneros())
    expect(store.getState().libros.estadoGeneros).toBe('error')
    expect(store.getState().libros.error).toBe('No se pudo consultar el catalogo')
  })

  test('cargarGeneros no selecciona nada si no hay generos', () => {
    const estado = librosReducer(undefined, { type: cargarGeneros.fulfilled.type, payload: [] })
    expect(estado.generoSeleccionado).toBeNull()
  })

  test('cargarLibros guarda los libros del genero seleccionado', async () => {
    const store = crearStore()
    store.dispatch(seleccionarGenero('Poesia'))
    const promesa = store.dispatch(cargarLibros('Poesia'))
    expect(store.getState().libros.estadoLibros).toBe('cargando')
    await promesa
    const { items, estadoLibros } = store.getState().libros
    expect(estadoLibros).toBe('listo')
    expect(items).toHaveLength(4)
  })

  test('cargarLibros ignora respuestas de un genero que ya no esta seleccionado', async () => {
    const store = crearStore()
    store.dispatch(seleccionarGenero('Poesia'))
    await store.dispatch(cargarLibros('Novela'))
    expect(store.getState().libros.items).toEqual([])
  })

  test('cargarLibros guarda el error si la API falla', async () => {
    server.use(http.post('*/graphql', () => HttpResponse.json({ errors: [{ message: 'Fallo' }] })))
    const store = crearStore()
    store.dispatch(seleccionarGenero('Novela'))
    await store.dispatch(cargarLibros('Novela'))
    expect(store.getState().libros.estadoLibros).toBe('error')
    expect(store.getState().libros.error).toBe('Fallo')
  })
})
