import React from 'react';
import * as XLSX from 'xlsx';

const StudentTable = ({ students, allStudents, onEdit, onDelete, loading, searchTerm, onSearchChange }) => {
  
  const downloadExcel = (dataToDownload = students) => {
    const worksheet = XLSX.utils.json_to_sheet(dataToDownload.map(student => ({
      Name: student.name,
      Email: student.email,
      Age: student.age
    })));
    
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Students');
    
    const fileName = searchTerm ? 'filtered_students.xlsx' : 'all_students.xlsx';
    XLSX.writeFile(workbook, fileName);
  };

  if (loading) {
    return (
      <div className="table-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>⏳ Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="table-container">
      <div className="table-header">
        <h2>👥 Students List ({students.length})</h2>
        <div className="table-controls">
          <input
            type="text"
            placeholder="🔍 Search students..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="search-input"
          />
          <button 
            onClick={() => downloadExcel(students)} 
            className="btn btn-success"
            disabled={students.length === 0}
          >
            📥 Download {searchTerm ? 'Filtered' : 'All'} ({students.length})
          </button>
        </div>
      </div>

      {students.length === 0 ? (
        <div className="no-data">
          <p>😔 {searchTerm ? 'No students found matching your search' : 'No students available'}</p>
          {searchTerm && (
            <button onClick={() => onSearchChange('')} className="btn btn-secondary">
              Clear Search
            </button>
          )}
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="students-table">
            <thead>
              <tr>
                <th>👤 Name</th>
                <th>📧 Email</th>
                <th>🎂 Age</th>
                <th>⚡ Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map(student => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.age}</td>
                  <td>
                    <div className="action-buttons">
                      <button 
                        onClick={() => onEdit(student)} 
                        className="btn btn-edit"
                        title="Edit Student"
                      >
                        ✏️ Edit
                      </button>
                      <button 
                        onClick={() => onDelete(student.id)} 
                        className="btn btn-delete"
                        title="Delete Student"
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default StudentTable;