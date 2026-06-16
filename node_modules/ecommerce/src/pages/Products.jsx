import { useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import ProductCard from '../components/ProductCard'

export default function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const [search, setSearch] = useState('')
  const [selectedCategories, setSelectedCategories] = useState([])
  const [sort, setSort] = useState('')

  useEffect(() => {
    setLoading(true)
    axios.get('https://fakestoreapi.com/products')
      .then((res) => setProducts(res.data))
      .catch(() => setError('Failed to load products'))
      .finally(() => setLoading(false))
  }, [])

  const categories = useMemo(() => {
    return Array.from(new Set(products.map((p) => p.category)))
  }, [products])

  const filtered = useMemo(() => {
    let list = products
    if (selectedCategories.length) {
      list = list.filter((p) => selectedCategories.includes(p.category))
    }
    if (search.trim()) list = list.filter((p) => p.title.toLowerCase().includes(search.toLowerCase()))
    if (sort === 'price-asc') list = [...list].sort((a,b) => a.price - b.price)
    if (sort === 'price-desc') list = [...list].sort((a,b) => b.price - a.price)
    if (sort === 'title-asc') list = [...list].sort((a,b) => a.title.localeCompare(b.title))
    if (sort === 'title-desc') list = [...list].sort((a,b) => b.title.localeCompare(a.title))
    return list
  }, [products, selectedCategories, search, sort])

  if (loading) return <div className="py-20 text-center text-slate-500">Loading products...</div>
  if (error) return <div className="py-20 text-center text-red-600">{error}</div>

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950 dark:text-white">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-slate-500 dark:text-slate-400">Shop</p>
            <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">Shop</h1>
          </div>
          <div className="text-sm text-slate-500 dark:text-slate-400">Showing {filtered.length} products</div>
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-[280px_minmax(0,1fr)]">
          <aside className="space-y-6 rounded-3xl border border-slate-200 bg-slate-50 p-5 text-slate-900 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:shadow-none">
            <div>
              <label className="block text-sm font-semibold text-slate-900 dark:text-slate-300">Search</label>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by title..."
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none focus:border-orange-500 focus:ring-orange-500 placeholder:text-slate-400 dark:border-slate-800 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-600"
              />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-300">Category</p>
              <div className="mt-3 space-y-3 text-sm">
                {categories.map((categoryName) => {
                  const checked = selectedCategories.includes(categoryName)
                  return (
                    <label
                      key={categoryName}
                      className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 hover:border-orange-500 dark:border-slate-800 dark:bg-slate-950"
                    >
                      <input
                        type="checkbox"
                        value={categoryName}
                        checked={checked}
                        onChange={() => {
                          setSelectedCategories((prev) =>
                            prev.includes(categoryName)
                              ? prev.filter((name) => name !== categoryName)
                              : [...prev, categoryName]
                          )
                        }}
                        className="h-4 w-4 rounded border-slate-400 bg-white text-orange-500 focus:ring-orange-500 dark:border-slate-600 dark:bg-slate-900"
                      />
                      <span className="capitalize text-slate-900 dark:text-slate-300">{categoryName}</span>
                    </label>
                  )
                })}
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-300">Sort</p>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="mt-3 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none focus:border-orange-500 focus:ring-orange-500 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
              >
                <option value="">Default</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="title-asc">Title: A - Z</option>
                <option value="title-desc">Title: Z - A</option>
              </select>
            </div>
          </aside>

          <div className="flex flex-col gap-4">
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 items-stretch">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
