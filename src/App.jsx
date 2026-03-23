import { Routes, Route, Link } from 'react-router-dom'

import Counter from './projects/01-counter-history/Counter'
import Todo from './projects/02-todo-app/Todo'
import Registration from './projects/03-user-registration/Registration'
import ProductCatalog from './projects/04-product-catalog/ProductCatalog'
import StudentMarks from './projects/05-student-marks/StudentMarks'
import Ecommerce from './projects/06-ecommerce/Ecommerce'
import Quiz from './projects/07-quiz-app/Quiz'
import Temperature from './projects/08-temperature-converter/Temperature'
import ShoppingCart from './projects/09-shopping-cart/ShoppingCart'
import Dashboard from './projects/10-dashboard-tabs/Dashboard'
import Blog from './projects/11-blog-mini/Blog'
import University from './projects/12-university-portal/University'

const projects = [
  { path: '/counter', label: 'Counter with History', desc: 'Increment, decrement, reset with history log' },
  { path: '/todo', label: 'Todo App', desc: 'Add, toggle, and delete tasks' },
  { path: '/registration', label: 'User Registration', desc: 'Register users and display as cards' },
  { path: '/products', label: 'Product Catalog', desc: 'Search and filter static products' },
  { path: '/marks', label: 'Student Marks', desc: 'Sortable and filterable marks table' },
  { path: '/ecommerce', label: 'E-commerce App', desc: 'Multi-page shop with cart and checkout' },
  { path: '/quiz', label: 'Quiz App', desc: '5-question quiz with scoring' },
  { path: '/temperature', label: 'Temperature Converter', desc: 'Bidirectional °C ↔ °F with history' },
  { path: '/cart', label: 'Shopping Cart', desc: 'Add items, manage quantities, see total' },
  { path: '/dashboard', label: 'Dashboard Tabs', desc: 'Profile, settings, and orders tabs' },
  { path: '/blog', label: 'Blog Mini-App', desc: 'Post list and detail pages' },
  { path: '/university', label: 'University Portal', desc: 'Students management with nested routes' },
]

function Home() {
  return (
    <div className="min-h-screen bg-slate-100 px-6 py-10">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-4 mb-2">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">React Mini Projects</h1>
          <div className="bg-slate-900 rounded-xl px-5 py-3 flex flex-col items-end gap-1">
            <span className="text-amber-400 font-bold text-lg leading-tight">Malik Muzammil Arman</span>
            <span className="text-slate-400 text-sm font-medium">CT-23045 &nbsp;|&nbsp; BCIT-SEC A</span>
          </div>
        </div>
        <p className="text-slate-500 text-sm mb-10">12 projects built with React + Vite</p>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, i) => (
            <Link
              to={p.path}
              key={p.path}
              className="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 border-l-4 border-l-amber-400 flex flex-col gap-2 no-underline"
            >
              <span className="text-xs font-extrabold text-amber-500 tracking-widest uppercase">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h2 className="text-sm font-bold text-slate-900">{p.label}</h2>
              <p className="text-xs text-slate-500 leading-relaxed">{p.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/counter" element={<Counter />} />
      <Route path="/todo" element={<Todo />} />
      <Route path="/registration" element={<Registration />} />
      <Route path="/products" element={<ProductCatalog />} />
      <Route path="/marks" element={<StudentMarks />} />
      <Route path="/ecommerce/*" element={<Ecommerce />} />
      <Route path="/quiz" element={<Quiz />} />
      <Route path="/temperature" element={<Temperature />} />
      <Route path="/cart" element={<ShoppingCart />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/blog/*" element={<Blog />} />
      <Route path="/university/*" element={<University />} />
    </Routes>
  )
}

export default App
