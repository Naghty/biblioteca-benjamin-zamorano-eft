import { http, HttpResponse, delay } from 'msw'
import { graphql } from 'graphql'
import { libros, usuarios, prestamos } from './data.js'
import { schema, resolvers } from './schema.js'

const espera = (ms) => delay(typeof jest === 'undefined' ? ms : 0)

export function armarUsuario(usuario) {
  return {
    ...usuario,
    prestamos: prestamos
      .filter((pr) => pr.usuarioId === usuario.id)
      .map((pr) => {
        const libro = libros.find((l) => l.id === pr.libroId)
        return {
          id: pr.id,
          libro: { titulo: libro.titulo, autor: libro.autor, isbn: libro.isbn },
          fechaPrestamo: pr.fechaPrestamo,
          fechaDevolucion: pr.fechaDevolucion,
          devuelto: pr.devuelto,
        }
      }),
  }
}

export const handlers = [
  http.get('*/api/usuarios', async () => {
    await espera(500)
    return HttpResponse.json(usuarios.map(armarUsuario))
  }),

  http.post('*/graphql', async ({ request }) => {
    await espera(500)
    const { query, variables } = await request.json()
    const resultado = await graphql({
      schema,
      source: query,
      rootValue: resolvers,
      variableValues: variables,
    })
    return HttpResponse.json(resultado)
  }),
]
