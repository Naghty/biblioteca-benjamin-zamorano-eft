export default function SelectorGenero({ generos, valor, onCambiar }) {
  return (
    <div>
      <label htmlFor="genero" className="block text-sm font-medium mb-1">
        Filtrar por genero literario
      </label>
      <select
        id="genero"
        value={valor ?? ''}
        onChange={(e) => onCambiar(e.target.value)}
        className="w-full sm:w-64 rounded-md border border-slate-300 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      >
        {generos.map((g) => (
          <option key={g} value={g}>
            {g}
          </option>
        ))}
      </select>
    </div>
  )
}
