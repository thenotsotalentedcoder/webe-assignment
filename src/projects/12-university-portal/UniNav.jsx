import { NavLink, Link } from 'react-router-dom'

function UniNav() {
  return (
    <nav className="bg-slate-900 px-8 py-4 flex items-center justify-between flex-wrap gap-3">
      <Link to="/" className="text-sky-400 font-extrabold text-xl tracking-tight">UniPortal</Link>
      <div className="flex gap-6">
        {[
          { to: '/university/home', label: 'Home' },
          { to: '/university/students', label: 'Students' },
          { to: '/university/add', label: 'Add Student' },
        ].map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `text-sm font-medium transition pb-0.5 ${isActive ? 'text-white border-b-2 border-sky-400' : 'text-slate-400 hover:text-white'}`
            }
          >
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}

export default UniNav
