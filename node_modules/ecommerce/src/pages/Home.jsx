import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { useCart } from '../context/CartContext'

export default function Home() {
  const [featured, setFeatured] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { addToCart } = useCart()

  useEffect(() => {
    setLoading(true)
    axios.get('https://fakestoreapi.com/products?limit=8')
      .then((res) => setFeatured(res.data.slice(0, 4)))
      .catch(() => setError('Unable to load featured products'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="space-y-12">
      <section className="bg-gradient-to-r from-orange-500 via-orange-400 to-pink-500 text-white rounded-b-[3rem] shadow-[0_32px_90px_-40px_rgba(236,72,153,0.65)]">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-3xl space-y-8">
            <span className="text-sm uppercase tracking-[0.4em] text-white/80">Curated essentials</span>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">Design-forward goods for everyday life.</h1>
            <p className="max-w-2xl text-lg text-white/90">Browse categories, filter in real time, and build your cart — all client-side after one fetch.</p>
            <div>
              <Link to="/products" className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-black/10 hover:shadow-xl">
                Shop collection
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-slate-500">Featured picks</p>
            <h2 className="text-2xl font-semibold text-slate-900">Highlight new from the catalog</h2>
          </div>
          <Link to="/products" className="text-sm font-medium text-slate-600 hover:text-slate-900">View all →</Link>
        </div>

        {loading ? (
          <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center text-slate-500 shadow-sm">Loading featured products…</div>
        ) : error ? (
          <div className="rounded-3xl border border-red-200 bg-red-50 p-8 text-center text-red-700 shadow-sm">{error}</div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 items-stretch">
            {featured.map((product) => (
              <div key={product.id} className="flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
                <div>
                  <div className="flex h-52 items-center justify-center overflow-hidden rounded-3xl bg-slate-100">
                    <img src={product.image} alt={product.title} className="h-full object-contain" />
                  </div>
                  <div className="mt-4 space-y-2">
                    <p className="min-h-[3rem] text-sm text-slate-500 line-clamp-2">{product.title}</p>
                    <p className="font-semibold text-slate-900">${product.price.toFixed(2)}</p>
                  </div>
                </div>
                <button onClick={() => addToCart(product)} className="mt-4 w-full rounded-full bg-slate-900 px-4 py-2 text-white hover:bg-slate-800">Add to cart</button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
