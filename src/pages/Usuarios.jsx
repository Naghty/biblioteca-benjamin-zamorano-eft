import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { cargarUsuarios } from '../store/usuariosSlice.js'
import TarjetaUsuario from '../components/TarjetaUsuario.jsx'
import Cargando from '../components/Cargando.jsx'
import MensajeError from '../components/MensajeError.jsx'

export default function Usuarios() {
  const dispatch = useDispatch()
  const { items, estado, error } = useSelector((s) => s.usuarios)

  useEffect(() => {
    dispatch(cargarUsuarios())
  }, [dispatch])

  return (
    <section>
      <h1 className="text-2xl font-bold mb-6">Usuarios y libros prestados</h1>

      {estado === 'cargando' && <Cargando texto="Cargando usuarios..." />}
      {estado === 'error' && <MensajeError mensaje={error} />}

      {estado === 'listo' && (
        <div className="space-y-4">
          {items.map((u) => (
            <TarjetaUsuario key={u.id} usuario={u} />
          ))}
        </div>
      )}
    </section>
  )
}
