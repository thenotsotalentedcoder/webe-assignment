import { useParams, Link } from 'react-router-dom'

function UniProfile({ students }) {
  const { id } = useParams()
  const student = students.find(s => s.id === Number(id))

  if (!student) {
    return (
      <div>
        <Link to="/university/students" className="text-sm text-sky-600 hover:underline font-semibold mb-6 inline-block">← Students</Link>
        <p className="text-slate-400">Student not found.</p>
      </div>
    )
  }

  const gpaColor = student.gpa >= 3.7 ? 'text-green-700' : student.gpa >= 3.0 ? 'text-blue-700' : student.gpa >= 2.0 ? 'text-yellow-700' : 'text-red-700'

  return (
    <div>
      <Link to="/university/students" className="text-sm text-sky-600 hover:underline font-semibold mb-6 inline-block">← Students</Link>
      <div className="bg-white border border-sky-100 rounded-2xl p-8 max-w-sm shadow-sm text-center">
        <div className="w-16 h-16 rounded-full bg-linear-to-br from-sky-600 to-sky-400 text-white text-2xl font-black flex items-center justify-center mx-auto mb-4">
          {student.name.charAt(0)}
        </div>
        <h1 className="text-xl font-extrabold text-slate-900 mb-1">{student.name}</h1>
        <p className="text-sm text-slate-400 mb-6">{student.major} · {student.year}</p>
        <div className="border border-sky-100 rounded-xl overflow-hidden text-left">
          {[
            ['Email', student.email],
            ['Age', student.age],
            ['GPA', student.gpa],
            ['Year', student.year],
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between px-4 py-3 border-b border-sky-50 last:border-0 text-sm">
              <span className="text-slate-400">{label}</span>
              <span className={`font-bold ${label === 'GPA' ? gpaColor : 'text-slate-800'}`}>{value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default UniProfile
