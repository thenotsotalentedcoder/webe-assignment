import { useState } from 'react'
import { Link } from 'react-router-dom'

const emptyForm = { name: '', email: '', age: '', role: 'Student' }

function Registration() {
  const [form, setForm] = useState(emptyForm)
  const [users, setUsers] = useState([])
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Name is required'
    if (!form.email.trim()) errs.email = 'Email is required'
    if (!form.age || isNaN(form.age) || Number(form.age) < 1) errs.age = 'Valid age required'
    return errs
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setUsers([...users, { ...form, id: Date.now() }])
    setForm(emptyForm)
    setErrors({})
  }

  return (
    <div className="min-h-screen bg-rose-50 px-6 py-10">
      <div className="max-w-2xl mx-auto">
        <Link to="/" className="text-sm text-slate-500 hover:text-slate-800 font-medium mb-6 inline-block">← Home</Link>
        <h1 className="text-3xl font-extrabold text-rose-900 mb-8">User Registration</h1>

        <form onSubmit={handleSubmit} className="bg-white border border-rose-100 rounded-2xl p-7 mb-10 shadow-sm">
          {[
            { label: 'Name', name: 'name', type: 'text', placeholder: 'Full name' },
            { label: 'Email', name: 'email', type: 'email', placeholder: 'email@example.com' },
            { label: 'Age', name: 'age', type: 'number', placeholder: 'Age' },
          ].map(f => (
            <div key={f.name} className="mb-4">
              <label className="block text-xs font-bold text-rose-700 uppercase tracking-wide mb-1">{f.label}</label>
              <input
                name={f.name}
                type={f.type}
                value={form[f.name]}
                onChange={handleChange}
                placeholder={f.placeholder}
                className="w-full px-4 py-2.5 border-2 border-rose-100 rounded-lg text-sm focus:outline-none focus:border-rose-400 bg-white"
              />
              {errors[f.name] && <p className="text-red-500 text-xs mt-1">{errors[f.name]}</p>}
            </div>
          ))}
          <div className="mb-5">
            <label className="block text-xs font-bold text-rose-700 uppercase tracking-wide mb-1">Role</label>
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="w-full px-4 py-2.5 border-2 border-rose-100 rounded-lg text-sm focus:outline-none focus:border-rose-400 bg-white"
            >
              <option>Student</option>
              <option>Teacher</option>
              <option>Admin</option>
              <option>Guest</option>
            </select>
          </div>
          <button type="submit" className="px-7 py-2.5 bg-rose-600 text-white font-bold rounded-lg hover:bg-rose-700 transition text-sm">
            Register
          </button>
        </form>

        {users.length > 0 && (
          <div>
            <h2 className="text-sm font-bold text-rose-800 uppercase tracking-wide mb-4">Registered Users ({users.length})</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {users.map(u => (
                <div key={u.id} className="bg-white border border-rose-100 rounded-xl p-5 text-center shadow-sm">
                  <div className="w-12 h-12 rounded-full bg-linear-to-br from-rose-500 to-pink-400 text-white text-xl font-black flex items-center justify-center mx-auto mb-3">
                    {u.name.charAt(0).toUpperCase()}
                  </div>
                  <h3 className="text-sm font-bold text-slate-800 mb-1">{u.name}</h3>
                  <p className="text-xs text-rose-600 mb-1">{u.email}</p>
                  <p className="text-xs text-slate-500 mb-2">Age: {u.age}</p>
                  <span className="text-xs bg-rose-100 text-rose-600 font-bold px-3 py-1 rounded-full">{u.role}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Registration
