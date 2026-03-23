import { useState } from 'react'
import { Link } from 'react-router-dom'

const students = [
  { id: 1, name: 'Saim Ali', math: 88, science: 92, english: 76 },
  { id: 2, name: 'Uzair Khan', math: 72, science: 65, english: 80 },
  { id: 3, name: 'Waris Akhtar', math: 95, science: 88, english: 91 },
  { id: 4, name: 'Raza Ahmed', math: 60, science: 70, english: 68 },
  { id: 5, name: 'Asim Kamal', math: 85, science: 78, english: 90 },
  { id: 6, name: 'Omer Farooq', math: 55, science: 62, english: 58 },
  { id: 7, name: 'Junaid Butt', math: 93, science: 97, english: 89 },
]

const getGrade = (avg) => {
  if (avg >= 90) return { g: 'A', cls: 'bg-green-100 text-green-800' }
  if (avg >= 80) return { g: 'B', cls: 'bg-blue-100 text-blue-800' }
  if (avg >= 70) return { g: 'C', cls: 'bg-yellow-100 text-yellow-800' }
  if (avg >= 60) return { g: 'D', cls: 'bg-orange-100 text-orange-800' }
  return { g: 'F', cls: 'bg-red-100 text-red-800' }
}

function StudentMarks() {
  const [sortBy, setSortBy] = useState('name')
  const [filterSubject, setFilterSubject] = useState('total')

  const withTotals = students.map(s => ({ ...s, total: s.math + s.science + s.english }))

  const sorted = [...withTotals].sort((a, b) => {
    if (sortBy === 'name') return a.name.localeCompare(b.name)
    return b[sortBy] - a[sortBy]
  })

  const subjects = ['math', 'science', 'english', 'total']

  return (
    <div className="min-h-screen bg-sky-50 px-6 py-10">
      <div className="max-w-4xl mx-auto">
        <Link to="/" className="text-sm text-slate-500 hover:text-slate-800 font-medium mb-6 inline-block">← Home</Link>
        <h1 className="text-3xl font-extrabold text-sky-900 mb-6">Student Marks</h1>

        <div className="flex gap-5 mb-6 flex-wrap">
          <div className="flex items-center gap-2">
            <label className="text-xs font-bold text-sky-700 uppercase tracking-wide">Sort by:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 border-2 border-sky-200 rounded-lg text-sm focus:outline-none focus:border-sky-500 bg-white"
            >
              <option value="name">Name</option>
              <option value="total">Total</option>
              <option value="math">Math</option>
              <option value="science">Science</option>
              <option value="english">English</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-xs font-bold text-sky-700 uppercase tracking-wide">Highlight:</label>
            <select
              value={filterSubject}
              onChange={(e) => setFilterSubject(e.target.value)}
              className="px-3 py-2 border-2 border-sky-200 rounded-lg text-sm focus:outline-none focus:border-sky-500 bg-white"
            >
              {subjects.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl shadow-sm">
          <table className="w-full bg-white text-sm">
            <thead>
              <tr className="bg-sky-700 text-white">
                <th className="px-4 py-3 text-left font-bold text-xs uppercase tracking-wide">#</th>
                <th className="px-4 py-3 text-left font-bold text-xs uppercase tracking-wide">Name</th>
                {subjects.slice(0, 3).map(s => (
                  <th key={s} className={`px-4 py-3 text-left font-bold text-xs uppercase tracking-wide ${filterSubject === s ? 'bg-sky-500' : ''}`}>
                    {s}
                  </th>
                ))}
                <th className={`px-4 py-3 text-left font-bold text-xs uppercase tracking-wide ${filterSubject === 'total' ? 'bg-sky-500' : ''}`}>Total</th>
                <th className="px-4 py-3 text-left font-bold text-xs uppercase tracking-wide">Grade</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((s, i) => {
                const { g, cls } = getGrade(s.total / 3)
                return (
                  <tr key={s.id} className="border-b border-sky-50 hover:bg-sky-50 transition">
                    <td className="px-4 py-3 text-slate-500">{i + 1}</td>
                    <td className="px-4 py-3 font-semibold text-slate-800">{s.name}</td>
                    {['math', 'science', 'english'].map(sub => (
                      <td key={sub} className={`px-4 py-3 ${filterSubject === sub ? 'bg-sky-100 font-bold text-sky-700' : 'text-slate-700'}`}>
                        {s[sub]}
                      </td>
                    ))}
                    <td className={`px-4 py-3 ${filterSubject === 'total' ? 'bg-sky-100 font-bold text-sky-700' : 'text-slate-700'}`}>
                      {s.total}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-extrabold px-2.5 py-1 rounded-full ${cls}`}>{g}</span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default StudentMarks
