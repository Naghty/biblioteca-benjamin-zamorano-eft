import { formatoFecha } from '../utils/formato.js'

export default function TarjetaUsuario({ usuario }) {
  const pendientes = usuario.prestamos.filter((p) => !p.devuelto).length

  return (
    <article data-testid="tarjeta-usuario" className="bg-white rounded-lg shadow p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
        <div>
          <h3 className="text-lg font-bold">{usuario.nombre}</h3>
          <p className="text-sm text-slate-500">{usuario.email}</p>
        </div>
        <span className="text-sm rounded-full bg-indigo-100 text-indigo-900 px-3 py-1">
          Libros por devolver: <strong>{pendientes}</strong>
        </span>
      </div>

      {usuario.prestamos.length === 0 ? (
        <p className="text-sm text-slate-500">Este usuario no tiene prestamos</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100">
              <tr>
                <th className="px-3 py-2">Titulo</th>
                <th className="px-3 py-2">Autor</th>
                <th className="px-3 py-2">ISBN</th>
                <th className="px-3 py-2">Prestamo</th>
                <th className="px-3 py-2">Devolucion</th>
                <th className="px-3 py-2">Estado</th>
              </tr>
            </thead>
            <tbody>
              {usuario.prestamos.map((p) => (
                <tr key={p.id} className="border-t border-slate-200">
                  <td className="px-3 py-2 font-medium">{p.libro.titulo}</td>
                  <td className="px-3 py-2">{p.libro.autor}</td>
                  <td className="px-3 py-2">{p.libro.isbn}</td>
                  <td className="px-3 py-2">{formatoFecha(p.fechaPrestamo)}</td>
                  <td className="px-3 py-2">{formatoFecha(p.fechaDevolucion)}</td>
                  <td className="px-3 py-2">
                    <span className={p.devuelto ? 'text-emerald-700' : 'text-amber-700 font-semibold'}>
                      {p.devuelto ? 'Devuelto' : 'Pendiente'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </article>
  )
}
