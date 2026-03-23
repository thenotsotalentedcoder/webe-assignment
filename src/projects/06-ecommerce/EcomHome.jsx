import { Link } from 'react-router-dom'

function EcomHome() {
  return (
    <div className="text-center py-20">
      <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Welcome to ShopReact</h1>
      <p className="text-slate-500 mb-8 text-lg">Discover our curated collection of quality products.</p>
      <Link to="/ecommerce/products" className="inline-block px-8 py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition">
        Shop Now
      </Link>
    </div>
  )
}

export default EcomHome
