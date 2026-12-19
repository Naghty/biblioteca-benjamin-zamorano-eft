import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { cargarGeneros, cargarLibros, seleccionarGenero } from '../store/librosSlice.js'
import SelectorGenero from '../components/SelectorGenero.jsx'
import TarjetaLibro from '../components/TarjetaLibro.jsx'
import Cargando from '../components/Cargando.jsx'
import MensajeError from '../components/MensajeError.jsx'

export default function Libros() {
  const dispatch = useDispatch()
  const { generos, generoSeleccionado, items, estadoGeneros, estadoLibros, error } = useSelector(
    (estado) => estado.libros
  )

  useEffect(() => {
    dispatch(cargarGeneros())
  }, [dispatch])

  useEffect(() => {
    if (generoSeleccionado) dispatch(cargarLibros(generoSeleccionado))
  }, [dispatch, generoSeleccionado])

  const cargando = estadoGeneros === 'cargando' || estadoLibros === 'cargando'
  const hayError = estadoGeneros === 'error' || estadoLibros === 'error'

  return (
    <section>
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold">Catalogo de libros</h1>
          {generoSeleccionado && estadoLibros === 'listo' && (
            <p className="text-sm text-slate-600">
              Mostrando {items.length} libros de {generoSeleccionado} (maximo 10 por genero)
            </p>
          )}
        </div>
        <SelectorGenero
          generos={generos}
          valor={generoSeleccionado}
          onCambiar={(genero) => dispatch(seleccionarGenero(genero))}
        />
      </div>

      {cargando && <Cargando texto="Cargando catalogo..." />}
      {hayError && <MensajeError mensaje={error} />}

      {estadoLibros === 'listo' && items.length === 0 && (
        <p className="text-center text-slate-500 py-10">No hay libros en este genero</p>
      )}

      {!cargando && !hayError && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((libro) => (
            <TarjetaLibro key={libro.id} libro={libro} />
          ))}
        </div>
      )}
    </section>
  )
}
