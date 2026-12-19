import { screen, fireEvent } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { server } from '../mocks/server.js'
import { renderConProveedores } from '../test-utils.jsx'
import PortadaLibro from './PortadaLibro.jsx'

describe('PortadaLibro', () => {
  test('muestra la portada cuando se encuentra', async () => {
    renderConProveedores(<PortadaLibro libro={{ titulo: 'Dune', terminoPortada: 'portada dune' }} />)
    const imagen = await screen.findByAltText('Portada de Dune')
    expect(imagen).toHaveAttribute('src', 'https://covers.openlibrary.org/b/id/12345-M.jpg')
  })

  test('muestra la portada de respaldo mientras busca y si no hay portada', async () => {
    server.use(http.get('https://openlibrary.org/search.json', () => HttpResponse.json({ docs: [] })))
    renderConProveedores(<PortadaLibro libro={{ titulo: 'Altazor', terminoPortada: 'portada altazor' }} />)
    expect(screen.getByTestId('portada-respaldo')).toHaveTextContent('Altazor')
    await new Promise((resolver) => setTimeout(resolver, 50))
    expect(screen.getByTestId('portada-respaldo')).toBeInTheDocument()
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })

  test('cambia a la portada de respaldo si la imagen no carga', async () => {
    renderConProveedores(<PortadaLibro libro={{ titulo: 'Solaris', terminoPortada: 'portada solaris' }} />)
    const imagen = await screen.findByAltText('Portada de Solaris')
    fireEvent.error(imagen)
    expect(screen.getByTestId('portada-respaldo')).toHaveTextContent('Solaris')
  })

  test('usa la portada de respaldo si el libro no tiene termino de busqueda', () => {
    renderConProveedores(<PortadaLibro libro={{ titulo: 'Sin termino' }} />)
    expect(screen.getByTestId('portada-respaldo')).toHaveTextContent('Sin termino')
  })
})
