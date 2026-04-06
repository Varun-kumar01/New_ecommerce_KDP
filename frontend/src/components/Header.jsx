import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

function Header() {
  const { user, logout } = useAuth()

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-7xl items-center gap-3 px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="text-xl font-bold text-rose-600">
          Kiddy Palace
        </Link>

        <div className="hidden flex-1 md:block">
          <input
            type="text"
            placeholder="Search toys, baby products, brands..."
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-rose-400"
          />
        </div>

        <div className="ml-auto flex items-center gap-4 text-sm">
          {user ? (
            <>
              <span className="hidden text-slate-600 sm:inline">
                {user.email}
              </span>
              <button
                onClick={logout}
                className="rounded-md border border-slate-300 px-3 py-2 hover:bg-slate-50"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="rounded-md border border-slate-300 px-3 py-2 hover:bg-slate-50"
            >
              Login
            </Link>
          )}
          <button className="rounded-md border border-slate-300 px-3 py-2 hover:bg-slate-50">
            Cart
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
