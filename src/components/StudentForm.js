import React, { useState, useEffect } from 'react';

const StudentForm = ({ onSubmit, editingStudent, onCancel, loading }) => {
  const [formData, setFormData] = useState({ name: '', email: '', age: '' });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingStudent) {
      setFormData({ 
        name: editingStudent.name, 
        email: editingStudent.email, 
        age: editingStudent.age.toString() 
      });
    } else {
      setFormData({ name: '', email: '', age: '' });
    }
    setErrors({});
  }, [editingStudent]);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.age) newErrors.age = 'Age is required';
    else if (isNaN(formData.age) || formData.age < 1 || formData.age > 150) newErrors.age = 'Age must be between 1-150';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    
    if (Object.keys(newErrors).length === 0) {
      const studentData = { ...formData, age: parseInt(formData.age) };
      if (editingStudent) studentData.id = editingStudent.id;
      onSubmit(studentData);
      if (!editingStudent) setFormData({ name: '', email: '', age: '' });
    }
  };

  return (
    <div className="form-container">
      <h2>{editingStudent ? '✏️ Edit Student' : '➕ Add New Student'}</h2>
      <form onSubmit={handleSubmit} className="student-form">
        <div className="form-group">
          <label>Name *</label>
          <input 
            type="text" 
            value={formData.name} 
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            className={errors.name ? 'error' : ''}
            disabled={loading}
          />
          {errors.name && <span className="error-message">{errors.name}</span>}
        </div>
        
        <div className="form-group">
          <label>Email *</label>
          <input 
            type="email" 
            value={formData.email} 
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            className={errors.email ? 'error' : ''}
            disabled={loading}
          />
          {errors.email && <span className="error-message">{errors.email}</span>}
        </div>
        
        <div className="form-group">
          <label>Age *</label>
          <input 
            type="number" 
            value={formData.age} 
            onChange={(e) => setFormData({...formData, age: e.target.value})}
            className={errors.age ? 'error' : ''}
            disabled={loading}
          />
          {errors.age && <span className="error-message">{errors.age}</span>}
        </div>
        
        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? '⏳ Processing...' : editingStudent ? '💾 Update' : '➕ Add Student'}
          </button>
          {editingStudent && (
            <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={loading}>
              ❌ Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default StudentForm;