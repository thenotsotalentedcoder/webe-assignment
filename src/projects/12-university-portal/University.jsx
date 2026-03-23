import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import UniNav from './UniNav'
import UniHome from './UniHome'
import UniStudents from './UniStudents'
import UniAddStudent from './UniAddStudent'
import UniProfile from './UniProfile'

const initialStudents = [
  { id: 1, name: 'Taha Khan', age: 23, major: 'Computer Science', gpa: 3.8, email: 'taha@uni.edu', year: 'Junior' },
  { id: 2, name: 'Basit Ali', age: 22, major: 'Mechanical Engineering', gpa: 3.5, email: 'basit@uni.edu', year: 'Senior' },
  { id: 3, name: 'Naveed Ahmed', age: 23, major: 'Physics', gpa: 3.9, email: 'naveed@uni.edu', year: 'Sophomore' },
  { id: 4, name: 'Imran Khan', age: 21, major: 'Chemistry', gpa: 3.2, email: 'imran@uni.edu', year: 'Junior' },
]

function University() {
  const [students, setStudents] = useState(initialStudents)

  return (
    <div className="min-h-screen bg-slate-100">
      <UniNav />
      <div className="max-w-4xl mx-auto px-6 py-8">
        <Routes>
          <Route index element={<Navigate to="home" replace />} />
          <Route path="home" element={<UniHome students={students} />} />
          <Route path="students" element={<UniStudents students={students} />} />
          <Route path="add" element={<UniAddStudent students={students} setStudents={setStudents} />} />
          <Route path="profile/:id" element={<UniProfile students={students} />} />
        </Routes>
      </div>
    </div>
  )
}

export default University
