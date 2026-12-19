import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Libros from './pages/Libros.jsx'
import Usuarios from './pages/Usuarios.jsx'
import NoEncontrada from './pages/NoEncontrada.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <Navbar />
      <main className="max-w-6xl mx-auto p-4 sm:p-6">
        <Routes>
          <Route path="/" element={<Libros />} />
          <Route path="/usuarios" element={<Usuarios />} />
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
      </main>
    </div>
  )
}
