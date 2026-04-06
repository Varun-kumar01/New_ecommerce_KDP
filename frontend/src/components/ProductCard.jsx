function ProductCard({ product }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="mb-3 h-40 rounded-lg bg-slate-100" />
      <h3 className="text-sm font-semibold text-slate-800">{product.name}</h3>
      <p className="mt-1 text-xs text-slate-500">{product.category}</p>
      <p className="mt-2 text-sm font-bold text-rose-600">₹{product.price}</p>
    </article>
  )
}

export default ProductCard
