import { useState } from 'react'
import { Routes, Route, Link, NavLink } from 'react-router-dom'
import EcomHome from './EcomHome'
import EcomProducts from './EcomProducts'
import EcomCart from './EcomCart'
import EcomCheckout from './EcomCheckout'

function Ecommerce() {
  const [cart, setCart] = useState([])

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-slate-900 px-8 py-4 flex items-center justify-between flex-wrap gap-3">
        <Link to="/" className="text-green-400 font-extrabold text-xl tracking-tight">ShopReact</Link>
        <div className="flex gap-6">
          {[
            { to: '/ecommerce', label: 'Home', end: true },
            { to: '/ecommerce/products', label: 'Products' },
            { to: '/ecommerce/cart', label: `Cart${cart.length > 0 ? ` (${cart.length})` : ''}` },
            { to: '/ecommerce/checkout', label: 'Checkout' },
          ].map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `text-sm font-medium transition ${isActive ? 'text-white border-b-2 border-green-400 pb-0.5' : 'text-slate-400 hover:text-white'}`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>
      </nav>
      <div className="max-w-4xl mx-auto px-6 py-8">
        <Routes>
          <Route index element={<EcomHome />} />
          <Route path="products" element={<EcomProducts cart={cart} setCart={setCart} />} />
          <Route path="cart" element={<EcomCart cart={cart} setCart={setCart} />} />
          <Route path="checkout" element={<EcomCheckout cart={cart} />} />
        </Routes>
      </div>
    </div>
  )
}

export default Ecommerce
