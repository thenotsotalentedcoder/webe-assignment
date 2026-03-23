import { Link } from 'react-router-dom'

function UniHome({ students }) {
  const avgGpa = students.length
    ? (students.reduce((sum, s) => sum + s.gpa, 0) / students.length).toFixed(2)
    : '—'

  return (
    <div className="text-center py-10">
      <h1 className="text-3xl font-extrabold text-slate-900 mb-3">Welcome to UniPortal</h1>
      <p className="text-slate-500 mb-10">Manage students, view profiles, and keep academic records up to date.</p>

      <div className="flex gap-5 justify-center flex-wrap mb-10">
        {[
          { label: 'Total Students', value: students.length },
          { label: 'Average GPA', value: avgGpa },
          { label: 'Departments', value: 4 },
        ].map(({ label, value }) => (
          <div key={label} className="bg-white border border-sky-200 rounded-2xl px-10 py-6 flex flex-col items-center gap-1 shadow-sm">
            <span className="text-4xl font-black text-sky-600">{value}</span>
            <span className="text-xs text-slate-400 font-bold uppercase tracking-wide">{label}</span>
          </div>
        ))}
      </div>

      <div className="flex gap-3 justify-center">
        <Link to="/university/students" className="px-6 py-2.5 bg-sky-600 text-white font-bold rounded-lg hover:bg-sky-700 transition text-sm">
          View All Students
        </Link>
        <Link to="/university/add" className="px-6 py-2.5 bg-slate-100 text-slate-700 font-bold rounded-lg border border-slate-300 hover:bg-slate-200 transition text-sm">
          Add Student
        </Link>
      </div>
    </div>
  )
}

export default UniHome
