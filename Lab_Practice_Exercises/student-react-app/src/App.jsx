import { createContext, useContext, useEffect, useRef, useState } from 'react'
import axios from 'axios'
import { Link, Navigate, Route, BrowserRouter as Router, Routes, useParams } from 'react-router-dom'
import './App.css'

const API = 'http://localhost:8080/students'
const AuthContext = createContext(null)

const sampleStudents = [
  { studentId: 1, studentName: 'Asha Rao', department: 'CSE', email: 'asha@example.com', marks: 88 },
  { studentId: 2, studentName: 'Rohan Singh', department: 'ECE', email: 'rohan@example.com', marks: 76 },
  { studentId: 3, studentName: 'Meera Nair', department: 'CSE', email: 'meera@example.com', marks: 92 },
  { studentId: 4, studentName: 'Arun Das', department: 'MECH', email: 'arun@example.com', marks: 64 },
  { studentId: 5, studentName: 'Kavya Jain', department: 'EEE', email: 'kavya@example.com', marks: 81 },
]

function Header() {
  return <header className="app-header"><h1>Student Management</h1><nav><Link to="/">Home</Link><Link to="/students">Students</Link><Link to="/courses">Courses</Link><Link to="/about">About</Link></nav></header>
}

function StudentCard({ student, onEdit, onDelete }) {
  return <article className="student-card"><h3>{student.studentName}</h3><p>ID: {student.studentId}</p><p>{student.department}</p><p>Marks: {student.marks}</p><button onClick={() => onEdit(student)}>Edit</button><button className="danger" onClick={() => onDelete(student.studentId)}>Delete</button></article>
}

function StudentForm({ selected, onSaved, onCancel }) {
  const [form, setForm] = useState(selected || { studentName: '', department: '', email: '', marks: 0 })
  useEffect(() => setForm(selected || { studentName: '', department: '', email: '', marks: 0 }), [selected])
  const nameRef = useRef(null)
  useEffect(() => nameRef.current?.focus(), [])

  function submit(event) {
    event.preventDefault()
    onSaved({ ...form, marks: Number(form.marks) })
  }

  return <form className="student-form" onSubmit={submit}>
    <input ref={nameRef} required placeholder="Student name" value={form.studentName} onChange={e => setForm({ ...form, studentName: e.target.value })} />
    <input required placeholder="Department" value={form.department} onChange={e => setForm({ ...form, department: e.target.value })} />
    <input required type="email" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
    <input required type="number" min="0" max="100" placeholder="Marks" value={form.marks} onChange={e => setForm({ ...form, marks: e.target.value })} />
    <button type="submit">Save Student</button>{selected && <button type="button" onClick={onCancel}>Cancel</button>}
  </form>
}

function StudentDashboard() {
  const [students, setStudents] = useState([])
  const [selected, setSelected] = useState(null)
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [backendAvailable, setBackendAvailable] = useState(true)

  async function load() {
    setLoading(true)
    setError('')
    try {
      const response = await axios.get(API)
      setStudents(response.data)
      setBackendAvailable(true)
    } catch {
      setBackendAvailable(false)
      setError('Backend unavailable; showing demonstration data.')
      setStudents(sampleStudents)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  async function saveStudent(form) {
    if (!backendAvailable) {
      if (form.studentId) {
        setStudents(items => items.map(item => item.studentId === form.studentId ? { ...item, ...form } : item))
      } else {
        setStudents(items => [...items, { ...form, studentId: Math.max(0, ...items.map(item => item.studentId)) + 1 }])
      }
      setSelected(null)
      setError('')
      return
    }
    try {
      if (form.studentId) await axios.put(`${API}/${form.studentId}`, form)
      else await axios.post(API, form)
      setSelected(null)
      await load()
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save student.')
    }
  }

  async function deleteStudent(id) {
    if (!backendAvailable) {
      setStudents(items => items.filter(item => item.studentId !== id))
      setSelected(null)
      setError('')
      return
    }
    try {
      await axios.delete(`${API}/${id}`)
      await load()
    } catch (err) {
      setError(err.response?.data?.message || 'Could not delete student.')
    }
  }

  const visible = students.filter(student =>
    `${student.studentName} ${student.department}`.toLowerCase().includes(query.toLowerCase()))

  return <main>
    <h2>Student Dashboard</h2>
    {loading && <p>Loading students...</p>}
    {error && <p className="error">{error}</p>}
    <StudentForm selected={selected} onSaved={saveStudent} onCancel={() => setSelected(null)} />
    <input className="search" placeholder="Search students" value={query} onChange={e => setQuery(e.target.value)} />
    <section className="student-grid">{visible.map(student => <StudentCard key={student.studentId} student={student} onEdit={setSelected} onDelete={deleteStudent} />)}</section>
  </main>
}

function StudentDetails() {
  const { id } = useParams()
  const student = sampleStudents.find(item => item.studentId === Number(id))
  return <main><h2>Student Details</h2>{student ? <p>{student.studentName} - {student.department} - {student.marks}</p> : <p>Student not found.</p>}</main>
}

function ProtectedStudent() {
  const auth = useContext(AuthContext)
  return auth.user ? <StudentDashboard /> : <Navigate to="/" replace />
}

function App() {
  const [user, setUser] = useState({ name: 'Student' })
  return <AuthContext.Provider value={{ user, setUser }}>
    <Router><Header />
      <Routes>
        <Route path="/" element={<main><h2>Welcome to the Student Management System</h2><p>Explore React components, state, routing and Spring REST integration.</p></main>} />
        <Route path="/students" element={<ProtectedStudent />} />
        <Route path="/students/:id" element={<StudentDetails />} />
        <Route path="/courses" element={<main><h2>Courses</h2><p>Java, React, Spring Boot and Angular.</p></main>} />
        <Route path="/about" element={<main><h2>About</h2><p>WTN Full Stack Practice Application.</p></main>} />
      </Routes>
      <footer>Wipro TalentNext Lab Practice</footer>
    </Router>
  </AuthContext.Provider>
}

export { Header, StudentCard, StudentForm }
export default App
