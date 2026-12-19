const cache = new Map()

export function obtenerUrlPortada(termino) {
  if (!cache.has(termino)) {
    const consulta = encodeURIComponent(termino)
    const promesa = fetch(`https://openlibrary.org/search.json?q=${consulta}&limit=1&fields=cover_i`)
      .then((respuesta) => (respuesta.ok ? respuesta.json() : null))
      .then((json) => {
        const idPortada = json?.docs?.[0]?.cover_i
        return idPortada ? `https://covers.openlibrary.org/b/id/${idPortada}-M.jpg` : null
      })
      .catch(() => null)
    cache.set(termino, promesa)
  }
  return cache.get(termino)
}
