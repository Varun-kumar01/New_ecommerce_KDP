import ProductCard from '../components/ProductCard'
import { MOCK_PRODUCTS } from '../utils/constants'

function HomePage() {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-rose-100 px-6 py-12">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-rose-600">
          Trusted kids store
        </p>
        <h1 className="max-w-2xl text-3xl font-bold text-slate-900 sm:text-4xl">
          Everything for your baby and growing kids in one place.
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">
          Mobile-first ecommerce starter inspired by Kiddy Palace with a clean,
          scalable code foundation.
        </p>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-900">Featured Products</h2>
          <button className="text-sm font-medium text-rose-600 hover:text-rose-700">
            View all
          </button>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {MOCK_PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  )
}

export default HomePage
