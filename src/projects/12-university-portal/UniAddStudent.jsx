import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const emptyForm = { name: '', age: '', major: '', gpa: '', email: '', year: 'Freshman' }

function UniAddStudent({ students, setStudents }) {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const navigate = useNavigate()

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Name is required'
    if (!form.age || isNaN(form.age)) errs.age = 'Valid age required'
    if (!form.major.trim()) errs.major = 'Major is required'
    if (!form.gpa || isNaN(form.gpa) || form.gpa < 0 || form.gpa > 4) errs.gpa = 'GPA must be 0–4'
    if (!form.email.trim()) errs.email = 'Email is required'
    return errs
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setStudents([...students, { ...form, id: Date.now(), age: Number(form.age), gpa: Number(form.gpa) }])
    navigate('/university/students')
  }

  const fields = [
    { label: 'Full Name', name: 'name', type: 'text', placeholder: 'Student name' },
    { label: 'Age', name: 'age', type: 'number', placeholder: 'Age' },
    { label: 'Major', name: 'major', type: 'text', placeholder: 'e.g. Computer Science' },
    { label: 'GPA (0–4)', name: 'gpa', type: 'number', placeholder: '3.5', step: '0.1' },
    { label: 'Email', name: 'email', type: 'email', placeholder: 'student@uni.edu' },
  ]

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-slate-900 mb-6">Add Student</h1>
      <form onSubmit={handleSubmit} className="bg-white border border-sky-100 rounded-2xl p-7 max-w-lg shadow-sm">
        {fields.map(f => (
          <div key={f.name} className="mb-4">
            <label className="block text-xs font-bold text-sky-700 uppercase tracking-wide mb-1">{f.label}</label>
            <input
              name={f.name}
              type={f.type}
              value={form[f.name]}
              onChange={handleChange}
              placeholder={f.placeholder}
              step={f.step}
              className="w-full px-4 py-2.5 border-2 border-sky-100 rounded-lg text-sm focus:outline-none focus:border-sky-400"
            />
            {errors[f.name] && <p className="text-red-500 text-xs mt-1">{errors[f.name]}</p>}
          </div>
        ))}
        <div className="mb-6">
          <label className="block text-xs font-bold text-sky-700 uppercase tracking-wide mb-1">Year</label>
          <select
            name="year"
            value={form.year}
            onChange={handleChange}
            className="w-full px-4 py-2.5 border-2 border-sky-100 rounded-lg text-sm focus:outline-none focus:border-sky-400"
          >
            <option>Freshman</option>
            <option>Sophomore</option>
            <option>Junior</option>
            <option>Senior</option>
          </select>
        </div>
        <div className="flex gap-3">
          <button type="submit" className="px-6 py-2.5 bg-sky-600 text-white font-bold rounded-lg hover:bg-sky-700 transition text-sm">
            Add Student
          </button>
          <button
            type="button"
            onClick={() => navigate('/university/students')}
            className="px-6 py-2.5 bg-slate-100 text-slate-600 font-bold rounded-lg border border-slate-300 hover:bg-slate-200 transition text-sm"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default UniAddStudent
