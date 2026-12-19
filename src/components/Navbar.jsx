import { NavLink } from 'react-router-dom'

const claseLink = ({ isActive }) =>
  `px-3 py-2 rounded-md text-sm font-medium transition ${
    isActive ? 'bg-amber-100 text-indigo-900' : 'text-white hover:bg-indigo-700'
  }`

export default function Navbar() {
  return (
    <header className="bg-indigo-900 shadow">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center gap-2">
        <span className="text-white font-bold text-lg mr-4">Lecturas para Todos</span>
        <NavLink to="/" end className={claseLink}>
          Libros
        </NavLink>
        <NavLink to="/usuarios" className={claseLink}>
          Usuarios
        </NavLink>
      </nav>
    </header>
  )
}
