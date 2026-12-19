import { http, HttpResponse } from 'msw'
import { server } from '../mocks/server.js'
import { obtenerUsuarios } from './restApi.js'

describe('restApi', () => {
  test('obtenerUsuarios devuelve usuarios con sus prestamos', async () => {
    const usuarios = await obtenerUsuarios()
    expect(usuarios).toHaveLength(8)
    const camila = usuarios[0]
    expect(camila.nombre).toBe('Camila Rojas')
    expect(camila.prestamos[0].libro).toEqual(
      expect.objectContaining({ titulo: 'Cien anos de soledad', autor: 'Gabriel Garcia Marquez' })
    )
    expect(camila.prestamos[0]).toEqual(
      expect.objectContaining({ fechaPrestamo: '2026-11-20', fechaDevolucion: '2026-12-04', devuelto: true })
    )
  })

  test('obtenerUsuarios falla si el servidor responde con error', async () => {
    server.use(http.get('*/api/usuarios', () => new HttpResponse(null, { status: 500 })))
    await expect(obtenerUsuarios()).rejects.toThrow('No se pudieron cargar los usuarios')
  })
})
