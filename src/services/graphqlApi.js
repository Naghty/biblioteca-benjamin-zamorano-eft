import { API_URL } from '../config.js'

const CONSULTA_GENEROS = `
  query Generos {
    generos
  }
`

const CONSULTA_LIBROS = `
  query LibrosPorGenero($genero: String!) {
    librosPorGenero(genero: $genero) {
      id
      titulo
      autor
      isbn
      genero
      terminoPortada
      copiasTotales
      copiasPrestadas
      copiasDisponibles
      prestatarios {
        usuarioId
        nombre
        fechaPrestamo
        fechaDevolucion
      }
    }
  }
`

async function consultar(query, variables) {
  const respuesta = await fetch(`${API_URL}graphql`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  })
  if (!respuesta.ok) throw new Error('No se pudo consultar el catalogo')
  const { data, errors } = await respuesta.json()
  if (errors) throw new Error(errors[0].message)
  return data
}

export async function obtenerGeneros() {
  const data = await consultar(CONSULTA_GENEROS)
  return data.generos
}

export async function obtenerLibrosPorGenero(genero) {
  const data = await consultar(CONSULTA_LIBROS, { genero })
  return data.librosPorGenero
}
