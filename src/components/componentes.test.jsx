import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderConProveedores } from '../test-utils.jsx'
import Navbar from './Navbar.jsx'
import Cargando from './Cargando.jsx'
import MensajeError from './MensajeError.jsx'
import SelectorGenero from './SelectorGenero.jsx'
import TarjetaLibro from './TarjetaLibro.jsx'
import TarjetaUsuario from './TarjetaUsuario.jsx'

const libro = {
  id: '4',
  titulo: 'Rayuela',
  autor: 'Julio Cortazar',
  isbn: '978-956-0103-1',
  terminoPortada: 'Hopscotch Julio Cortazar',
  copiasTotales: 2,
  copiasPrestadas: 2,
  copiasDisponibles: 0,
  prestatarios: [
    { usuarioId: '2', nombre: 'Matias Soto', fechaPrestamo: '2026-11-25', fechaDevolucion: '2026-12-09' },
    { usuarioId: '3', nombre: 'Valentina Munoz', fechaPrestamo: '2026-12-02', fechaDevolucion: '2026-12-16' },
  ],
}

describe('Navbar', () => {
  test('muestra el nombre y los enlaces de navegacion', () => {
    renderConProveedores(<Navbar />)
    expect(screen.getByText('Lecturas para Todos')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Libros' })).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: 'Usuarios' })).toHaveAttribute('href', '/usuarios')
  })
})

describe('Cargando', () => {
  test('muestra el texto por defecto y uno personalizado', () => {
    const { unmount } = renderConProveedores(<Cargando />)
    expect(screen.getByRole('status')).toHaveTextContent('Cargando...')
    unmount()
    renderConProveedores(<Cargando texto="Esperando datos" />)
    expect(screen.getByText('Esperando datos')).toBeInTheDocument()
  })
})

describe('MensajeError', () => {
  test('muestra el mensaje como alerta', () => {
    renderConProveedores(<MensajeError mensaje="Algo fallo" />)
    expect(screen.getByRole('alert')).toHaveTextContent('Algo fallo')
  })
})

describe('SelectorGenero', () => {
  test('lista los generos y avisa cuando se cambia', async () => {
    const usuario = userEvent.setup()
    const onCambiar = jest.fn()
    renderConProveedores(<SelectorGenero generos={['Novela', 'Poesia']} valor="Novela" onCambiar={onCambiar} />)
    expect(screen.getAllByRole('option')).toHaveLength(2)
    await usuario.selectOptions(screen.getByLabelText('Filtrar por genero literario'), 'Poesia')
    expect(onCambiar).toHaveBeenCalledWith('Poesia')
  })

  test('acepta que no haya un genero seleccionado', () => {
    renderConProveedores(<SelectorGenero generos={[]} valor={null} onCambiar={() => {}} />)
    expect(screen.getByLabelText('Filtrar por genero literario')).toBeInTheDocument()
    expect(screen.queryAllByRole('option')).toHaveLength(0)
  })
})

describe('TarjetaLibro', () => {
  test('muestra titulo, autor, ISBN y copias', () => {
    renderConProveedores(<TarjetaLibro libro={libro} />)
    expect(screen.getByRole('heading', { name: 'Rayuela' })).toBeInTheDocument()
    expect(screen.getByText('Julio Cortazar')).toBeInTheDocument()
    expect(screen.getByText('ISBN 978-956-0103-1')).toBeInTheDocument()
    expect(screen.getByText(/Prestadas:/)).toHaveTextContent('Prestadas: 2')
    expect(screen.getByText(/Disponibles:/)).toHaveTextContent('Disponibles: 0')
  })

  test('muestra y oculta los prestatarios', async () => {
    const usuario = userEvent.setup()
    renderConProveedores(<TarjetaLibro libro={libro} />)
    expect(screen.queryByText('Matias Soto')).not.toBeInTheDocument()
    await usuario.click(screen.getByRole('button', { name: 'Ver prestatarios (2)' }))
    expect(screen.getByText('Matias Soto')).toBeInTheDocument()
    expect(screen.getByText('Valentina Munoz')).toBeInTheDocument()
    await usuario.click(screen.getByRole('button', { name: 'Ocultar prestatarios' }))
    expect(screen.queryByText('Matias Soto')).not.toBeInTheDocument()
  })

  test('avisa cuando no hay copias prestadas', async () => {
    const usuario = userEvent.setup()
    const sinPrestamos = { ...libro, copiasPrestadas: 0, copiasDisponibles: 2, prestatarios: [] }
    renderConProveedores(<TarjetaLibro libro={sinPrestamos} />)
    await usuario.click(screen.getByRole('button', { name: 'Ver prestatarios (0)' }))
    expect(screen.getByText('Sin copias prestadas actualmente')).toBeInTheDocument()
  })
})

describe('TarjetaUsuario', () => {
  const usuarioConPrestamos = {
    id: '1',
    nombre: 'Camila Rojas',
    email: 'camila.rojas@correo.cl',
    prestamos: [
      {
        id: '1',
        libro: { titulo: 'Cien anos de soledad', autor: 'Gabriel Garcia Marquez', isbn: '978-956-0100-0' },
        fechaPrestamo: '2026-11-20',
        fechaDevolucion: '2026-12-04',
        devuelto: true,
      },
      {
        id: '2',
        libro: { titulo: 'Dune', autor: 'Frank Herbert', isbn: '978-956-0112-4' },
        fechaPrestamo: '2026-12-01',
        fechaDevolucion: '2026-12-15',
        devuelto: false,
      },
    ],
  }

  test('muestra los datos del usuario y sus prestamos', () => {
    renderConProveedores(<TarjetaUsuario usuario={usuarioConPrestamos} />)
    expect(screen.getByRole('heading', { name: 'Camila Rojas' })).toBeInTheDocument()
    expect(screen.getByText('camila.rojas@correo.cl')).toBeInTheDocument()
    expect(screen.getByText(/Libros por devolver:/)).toHaveTextContent('Libros por devolver: 1')
    expect(screen.getByText('Cien anos de soledad')).toBeInTheDocument()
    expect(screen.getByText('978-956-0112-4')).toBeInTheDocument()
    expect(screen.getByText('Devuelto')).toBeInTheDocument()
    expect(screen.getByText('Pendiente')).toBeInTheDocument()
  })

  test('avisa cuando el usuario no tiene prestamos', () => {
    renderConProveedores(<TarjetaUsuario usuario={{ ...usuarioConPrestamos, prestamos: [] }} />)
    expect(screen.getByText('Este usuario no tiene prestamos')).toBeInTheDocument()
  })
})
