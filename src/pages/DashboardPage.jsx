import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { courseAPI } from '../services/api'
import CourseList from '../components/CourseList'
import CourseForm from '../components/CourseForm'
import '../styles/DashboardPage.css'

const DashboardPage = () => {
  const { user, logout } = useAuth()
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingCourse, setEditingCourse] = useState(null)
  const [selectedCourse, setSelectedCourse] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  // Fetch all courses
  const fetchCourses = async () => {
    setLoading(true)
    setError('')
    try {
      const response = await courseAPI.getAll()
      setCourses(response.data)
    } catch (err) {
      setError('Failed to fetch courses. Please try again.')
      console.error('Fetch error:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCourses()
  }, [])

  // Handle create course
  const handleCreateCourse = async (courseData) => {
    try {
      await courseAPI.create(courseData)
      setShowForm(false)
      fetchCourses()
    } catch (err) {
      alert('Error creating course: ' + (err.response?.data?.message || 'Unknown error'))
    }
  }

  // Handle update course
  const handleUpdateCourse = async (courseData) => {
    try {
      await courseAPI.update(editingCourse.id, courseData)
      setEditingCourse(null)
      setShowForm(false)
      fetchCourses()
    } catch (err) {
      alert('Error updating course: ' + (err.response?.data?.message || 'Unknown error'))
    }
  }

  // Handle delete course
  const handleDeleteCourse = async (id) => {
    if (window.confirm('Are you sure you want to delete this course? This action cannot be undone.')) {
      try {
        await courseAPI.delete(id)
        fetchCourses()
      } catch (err) {
        alert('Error deleting course: ' + (err.response?.data?.message || 'Unknown error'))
      }
    }
  }

  // Handle view course details
  const handleViewCourse = async (id) => {
    try {
      const response = await courseAPI.getById(id)
      setSelectedCourse(response.data)
    } catch (err) {
      alert('Error fetching course details: ' + (err.response?.data?.message || 'Unknown error'))
    }
  }

  // Handle edit course
  const handleEditCourse = (course) => {
    setEditingCourse(course)
    setSelectedCourse(null)
    setShowForm(true)
  }

  // Handle cancel
  const handleCancel = () => {
    setShowForm(false)
    setEditingCourse(null)
    setSelectedCourse(null)
  }

  // Filter courses based on search
  const filteredCourses = courses.filter(course =>
    course.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.code?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <div>
            <h1>University Course Management</h1>
            <p>Welcome, <strong>{user?.name || user?.email}</strong></p>
          </div>
          <button onClick={logout} className="logout-btn">Logout</button>
        </div>
      </header>

      {/* Main Content */}
      <main className="dashboard-main">
        {error && <div className="error-banner">{error}</div>}

        {/* Control Panel */}
        <div className="control-panel">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search courses by name or code..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button onClick={() => setShowForm(true)} className="add-course-btn">
            + Add New Course
          </button>
        </div>

        {/* Content Area */}
        <div className="content-area">
          {/* Form or Details View */}
          {showForm ? (
            <div className="form-section">
              <CourseForm
                course={editingCourse}
                onSubmit={editingCourse ? handleUpdateCourse : handleCreateCourse}
                onCancel={handleCancel}
              />
            </div>
          ) : selectedCourse ? (
            <div className="course-details-section">
              <button onClick={() => setSelectedCourse(null)} className="back-btn">
                ← Back to List
              </button>
              <div className="course-details">
                <h2>{selectedCourse.name}</h2>
                <div className="details-grid">
                  <div className="detail-item">
                    <label>Course Code:</label>
                    <p>{selectedCourse.code}</p>
                  </div>
                  <div className="detail-item">
                    <label>Credits:</label>
                    <p>{selectedCourse.credits}</p>
                  </div>
                  <div className="detail-item">
                    <label>Instructor:</label>
                    <p>{selectedCourse.instructor}</p>
                  </div>
                  <div className="detail-item">
                    <label>Schedule:</label>
                    <p>{selectedCourse.schedule}</p>
                  </div>
                  <div className="detail-item">
                    <label>Capacity:</label>
                    <p>{selectedCourse.capacity} students</p>
                  </div>
                  <div className="detail-item">
                    <label>Status:</label>
                    <p><span className="status-badge">{selectedCourse.status}</span></p>
                  </div>
                  <div className="detail-item full-width">
                    <label>Description:</label>
                    <p>{selectedCourse.description}</p>
                  </div>
                </div>
                <div className="action-buttons">
                  <button onClick={() => handleEditCourse(selectedCourse)} className="edit-btn">
                    Edit Course
                  </button>
                  <button onClick={() => handleDeleteCourse(selectedCourse.id)} className="delete-btn">
                    Delete Course
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="courses-section">
              <CourseList
                courses={filteredCourses}
                loading={loading}
                onView={handleViewCourse}
                onEdit={handleEditCourse}
                onDelete={handleDeleteCourse}
              />
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default DashboardPage
