import { CATEGORIES } from '../utils/constants'

function Navbar() {
  return (
    <nav className="border-b border-slate-200 bg-white">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <ul className="flex gap-4 overflow-x-auto py-3 text-sm text-slate-700">
          {CATEGORIES.map((category) => (
            <li key={category}>
              <button className="whitespace-nowrap rounded-full border border-slate-200 px-3 py-1 hover:border-rose-300 hover:text-rose-600">
                {category}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
