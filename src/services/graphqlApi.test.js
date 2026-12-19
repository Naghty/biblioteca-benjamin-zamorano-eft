import { http, HttpResponse } from 'msw'
import { server } from '../mocks/server.js'
import { obtenerGeneros, obtenerLibrosPorGenero } from './graphqlApi.js'

describe('graphqlApi', () => {
  test('obtenerGeneros devuelve los generos disponibles', async () => {
    const generos = await obtenerGeneros()
    expect(generos).toContain('Novela')
    expect(generos).toHaveLength(6)
  })

  test('obtenerLibrosPorGenero devuelve maximo 10 libros', async () => {
    const libros = await obtenerLibrosPorGenero('Novela')
    expect(libros).toHaveLength(10)
  })

  test('cada libro incluye detalles, copias y prestatarios', async () => {
    const libros = await obtenerLibrosPorGenero('Novela')
    const primero = libros[0]
    expect(primero).toEqual(
      expect.objectContaining({
        titulo: 'Cien anos de soledad',
        autor: 'Gabriel Garcia Marquez',
        copiasPrestadas: 2,
      })
    )
    expect(primero.copiasDisponibles).toBe(primero.copiasTotales - 2)
    expect(primero.prestatarios.map((p) => p.nombre)).toEqual(['Valentina Munoz', 'Tomas Herrera'])
  })

  test('un genero inexistente devuelve una lista vacia', async () => {
    await expect(obtenerLibrosPorGenero('Cocina')).resolves.toEqual([])
  })

  test('falla si el servidor responde con error', async () => {
    server.use(http.post('*/graphql', () => new HttpResponse(null, { status: 500 })))
    await expect(obtenerGeneros()).rejects.toThrow('No se pudo consultar el catalogo')
  })

  test('falla si GraphQL devuelve errores', async () => {
    server.use(http.post('*/graphql', () => HttpResponse.json({ errors: [{ message: 'Consulta invalida' }] })))
    await expect(obtenerLibrosPorGenero('Novela')).rejects.toThrow('Consulta invalida')
  })
})
