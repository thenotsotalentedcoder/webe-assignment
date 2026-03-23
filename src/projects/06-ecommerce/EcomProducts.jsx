const products = [
  { id: 1, name: 'Wireless Earbuds', price: 49, category: 'Electronics' },
  { id: 2, name: 'Leather Wallet', price: 35, category: 'Accessories' },
  { id: 3, name: 'Running Shoes', price: 89, category: 'Sports' },
  { id: 4, name: 'Sunglasses', price: 25, category: 'Accessories' },
  { id: 5, name: 'Smart Watch', price: 199, category: 'Electronics' },
  { id: 6, name: 'Gym Gloves', price: 18, category: 'Sports' },
]

function EcomProducts({ cart, setCart }) {
  const addToCart = (product) => {
    const exists = cart.find(c => c.id === product.id)
    if (exists) {
      setCart(cart.map(c => c.id === product.id ? { ...c, quantity: c.quantity + 1 } : c))
    } else {
      setCart([...cart, { ...product, quantity: 1 }])
    }
  }

  const isInCart = (id) => cart.some(c => c.id === id)

  return (
    <div>
      <h2 className="text-2xl font-extrabold text-slate-900 mb-6">Products</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {products.map(p => (
          <div key={p.id} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            <span className="text-xs bg-green-50 text-green-700 font-bold px-2 py-0.5 rounded-full border border-green-200 mb-3 inline-block">
              {p.category}
            </span>
            <h3 className="text-sm font-bold text-slate-800 mb-2">{p.name}</h3>
            <p className="text-lg font-extrabold text-green-600 mb-4">${p.price}</p>
            <button
              onClick={() => addToCart(p)}
              className={`w-full py-2 rounded-lg text-sm font-bold transition ${
                isInCart(p.id)
                  ? 'bg-green-100 text-green-700 border border-green-300 hover:bg-green-200'
                  : 'bg-green-600 text-white hover:bg-green-700'
              }`}
            >
              {isInCart(p.id) ? 'Add More' : 'Add to Cart'}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default EcomProducts
