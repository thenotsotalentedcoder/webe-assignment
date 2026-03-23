import { Link } from 'react-router-dom'

function EcomCart({ cart, setCart }) {
  const removeItem = (id) => setCart(cart.filter(c => c.id !== id))
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  if (cart.length === 0) {
    return (
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900 mb-4">Cart</h2>
        <p className="text-slate-400 text-sm">Your cart is empty. <Link to="/ecommerce/products" className="text-green-600 font-semibold">Browse products</Link></p>
      </div>
    )
  }

  return (
    <div>
      <h2 className="text-2xl font-extrabold text-slate-900 mb-6">Cart</h2>
      <div className="flex flex-col gap-3 mb-6">
        {cart.map(item => (
          <div key={item.id} className="flex items-center justify-between bg-white border border-slate-200 rounded-xl px-5 py-4 shadow-sm">
            <div>
              <h3 className="text-sm font-bold text-slate-800">{item.name}</h3>
              <p className="text-xs text-slate-400">${item.price} × {item.quantity}</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="font-extrabold text-green-600">${item.price * item.quantity}</span>
              <button onClick={() => removeItem(item.id)} className="text-xs px-3 py-1 bg-red-50 text-red-500 rounded-md hover:bg-red-100 font-semibold transition">
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between pt-4 border-t-2 border-slate-200">
        <span className="font-extrabold text-lg text-slate-900">Total: ${total}</span>
        <Link to="/ecommerce/checkout" className="px-6 py-2.5 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition text-sm">
          Proceed to Checkout
        </Link>
      </div>
    </div>
  )
}

export default EcomCart
