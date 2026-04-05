import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const location = useLocation()
  const path = location.pathname

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#f9faf3]/80 backdrop-blur-md shadow-sm transition-all">
      <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
        <Link to="/" className="text-2xl font-bold text-primary font-headline tracking-wide">
          Bendita Cânfora
        </Link>

        <div className="hidden md:flex items-center gap-8 font-headline tracking-wide">
          <Link
            to="/"
            className={`transition-colors duration-300 pb-1 ${
              path === '/'
                ? 'text-primary font-bold border-b-2 border-primary'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            Home
          </Link>
          <Link
            to="/loja"
            className={`transition-colors duration-300 pb-1 ${
              path === '/loja'
                ? 'text-primary font-bold border-b-2 border-primary'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            Loja
          </Link>
          <Link
            to="/nossa-historia"
            className={`transition-colors duration-300 pb-1 ${
              path === '/nossa-historia'
                ? 'text-primary font-bold border-b-2 border-primary'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            Nossa História
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-surface-container-low/50 rounded-full transition-colors duration-300">
            <span className="material-symbols-outlined text-primary">shopping_cart</span>
          </button>
          <button className="p-2 hover:bg-surface-container-low/50 rounded-full transition-colors duration-300">
            <span className="material-symbols-outlined text-primary">chat</span>
          </button>
        </div>
      </div>
    </nav>
  )
}
