import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import './index.css'
import App from './App.jsx'
import { crearStore } from './store/store.js'
import { BASE } from './config.js'

async function iniciar() {
  try {
    const { worker } = await import('./mocks/browser.js')
    await worker.start({
      serviceWorker: { url: `${BASE}mockServiceWorker.js` },
      onUnhandledRequest: 'bypass',
      quiet: true,
    })
  } catch (e) {
    console.error('No se pudo iniciar el backend mock', e)
  }

  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <Provider store={crearStore()}>
        <HashRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <App />
        </HashRouter>
      </Provider>
    </StrictMode>
  )
}

iniciar()
