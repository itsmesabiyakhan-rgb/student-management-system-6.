
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [students, setStudents] = useState(
    () => JSON.parse(localStorage.getItem('students')) || []
  )
  const [name, setName] = useState('')
  const [roll, setRoll] = useState('')
  const [course, setCourse] = useState('')
  const [search, setSearch] = useState('')
  const [editId, setEditId] = useState(null)

  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(students))
  }, [students])

  function saveStudent(e) {
    e.preventDefault()
    if (!name.trim() || !roll.trim() || !course.trim()) {
      alert('Please fill all fields')
      return
    }

    if (editId !== null) {
      setStudents(students.map(s =>
        s.id === editId ? { ...s, name, roll, course } : s
      ))
      setEditId(null)
    } else {
      setStudents([...students, {
        id: Date.now(), name, roll, course
      }])
    }

    setName('')
    setRoll('')
    setCourse('')
  }

  function editStudent(s) {
    setName(s.name)
    setRoll(s.roll)
    setCourse(s.course)
    setEditId(s.id)
  }

  function deleteStudent(id) {
    setStudents(students.filter(s => s.id !== id))
  }

  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.roll.toLowerCase().includes(search.toLowerCase()) ||
    s.course.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="container">
      <h1>Student Management System</h1>

      <form onSubmit={saveStudent}>
        <input placeholder="Student Name" value={name}
          onChange={e => setName(e.target.value)} />
        <input placeholder="Roll Number" value={roll}
          onChange={e => setRoll(e.target.value)} />
        <input placeholder="Course" value={course}
          onChange={e => setCourse(e.target.value)} />

        <button type="submit">
          {editId !== null ? 'Update Student' : 'Add Student'}
        </button>
      </form>

      <h2>Student List</h2>

      <input placeholder="Search Student..."
        value={search}
        onChange={e => setSearch(e.target.value)} />

      {filtered.map(s => (
        <div className="student" key={s.id}>
          <span>{s.name} | {s.roll} | {s.course}</span>
          <button onClick={() => editStudent(s)}>Edit</button>
          <button onClick={() => deleteStudent(s.id)}>Delete</button>
        </div>
      ))}
    </div>
  )
}

export default App
