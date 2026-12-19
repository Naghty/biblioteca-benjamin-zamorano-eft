import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderApp } from './test-utils.jsx'

describe('App', () => {
  test('la ruta principal muestra el catalogo sin pedir login', async () => {
    renderApp('/')
    expect(screen.getByRole('heading', { name: 'Catalogo de libros' })).toBeInTheDocument()
    expect(await screen.findByText('Cien anos de soledad')).toBeInTheDocument()
  })

  test('se puede navegar entre libros y usuarios', async () => {
    const usuario = userEvent.setup()
    renderApp('/')
    await usuario.click(screen.getByRole('link', { name: 'Usuarios' }))
    expect(await screen.findByRole('heading', { name: 'Usuarios y libros prestados' })).toBeInTheDocument()
    await usuario.click(screen.getByRole('link', { name: 'Libros' }))
    expect(screen.getByRole('heading', { name: 'Catalogo de libros' })).toBeInTheDocument()
  })

  test('una ruta desconocida muestra la pagina no encontrada', () => {
    renderApp('/ruta-inexistente')
    expect(screen.getByRole('heading', { name: 'Pagina no encontrada' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Volver al catalogo' })).toBeInTheDocument()
  })
})
