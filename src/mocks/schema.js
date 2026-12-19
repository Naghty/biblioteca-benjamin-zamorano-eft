import { buildSchema } from 'graphql'
import { libros, usuarios, prestamos } from './data.js'

export const MAXIMO_POR_GENERO = 10

export const schema = buildSchema(`
  type Prestatario {
    usuarioId: ID!
    nombre: String!
    fechaPrestamo: String!
    fechaDevolucion: String!
  }

  type Libro {
    id: ID!
    titulo: String!
    autor: String!
    isbn: String!
    genero: String!
    terminoPortada: String!
    copiasTotales: Int!
    copiasPrestadas: Int!
    copiasDisponibles: Int!
    prestatarios: [Prestatario!]!
  }

  type Query {
    generos: [String!]!
    librosPorGenero(genero: String!): [Libro!]!
  }
`)

export function armarLibro(libro) {
  const prestatarios = prestamos
    .filter((pr) => pr.libroId === libro.id && !pr.devuelto)
    .map((pr) => ({
      usuarioId: pr.usuarioId,
      nombre: usuarios.find((u) => u.id === pr.usuarioId).nombre,
      fechaPrestamo: pr.fechaPrestamo,
      fechaDevolucion: pr.fechaDevolucion,
    }))

  return {
    ...libro,
    copiasPrestadas: prestatarios.length,
    copiasDisponibles: libro.copiasTotales - prestatarios.length,
    prestatarios,
  }
}

export const resolvers = {
  generos: () => [...new Set(libros.map((l) => l.genero))],
  librosPorGenero: ({ genero }) =>
    libros
      .filter((l) => l.genero === genero)
      .slice(0, MAXIMO_POR_GENERO)
      .map(armarLibro),
}
