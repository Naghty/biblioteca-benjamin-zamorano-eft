import { useState } from 'react'
import { formatoFecha } from '../utils/formato.js'
import PortadaLibro from './PortadaLibro.jsx'

export default function TarjetaLibro({ libro }) {
  const [abierto, setAbierto] = useState(false)
  const agotado = libro.copiasDisponibles === 0

  return (
    <article data-testid="tarjeta-libro" className="bg-white rounded-lg shadow p-4 flex flex-col">
      <div className="flex gap-4 mb-3">
        <PortadaLibro libro={libro} />
        <div className="min-w-0">
          <h3 className="text-lg font-bold">{libro.titulo}</h3>
          <p className="text-sm text-slate-600">{libro.autor}</p>
          <p className="text-xs text-slate-500 mb-3">ISBN {libro.isbn}</p>

          <div className="flex flex-wrap gap-2 text-sm">
            <span className="rounded-full bg-amber-100 text-amber-900 px-3 py-1">
              Prestadas: <strong>{libro.copiasPrestadas}</strong>
            </span>
            <span
              className={`rounded-full px-3 py-1 ${
                agotado ? 'bg-red-100 text-red-800' : 'bg-emerald-100 text-emerald-800'
              }`}
            >
              Disponibles: <strong>{libro.copiasDisponibles}</strong>
            </span>
          </div>
        </div>
      </div>

      <button
        onClick={() => setAbierto(!abierto)}
        aria-expanded={abierto}
        className="self-start text-sm font-medium text-indigo-800 hover:underline"
      >
        {abierto ? 'Ocultar prestatarios' : `Ver prestatarios (${libro.prestatarios.length})`}
      </button>

      {abierto && (
        <div className="mt-2 text-sm">
          {libro.prestatarios.length === 0 ? (
            <p className="text-slate-500">Sin copias prestadas actualmente</p>
          ) : (
            <ul className="divide-y divide-slate-200">
              {libro.prestatarios.map((pr) => (
                <li key={`${pr.usuarioId}-${pr.fechaPrestamo}`} className="py-2">
                  <p className="font-medium">{pr.nombre}</p>
                  <p className="text-xs text-slate-500">
                    Prestamo {formatoFecha(pr.fechaPrestamo)} - Devolucion {formatoFecha(pr.fechaDevolucion)}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </article>
  )
}
