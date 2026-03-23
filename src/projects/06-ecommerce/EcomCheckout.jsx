import { useState } from 'react'
import { Link } from 'react-router-dom'

const emptyForm = { name: '', address: '', payment: 'Credit Card' }

function EcomCheckout({ cart }) {
  const [form, setForm] = useState(emptyForm)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.address.trim()) return
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="text-center py-16">
        <h2 className="text-3xl font-extrabold text-green-700 mb-4">Order Placed!</h2>
        <p className="text-slate-500 mb-8">Thank you, <strong>{form.name}</strong>! Delivering to <strong>{form.address}</strong>.</p>
        <Link to="/ecommerce/products" className="inline-block px-7 py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition">
          Continue Shopping
        </Link>
      </div>
    )
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <div>
      <h2 className="text-2xl font-extrabold text-slate-900 mb-6">Checkout</h2>
      {cart.length === 0 ? (
        <p className="text-slate-400 text-sm">No items in cart. <Link to="/ecommerce/products" className="text-green-600 font-semibold">Shop now</Link></p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-[1fr_280px] gap-7">
          <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            {[
              { label: 'Full Name', name: 'name', type: 'text', placeholder: 'Your name' },
              { label: 'Delivery Address', name: 'address', type: 'text', placeholder: '123 Street, City' },
            ].map(f => (
              <div key={f.name} className="mb-4">
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wide mb-1">{f.label}</label>
                <input
                  name={f.name}
                  type={f.type}
                  value={form[f.name]}
                  onChange={handleChange}
                  placeholder={f.placeholder}
                  required
                  className="w-full px-4 py-2.5 border-2 border-slate-200 rounded-lg text-sm focus:outline-none focus:border-green-400"
                />
              </div>
            ))}
            <div className="mb-5">
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wide mb-1">Payment Method</label>
              <select name="payment" value={form.payment} onChange={handleChange} className="w-full px-4 py-2.5 border-2 border-slate-200 rounded-lg text-sm focus:outline-none focus:border-green-400">
                <option>Credit Card</option>
                <option>Debit Card</option>
                <option>Cash on Delivery</option>
              </select>
            </div>
            <button type="submit" className="w-full py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition">
              Place Order (${total})
            </button>
          </form>

          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm h-fit">
            <h3 className="font-bold text-slate-800 mb-4 text-sm">Order Summary</h3>
            {cart.map(item => (
              <div key={item.id} className="flex justify-between text-xs text-slate-500 mb-3">
                <span>{item.name} ×{item.quantity}</span>
                <span>${item.price * item.quantity}</span>
              </div>
            ))}
            <div className="flex justify-between font-extrabold text-slate-900 pt-3 border-t border-slate-200">
              <span>Total</span>
              <span>${total}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default EcomCheckout
