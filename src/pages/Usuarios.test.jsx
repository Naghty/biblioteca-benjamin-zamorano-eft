import { screen, within } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { server } from '../mocks/server.js'
import { renderApp } from '../test-utils.jsx'

describe('pagina Usuarios', () => {
  test('muestra el indicador de carga y luego los usuarios con sus prestamos', async () => {
    renderApp('/usuarios')
    expect(screen.getByRole('status')).toHaveTextContent('Cargando usuarios...')
    const tarjetas = await screen.findAllByTestId('tarjeta-usuario')
    expect(tarjetas).toHaveLength(8)
    expect(within(tarjetas[0]).getByText('Camila Rojas')).toBeInTheDocument()
    expect(within(tarjetas[0]).getByText('Cien anos de soledad')).toBeInTheDocument()
    expect(within(tarjetas[0]).getByText('Gabriel Garcia Marquez')).toBeInTheDocument()
  })

  test('muestra un error si la API falla', async () => {
    server.use(http.get('*/api/usuarios', () => new HttpResponse(null, { status: 500 })))
    renderApp('/usuarios')
    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudieron cargar los usuarios')
    expect(screen.queryAllByTestId('tarjeta-usuario')).toHaveLength(0)
  })
})
