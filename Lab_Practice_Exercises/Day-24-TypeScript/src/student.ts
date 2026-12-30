export interface Student {
  studentId: number
  studentName: string
  department: string
  marks: number
}

export function calculateAverage(students: Student[]): number {
  if (students.length === 0) return 0
  const total = students.reduce((sum, student) => sum + student.marks, 0)
  return total / students.length
}

export function findTopStudent(students: Student[]): Student | undefined {
  return students.reduce<Student | undefined>(
    (top, student) => !top || student.marks > top.marks ? student : top,
    undefined,
  )
}
