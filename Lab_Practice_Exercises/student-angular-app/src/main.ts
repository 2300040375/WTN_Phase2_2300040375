import './style.css'

interface Student {
  studentId: number
  studentName: string
  department: string
  email: string
  marks: number
}

const API = 'http://localhost:8080/students'
let students: Student[] = [
  { studentId: 1, studentName: 'Asha Rao', department: 'CSE', email: 'asha@example.com', marks: 88 },
  { studentId: 2, studentName: 'Rohan Singh', department: 'ECE', email: 'rohan@example.com', marks: 76 },
]
let backendAvailable = false
let editingId: number | null = null
const app = document.querySelector<HTMLDivElement>('#app')!

function render() {
  app.innerHTML = `
    <header><h1>Student Management</h1><p>Angular exercise: components, templates, services and CRUD</p></header>
    <main>
      <section class="panel">
        <h2>${editingId ? 'Edit Student' : 'Add Student'}</h2>
        <form id="student-form">
          <input name="studentName" placeholder="Student name" required />
          <input name="department" placeholder="Department" required />
          <input name="email" type="email" placeholder="Email" required />
          <input name="marks" type="number" min="0" max="100" placeholder="Marks" required />
          <button type="submit">${editingId ? 'Update Student' : 'Add Student'}</button>
          ${editingId ? '<button id="cancel" type="button" class="secondary">Cancel</button>' : ''}
        </form>
      </section>
      <section>
        <div class="toolbar"><h2>Students</h2><input id="search" placeholder="Search students" /></div>
        <div id="status">${backendAvailable ? 'Connected to Spring Boot API' : 'Demo mode - start the backend on port 8080'}</div>
        <div class="grid" id="student-grid"></div>
      </section>
    </main>
  `

  const form = document.querySelector<HTMLFormElement>('#student-form')!
  const search = document.querySelector<HTMLInputElement>('#search')!

  if (editingId) {
    const selected = students.find(student => student.studentId === editingId)!
    ;(form.elements.namedItem('studentName') as HTMLInputElement).value = selected.studentName
    ;(form.elements.namedItem('department') as HTMLInputElement).value = selected.department
    ;(form.elements.namedItem('email') as HTMLInputElement).value = selected.email
    ;(form.elements.namedItem('marks') as HTMLInputElement).value = String(selected.marks)
  }

  form.addEventListener('submit', saveStudent)
  search.addEventListener('input', () => renderGrid(search.value))
  document.querySelector('#cancel')?.addEventListener('click', () => {
    editingId = null
    render()
  })
  renderGrid()
}

function renderGrid(query = '') {
  const grid = document.querySelector<HTMLDivElement>('#student-grid')!
  const visible = students.filter(student =>
    `${student.studentName} ${student.department}`.toLowerCase().includes(query.toLowerCase()))
  grid.innerHTML = visible.map(student => `
    <article class="card">
      <h3>${student.studentName}</h3>
      <p>Department: ${student.department}</p>
      <p>Marks: ${student.marks}</p>
      <p>${student.email}</p>
      <button class="edit" data-id="${student.studentId}">Edit</button>
      <button class="danger" data-id="${student.studentId}">Delete</button>
    </article>
  `).join('')

  grid.querySelectorAll<HTMLButtonElement>('.edit').forEach(button =>
    button.addEventListener('click', () => {
      editingId = Number(button.dataset.id)
      render()
    }))
  grid.querySelectorAll<HTMLButtonElement>('.danger').forEach(button =>
    button.addEventListener('click', () => deleteStudent(Number(button.dataset.id))))
}

async function saveStudent(event: SubmitEvent) {
  event.preventDefault()
  const form = event.currentTarget as HTMLFormElement
  const data = new FormData(form)
  const student = {
    studentName: String(data.get('studentName')),
    department: String(data.get('department')),
    email: String(data.get('email')),
    marks: Number(data.get('marks')),
  }

  try {
    if (editingId && backendAvailable) {
      const response = await fetch(`${API}/${editingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(student),
      })
      if (!response.ok) throw new Error(await response.text())
      const updated = await response.json() as Student
      students = students.map(item => item.studentId === editingId ? updated : item)
    } else if (editingId) {
      students = students.map(item => item.studentId === editingId ? { ...item, ...student } : item)
    } else if (backendAvailable) {
      const response = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(student),
      })
      if (!response.ok) throw new Error(await response.text())
      students = [...students, await response.json() as Student]
    } else {
      const studentId = Math.max(0, ...students.map(item => item.studentId)) + 1
      students = [...students, { studentId, ...student }]
    }
  } catch (error) {
    document.querySelector('#status')!.textContent =
      error instanceof Error ? `Could not save: ${error.message}` : 'Could not save student'
  }
  editingId = null
  render()
}

async function deleteStudent(id: number) {
  if (backendAvailable) {
    const response = await fetch(`${API}/${id}`, { method: 'DELETE' })
    if (!response.ok) return
  }
  students = students.filter(student => student.studentId !== id)
  editingId = null
  render()
}

async function loadStudents() {
  try {
    const response = await fetch(API)
    if (!response.ok) throw new Error('API request failed')
    students = await response.json() as Student[]
    backendAvailable = true
  } catch {
    backendAvailable = false
  }
  render()
}

loadStudents()
