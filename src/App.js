import React, { useState } from 'react';
import StudentForm from './components/StudentForm';
import StudentTable from './components/StudentTable';
import ConfirmDialog from './components/ConfirmDialog';
import './styles/App.css';

const initialStudents = [
  { id: 1, name: 'Rahul Sharma', email: 'rahul@example.com', age: 20 },
  { id: 2, name: 'Priya Singh', email: 'priya@example.com', age: 22 },
  { id: 3, name: 'Amit Kumar', email: 'amit@example.com', age: 21 }
];

function App() {
  const [students, setStudents] = useState(initialStudents);
  const [editingStudent, setEditingStudent] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Debug: Console mein students array print karo
  console.log('Current Students Array:', students);
  console.log('Total Students Count:', students.length);

  const simulateLoading = (callback) => {
    setLoading(true);
    setTimeout(() => {
      callback();
      setLoading(false);
    }, 800);
  };

  const addStudent = (student) => {
    simulateLoading(() => {
      const newStudent = {
        ...student,
        id: students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1
      };
      setStudents([...students, newStudent]);
    });
  };

  const updateStudent = (updatedStudent) => {
    simulateLoading(() => {
      setStudents(students.map(s => s.id === updatedStudent.id ? updatedStudent : s));
      setEditingStudent(null);
    });
  };

  const deleteStudent = (id) => {
    simulateLoading(() => {
      setStudents(students.filter(s => s.id !== id));
      setDeleteId(null);
    });
  };

  const handleEdit = (student) => {
    setEditingStudent(student);
  };

  const handleDeleteClick = (id) => {
    setDeleteId(id);
  };

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.age.toString().includes(searchTerm)
  );

  return (
    <div className="App">
      <div className="container">
        <header className="header">
          <h1>📚 Students Management System</h1>
          <p>Manage your students with ease</p>
        </header>

        <StudentForm
          onSubmit={editingStudent ? updateStudent : addStudent}
          editingStudent={editingStudent}
          onCancel={() => setEditingStudent(null)}
          loading={loading}
        />

        <StudentTable
          students={filteredStudents}
          allStudents={students}
          onEdit={handleEdit}
          onDelete={handleDeleteClick}
          loading={loading}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />

        {deleteId && (
          <ConfirmDialog
            message="Are you sure you want to delete this student?"
            onConfirm={() => deleteStudent(deleteId)}
            onCancel={() => setDeleteId(null)}
          />
        )}
      </div>
    </div>
  );
}

export default App;
