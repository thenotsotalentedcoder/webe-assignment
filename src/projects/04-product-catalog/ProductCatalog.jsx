import { useState } from 'react'
import { Link } from 'react-router-dom'

const products = [
  { id: 1, name: 'Wireless Headphones', price: 79, category: 'Electronics' },
  { id: 2, name: 'Running Shoes', price: 55, category: 'Sports' },
  { id: 3, name: 'Coffee Maker', price: 45, category: 'Kitchen' },
  { id: 4, name: 'Yoga Mat', price: 25, category: 'Sports' },
  { id: 5, name: 'Mechanical Keyboard', price: 120, category: 'Electronics' },
  { id: 6, name: 'Water Bottle', price: 18, category: 'Sports' },
  { id: 7, name: 'Desk Lamp', price: 35, category: 'Home' },
  { id: 8, name: 'Blender', price: 60, category: 'Kitchen' },
  { id: 9, name: 'Notebook Set', price: 12, category: 'Stationery' },
  { id: 10, name: 'USB Hub', price: 28, category: 'Electronics' },
  { id: 11, name: 'Backpack', price: 65, category: 'Travel' },
  { id: 12, name: 'Toaster', price: 30, category: 'Kitchen' },
]

function ProductCatalog() {
  const [search, setSearch] = useState('')
  const [maxPrice, setMaxPrice] = useState('')

  const filtered = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
    const matchesPrice = maxPrice === '' || p.price <= Number(maxPrice)
    return matchesSearch && matchesPrice
  })

  return (
    <div className="min-h-screen bg-orange-50 px-6 py-10">
      <div className="max-w-4xl mx-auto">
        <Link to="/" className="text-sm text-slate-500 hover:text-slate-800 font-medium mb-6 inline-block">← Home</Link>
        <h1 className="text-3xl font-extrabold text-orange-900 mb-6">Product Catalog</h1>

        <div className="flex gap-3 mb-4 flex-wrap">
          <input
            type="text"
            placeholder="Search by name or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 min-w-48 px-4 py-2.5 border-2 border-orange-200 rounded-lg text-sm focus:outline-none focus:border-orange-400 bg-white"
          />
          <input
            type="number"
            placeholder="Max price ($)"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            min="0"
            className="w-36 px-4 py-2.5 border-2 border-orange-200 rounded-lg text-sm focus:outline-none focus:border-orange-400 bg-white"
          />
        </div>

        <p className="text-xs text-orange-700 font-medium mb-5">{filtered.length} product{filtered.length !== 1 ? 's' : ''} found</p>

        {filtered.length === 0 ? (
          <p className="text-center text-orange-400 mt-10">No products match your filters.</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {filtered.map(p => (
              <div key={p.id} className="bg-white border border-orange-100 rounded-xl p-4 shadow-sm hover:shadow-md transition relative overflow-hidden">
                <div className="absolute bottom-0 left-0 w-full h-1 bg-linear-to-r from-orange-400 to-amber-300"></div>
                <span className="text-xs bg-orange-50 text-orange-600 font-bold px-2 py-0.5 rounded-full border border-orange-200 mb-2 inline-block">
                  {p.category}
                </span>
                <h3 className="text-sm font-bold text-slate-800 mb-2">{p.name}</h3>
                <p className="text-base font-extrabold text-orange-500">${p.price}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ProductCatalog
