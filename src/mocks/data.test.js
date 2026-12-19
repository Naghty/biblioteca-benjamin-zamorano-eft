import { libros, usuarios, prestamos } from './data.js'
import { armarLibro, resolvers, MAXIMO_POR_GENERO } from './schema.js'

describe('datos mock', () => {
  test('los isbn son unicos', () => {
    const isbns = new Set(libros.map((l) => l.isbn))
    expect(isbns.size).toBe(libros.length)
  })

  test('ningun libro tiene mas copias prestadas que copias totales', () => {
    libros.forEach((libro) => {
      const armado = armarLibro(libro)
      expect(armado.copiasPrestadas).toBeLessThanOrEqual(libro.copiasTotales)
      expect(armado.copiasDisponibles).toBe(libro.copiasTotales - armado.copiasPrestadas)
    })
  })

  test('todos los prestamos apuntan a usuarios y libros existentes', () => {
    prestamos.forEach((p) => {
      expect(usuarios.some((u) => u.id === p.usuarioId)).toBe(true)
      expect(libros.some((l) => l.id === p.libroId)).toBe(true)
    })
  })

  test('existe un genero con mas de 10 libros y el resolver entrega solo 10', () => {
    const novelas = libros.filter((l) => l.genero === 'Novela')
    expect(novelas.length).toBeGreaterThan(MAXIMO_POR_GENERO)
    expect(resolvers.librosPorGenero({ genero: 'Novela' })).toHaveLength(MAXIMO_POR_GENERO)
  })

  test('el resolver de generos entrega los generos sin repetir', () => {
    const generos = resolvers.generos()
    expect(generos).toEqual(['Novela', 'Ciencia ficcion', 'Fantasia', 'Historia', 'Misterio', 'Poesia'])
  })
})
