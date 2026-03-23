import { Link } from 'react-router-dom'

function UniStudents({ students }) {
  return (
    <div>
      <h1 className="text-2xl font-extrabold text-slate-900 mb-6">All Students</h1>
      {students.length === 0 ? (
        <p className="text-slate-400 text-sm">No students yet. <Link to="/university/add" className="text-sky-600 font-semibold">Add one</Link></p>
      ) : (
        <div className="overflow-x-auto rounded-xl shadow-sm">
          <table className="w-full bg-white text-sm">
            <thead>
              <tr className="bg-slate-900 text-sky-300">
                {['#', 'Name', 'Major', 'Year', 'GPA', 'Action'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {students.map((s, i) => (
                <tr key={s.id} className="border-b border-sky-50 hover:bg-sky-50 transition">
                  <td className="px-4 py-3 text-slate-400">{i + 1}</td>
                  <td className="px-4 py-3 font-semibold text-slate-800">{s.name}</td>
                  <td className="px-4 py-3 text-slate-600">{s.major}</td>
                  <td className="px-4 py-3 text-slate-600">{s.year}</td>
                  <td className="px-4 py-3 font-bold text-sky-700">{s.gpa}</td>
                  <td className="px-4 py-3">
                    <Link to={`/university/profile/${s.id}`} className="text-sky-600 font-bold text-xs hover:underline">
                      View Profile
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default UniStudents
