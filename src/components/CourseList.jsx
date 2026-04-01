import React from 'react'
import '../styles/CourseList.css'

const CourseList = ({ courses, loading, onView, onEdit, onDelete }) => {
  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading courses...</p>
      </div>
    )
  }

  if (courses.length === 0) {
    return (
      <div className="empty-state">
        <p>📚 No courses found. Create your first course to get started!</p>
      </div>
    )
  }

  return (
    <div className="course-list">
      <h2>Available Courses ({courses.length})</h2>
      
      <div className="courses-table-wrapper">
        <table className="courses-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Name</th>
              <th>Instructor</th>
              <th>Credits</th>
              <th>Capacity</th>
              <th>Schedule</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {courses.map(course => (
              <tr key={course.id} className={`status-${course.status}`}>
                <td><strong>{course.code}</strong></td>
                <td>{course.name}</td>
                <td>{course.instructor}</td>
                <td>{course.credits}</td>
                <td>{course.capacity}</td>
                <td>{course.schedule}</td>
                <td>
                  <span className={`status-badge status-${course.status}`}>
                    {course.status}
                  </span>
                </td>
                <td>
                  <div className="actions">
                    <button
                      className="view-btn"
                      onClick={() => onView(course.id)}
                      title="View Details"
                    >
                      👁️ View
                    </button>
                    <button
                      className="edit-btn"
                      onClick={() => onEdit(course)}
                      title="Edit Course"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => onDelete(course.id)}
                      title="Delete Course"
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
    </div>
  )
}

export default CourseList
