import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { server } from '../mocks/server.js'
import { renderApp } from '../test-utils.jsx'

describe('pagina Libros', () => {
  test('muestra el indicador de carga y luego los libros del primer genero', async () => {
    renderApp('/')
    expect(screen.getByRole('status')).toHaveTextContent('Cargando catalogo...')
    expect(await screen.findAllByTestId('tarjeta-libro')).toHaveLength(10)
    expect(screen.getByText('Mostrando 10 libros de Novela (maximo 10 por genero)')).toBeInTheDocument()
  })

  test('filtra los libros al cambiar de genero', async () => {
    const usuario = userEvent.setup()
    renderApp('/')
    await screen.findAllByTestId('tarjeta-libro')
    await usuario.selectOptions(screen.getByLabelText('Filtrar por genero literario'), 'Poesia')
    expect(await screen.findByText('Mostrando 4 libros de Poesia (maximo 10 por genero)')).toBeInTheDocument()
    expect(screen.getAllByTestId('tarjeta-libro')).toHaveLength(4)
    expect(screen.getByText('Altazor')).toBeInTheDocument()
  })

  test('muestra las copias y los prestatarios de un libro', async () => {
    const usuario = userEvent.setup()
    renderApp('/')
    const tarjetas = await screen.findAllByTestId('tarjeta-libro')
    const primera = tarjetas[0]
    expect(within(primera).getByText('Cien anos de soledad')).toBeInTheDocument()
    expect(within(primera).getByText(/Prestadas:/)).toHaveTextContent('Prestadas: 2')
    await usuario.click(within(primera).getByRole('button', { name: 'Ver prestatarios (2)' }))
    expect(within(primera).getByText('Valentina Munoz')).toBeInTheDocument()
    expect(within(primera).getByText('Tomas Herrera')).toBeInTheDocument()
  })

  test('muestra un error si falla la consulta de generos', async () => {
    server.use(http.post('*/graphql', () => new HttpResponse(null, { status: 500 })))
    renderApp('/')
    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo consultar el catalogo')
    expect(screen.queryAllByTestId('tarjeta-libro')).toHaveLength(0)
  })

  test('muestra un error si falla la consulta de libros', async () => {
    server.use(
      http.post('*/graphql', async ({ request }) => {
        const { query } = await request.json()
        if (query.includes('librosPorGenero')) return HttpResponse.json({ errors: [{ message: 'Fallo en libros' }] })
        return HttpResponse.json({ data: { generos: ['Novela'] } })
      })
    )
    renderApp('/')
    expect(await screen.findByRole('alert')).toHaveTextContent('Fallo en libros')
  })

  test('avisa cuando el genero no tiene libros', async () => {
    server.use(
      http.post('*/graphql', async ({ request }) => {
        const { query } = await request.json()
        if (query.includes('librosPorGenero')) return HttpResponse.json({ data: { librosPorGenero: [] } })
        return HttpResponse.json({ data: { generos: ['Novela'] } })
      })
    )
    renderApp('/')
    expect(await screen.findByText('No hay libros en este genero')).toBeInTheDocument()
  })
})
