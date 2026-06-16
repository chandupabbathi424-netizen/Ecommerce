import { useCart } from '../context/CartContext'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()

  return (
    <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-4 shadow-sm transition-colors duration-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-950">
      <div>
        <div className="flex h-56 items-center justify-center overflow-hidden rounded-3xl bg-slate-100 dark:bg-slate-900">
          <img src={product.image} alt={product.title} className="max-h-full object-contain" />
        </div>
        <div className="mt-4 space-y-3">
          <div className="text-xs uppercase tracking-[0.25em] text-orange-500">{product.category}</div>
          <div className="min-h-[3.5rem] text-sm font-semibold text-slate-900 line-clamp-2 dark:text-white">{product.title}</div>
          <div className="text-lg font-semibold text-slate-900 dark:text-white">${product.price.toFixed(2)}</div>
        </div>
      </div>
      <button
        onClick={() => addToCart(product)}
        className="mt-6 w-full rounded-full bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition hover:bg-slate-800 dark:bg-orange-500 dark:text-slate-950 dark:hover:bg-orange-400"
      >
        Add to cart
      </button>
    </div>
  )
}
