import { useCart } from '../context/CartContext'

export default function CartPage() {
  const { items, updateQty, removeFromCart, subtotal } = useCart()

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-semibold text-slate-900 dark:text-white">Your cart</h1>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.8fr_1fr]">
        <div className="space-y-4">
          {items.length === 0 ? (
            <div className="rounded-3xl border border-slate-200 bg-white p-6 text-center text-slate-500 shadow-sm dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
              Your cart is empty
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition dark:border-slate-800 dark:bg-slate-950">
                <div className="grid gap-6 md:grid-cols-[100px_minmax(0,1fr)_auto] items-center">
                  <img src={item.image} alt={item.title} className="h-24 w-24 rounded-3xl object-contain" />
                  <div>
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{item.title}</h2>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">${item.price.toFixed(2)} each</p>
                  </div>
                  <div className="text-right text-lg font-semibold text-slate-900 dark:text-white">${(item.price * item.qty).toFixed(2)}</div>
                </div>
                <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-900">
                    <button
                      onClick={() => updateQty(item.id, Math.max(1, item.qty - 1))}
                      className="h-9 w-9 rounded-full bg-slate-100 text-lg text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                    >
                      −
                    </button>
                    <div className="min-w-[2rem] text-center text-sm font-semibold text-slate-900 dark:text-white">{item.qty}</div>
                    <button
                      onClick={() => updateQty(item.id, item.qty + 1)}
                      className="h-9 w-9 rounded-full bg-slate-100 text-lg text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-sm font-semibold text-rose-600 transition hover:text-rose-700"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <aside className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Order summary</h2>
            <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
              <span>Shipping</span>
              <span>$5.99</span>
            </div>
            <div className="border-t border-slate-200 pt-4 text-slate-900 dark:border-slate-800 dark:text-white">
              <div className="flex items-center justify-between text-base font-semibold">Total</div>
              <div className="mt-2 text-3xl font-bold">${(subtotal + 5.99).toFixed(2)}</div>
            </div>
            <button className="mt-6 w-full rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-orange-400">
              Proceed to checkout
            </button>
          </div>
        </aside>
      </div>
    </div>
  )
}
