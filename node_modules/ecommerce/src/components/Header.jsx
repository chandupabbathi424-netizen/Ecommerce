import { Link, useLocation } from 'react-router-dom'
import MiniCart from './MiniCart'

export default function Header({ darkMode, setDarkMode }) {
  const location = useLocation()
  const currentPath = location.pathname

  return (
    <header className="bg-white border-b shadow-sm dark:bg-slate-900 dark:border-slate-800">
      <div className="container mx-auto grid grid-cols-[auto_1fr_auto] items-center gap-4 px-4 py-4 md:px-0">
        <Link to="/" className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Lumen.</Link>

        <nav className="flex justify-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
          <Link to="/" className={currentPath === '/' ? 'text-orange-500' : 'hover:text-slate-900 dark:hover:text-white'}>Home</Link>
          <Link to="/products" className={currentPath === '/products' ? 'text-orange-500' : 'hover:text-slate-900 dark:hover:text-white'}>Shop</Link>
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <button onClick={() => setDarkMode((prev) => !prev)} className="inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800">
            {darkMode ? 'Light' : 'Dark'}
          </button>
          <div className="relative">
            <MiniCart />
          </div>
        </div>
      </div>
    </header>
  )
}
