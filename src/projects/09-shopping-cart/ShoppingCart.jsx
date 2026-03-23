import { useState } from 'react'
import { Link } from 'react-router-dom'

const products = [
  { id: 1, name: 'Wireless Mouse', price: 29 },
  { id: 2, name: 'Mechanical Keyboard', price: 89 },
  { id: 3, name: 'Monitor Stand', price: 45 },
  { id: 4, name: 'USB-C Hub', price: 38 },
  { id: 5, name: 'Webcam HD', price: 65 },
  { id: 6, name: 'Desk Organizer', price: 22 },
]

function ShoppingCart() {
  const [cart, setCart] = useState([])

  const addToCart = (product) => {
    const exists = cart.find(c => c.id === product.id)
    if (exists) {
      setCart(cart.map(c => c.id === product.id ? { ...c, quantity: c.quantity + 1 } : c))
    } else {
      setCart([...cart, { ...product, quantity: 1 }])
    }
  }

  const increase = (id) => setCart(cart.map(c => c.id === id ? { ...c, quantity: c.quantity + 1 } : c))
  const decrease = (id) => setCart(cart.map(c => c.id === id ? { ...c, quantity: c.quantity - 1 } : c).filter(c => c.quantity > 0))
  const remove = (id) => setCart(cart.filter(c => c.id !== id))

  const total = cart.reduce((sum, c) => sum + c.price * c.quantity, 0)
  const totalItems = cart.reduce((sum, c) => sum + c.quantity, 0)

  return (
    <div className="min-h-screen bg-amber-50 px-6 py-10">
      <div className="max-w-4xl mx-auto">
        <Link to="/" className="text-sm text-slate-500 hover:text-slate-800 font-medium mb-6 inline-block">← Home</Link>
        <h1 className="text-3xl font-extrabold text-stone-900 mb-6">Shopping Cart</h1>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_340px] gap-7 items-start">
          {/* Products */}
          <div>
            <h2 className="text-xs font-bold text-stone-500 uppercase tracking-widest mb-4">Products</h2>
            <div className="flex flex-col gap-3">
              {products.map(p => {
                const inCart = cart.find(c => c.id === p.id)
                return (
                  <div key={p.id} className="flex items-center justify-between bg-white border border-stone-200 rounded-xl px-5 py-4 shadow-sm">
                    <div>
                      <h3 className="text-sm font-bold text-stone-800">{p.name}</h3>
                      <p className="text-sm font-bold text-amber-600">${p.price}</p>
                    </div>
                    <button
                      onClick={() => addToCart(p)}
                      className="px-4 py-2 bg-amber-500 text-white font-bold rounded-lg hover:bg-amber-600 transition text-xs"
                    >
                      {inCart ? `Add More (${inCart.quantity})` : 'Add to Cart'}
                    </button>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Cart */}
          <div className="bg-white border border-stone-200 rounded-xl p-5 shadow-sm sticky top-5">
            <h2 className="text-xs font-bold text-stone-500 uppercase tracking-widest mb-4 flex items-center gap-2">
              Cart
              {totalItems > 0 && (
                <span className="bg-amber-500 text-white text-xs font-extrabold w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </h2>
            {cart.length === 0 ? (
              <p className="text-stone-400 text-sm text-center py-5">Cart is empty</p>
            ) : (
              <>
                <div className="flex flex-col divide-y divide-stone-100 mb-4">
                  {cart.map(item => (
                    <div key={item.id} className="flex items-center gap-2 py-3 text-sm">
                      <span className="flex-1 text-stone-700 font-medium truncate">{item.name}</span>
                      <div className="flex items-center gap-1">
                        <button onClick={() => decrease(item.id)} className="w-6 h-6 border border-stone-300 bg-stone-50 rounded text-base flex items-center justify-center hover:bg-stone-200 transition">−</button>
                        <span className="w-6 text-center font-bold text-stone-800">{item.quantity}</span>
                        <button onClick={() => increase(item.id)} className="w-6 h-6 border border-stone-300 bg-stone-50 rounded text-base flex items-center justify-center hover:bg-stone-200 transition">+</button>
                      </div>
                      <span className="font-bold text-amber-600 w-12 text-right">${item.price * item.quantity}</span>
                      <button onClick={() => remove(item.id)} className="text-red-400 hover:text-red-600 transition text-xs ml-1">✕</button>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between items-center pt-3 border-t-2 border-stone-200">
                  <span className="font-bold text-stone-800">Total:</span>
                  <span className="font-extrabold text-lg text-amber-600">${total}</span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ShoppingCart
