import { useEffect, useState } from 'react'
import { obtenerUrlPortada } from '../services/portadasApi.js'

export default function PortadaLibro({ libro }) {
  const [url, setUrl] = useState(null)
  const [fallo, setFallo] = useState(false)

  useEffect(() => {
    let activo = true
    setUrl(null)
    setFallo(false)
    if (libro.terminoPortada) {
      obtenerUrlPortada(libro.terminoPortada).then((resultado) => {
        if (activo) setUrl(resultado)
      })
    }
    return () => {
      activo = false
    }
  }, [libro.terminoPortada])

  return (
    <div
      data-testid="portada-libro"
      className="w-24 h-36 shrink-0 rounded-md overflow-hidden shadow bg-slate-200"
    >
      {url && !fallo ? (
        <img
          src={url}
          alt={`Portada de ${libro.titulo}`}
          loading="lazy"
          onError={() => setFallo(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div
          data-testid="portada-respaldo"
          className="h-full w-full bg-gradient-to-br from-indigo-700 to-indigo-950 text-amber-100 flex items-center justify-center p-2 text-center text-xs font-semibold"
        >
          {libro.titulo}
        </div>
      )}
    </div>
  )
}
