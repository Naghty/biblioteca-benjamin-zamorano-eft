import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import { crearStore } from './store/store.js'
import App from './App.jsx'

export function renderConProveedores(ui, { ruta = '/', store = crearStore() } = {}) {
  return {
    store,
    ...render(
      <Provider store={store}>
        <MemoryRouter initialEntries={[ruta]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          {ui}
        </MemoryRouter>
      </Provider>
    ),
  }
}

export function renderApp(ruta = '/') {
  return renderConProveedores(<App />, { ruta })
}
