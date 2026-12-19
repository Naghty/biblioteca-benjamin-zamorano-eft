import { API_URL } from '../config.js'

export async function obtenerUsuarios() {
  const respuesta = await fetch(`${API_URL}api/usuarios`)
  if (!respuesta.ok) throw new Error('No se pudieron cargar los usuarios')
  return respuesta.json()
}
