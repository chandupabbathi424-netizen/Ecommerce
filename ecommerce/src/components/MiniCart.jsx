import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function MiniCart() {
  const { items, subtotal } = useCart()
  const [open, setOpen] = useState(false)

  return (
    <div className="relative">
      <button onClick={() => setOpen((s) => !s)} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800">
        <span className="sr-only">Cart</span>
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4" />
        </svg>
        {items.length > 0 && (
          <span className="absolute -top-1 -right-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1.5 text-[10px] font-semibold text-white">{items.length}</span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-3 w-80 rounded-3xl border border-slate-200 bg-white p-4 shadow-xl dark:border-slate-800 dark:bg-slate-950">
          <h4 className="text-base font-semibold text-slate-900 dark:text-white">Mini cart</h4>
          {items.length === 0 ? (
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">Your cart is empty</p>
          ) : (
            <div className="space-y-4 mt-4">
              {items.map((it) => (
                <div key={it.id} className="flex items-center gap-3 rounded-3xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900">
                  <img src={it.image} alt="" className="h-12 w-12 rounded-2xl object-contain" />
                  <div className="flex-1 text-sm">
                    <div className="font-medium text-slate-900 dark:text-white line-clamp-1">{it.title}</div>
                    <div className="text-slate-500 dark:text-slate-400">{it.qty} × ${it.price.toFixed(2)}</div>
                  </div>
                </div>
              ))}
              <div className="rounded-3xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
                <div className="flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
              </div>
              <div className="space-y-3">
                <Link to="/cart" className="block rounded-full border border-slate-900 px-4 py-2 text-center text-sm font-semibold text-slate-900 hover:bg-slate-100 dark:border-slate-700 dark:text-white dark:hover:bg-slate-800">View cart</Link>
                <button disabled={items.length === 0} className="w-full rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-orange-400 disabled:cursor-not-allowed disabled:opacity-50">Checkout</button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
