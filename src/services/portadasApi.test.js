import { http, HttpResponse } from 'msw'
import { server } from '../mocks/server.js'
import { obtenerUrlPortada } from './portadasApi.js'

describe('portadasApi', () => {
  test('devuelve la url de la portada cuando Open Library encuentra el libro', async () => {
    await expect(obtenerUrlPortada('termino con portada')).resolves.toBe(
      'https://covers.openlibrary.org/b/id/12345-M.jpg'
    )
  })

  test('devuelve null cuando no hay resultados', async () => {
    server.use(http.get('https://openlibrary.org/search.json', () => HttpResponse.json({ docs: [] })))
    await expect(obtenerUrlPortada('termino sin resultados')).resolves.toBeNull()
  })

  test('devuelve null cuando el servicio responde con error', async () => {
    server.use(http.get('https://openlibrary.org/search.json', () => new HttpResponse(null, { status: 500 })))
    await expect(obtenerUrlPortada('termino con error')).resolves.toBeNull()
  })

  test('devuelve null cuando falla la red', async () => {
    server.use(http.get('https://openlibrary.org/search.json', () => HttpResponse.error()))
    await expect(obtenerUrlPortada('termino sin red')).resolves.toBeNull()
  })

  test('reutiliza el resultado guardado para el mismo termino', async () => {
    const primera = await obtenerUrlPortada('termino repetido')
    server.use(http.get('https://openlibrary.org/search.json', () => HttpResponse.json({ docs: [] })))
    await expect(obtenerUrlPortada('termino repetido')).resolves.toBe(primera)
  })
})
