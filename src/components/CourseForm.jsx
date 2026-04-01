import React, { useState } from 'react'
import '../styles/CourseForm.css'

const CourseForm = ({ course, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState(course || {
    code: '',
    name: '',
    credits: 3,
    instructor: '',
    schedule: '',
    capacity: 30,
    description: '',
    status: 'active'
  })

  const [errors, setErrors] = useState({})

  const validateForm = () => {
    const newErrors = {}
    if (!formData.code) newErrors.code = 'Course code is required'
    if (!formData.name) newErrors.name = 'Course name is required'
    if (!formData.credits || formData.credits < 1) newErrors.credits = 'Credits must be at least 1'
    if (!formData.instructor) newErrors.instructor = 'Instructor is required'
    if (!formData.schedule) newErrors.schedule = 'Schedule is required'
    if (!formData.capacity || formData.capacity < 1) newErrors.capacity = 'Capacity must be at least 1'
    if (!formData.description) newErrors.description = 'Description is required'
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'credits' || name === 'capacity' ? parseInt(value) : value
    }))
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validateForm()) {
      onSubmit(formData)
    }
  }

  return (
    <div className="course-form">
      <h2>{course ? 'Edit Course' : 'Add New Course'}</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="code">Course Code *</label>
            <input
              type="text"
              id="code"
              name="code"
              value={formData.code}
              onChange={handleChange}
              placeholder="e.g., CS101"
              maxLength="20"
            />
            {errors.code && <span className="error">{errors.code}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="name">Course Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g., Introduction to Computer Science"
              maxLength="100"
            />
            {errors.name && <span className="error">{errors.name}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="credits">Credits *</label>
            <input
              type="number"
              id="credits"
              name="credits"
              value={formData.credits}
              onChange={handleChange}
              min="1"
              max="6"
            />
            {errors.credits && <span className="error">{errors.credits}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="capacity">Capacity (Students) *</label>
            <input
              type="number"
              id="capacity"
              name="capacity"
              value={formData.capacity}
              onChange={handleChange}
              min="1"
              max="300"
            />
            {errors.capacity && <span className="error">{errors.capacity}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="instructor">Instructor Name *</label>
            <input
              type="text"
              id="instructor"
              name="instructor"
              value={formData.instructor}
              onChange={handleChange}
              placeholder="e.g., Dr. John Smith"
              maxLength="100"
            />
            {errors.instructor && <span className="error">{errors.instructor}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="schedule">Schedule *</label>
            <input
              type="text"
              id="schedule"
              name="schedule"
              value={formData.schedule}
              onChange={handleChange}
              placeholder="e.g., MWF 9:00 AM - 10:30 AM"
              maxLength="50"
            />
            {errors.schedule && <span className="error">{errors.schedule}</span>}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="archived">Archived</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="description">Description *</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter course description"
            rows="4"
            maxLength="500"
          />
          {errors.description && <span className="error">{errors.description}</span>}
          <small>{formData.description.length}/500</small>
        </div>

        <div className="form-actions">
          <button type="submit" className="submit-btn">
            {course ? 'Update Course' : 'Create Course'}
          </button>
          <button type="button" onClick={onCancel} className="cancel-btn">
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default CourseForm
