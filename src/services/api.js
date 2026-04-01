import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL?.trim() || 'http://localhost:3001/api'
const STORAGE_KEYS = {
  user: 'user',
  token: 'token',
  courses: 'demoCourses'
}

const DEMO_USER = {
  id: 1,
  name: 'Admin User',
  email: 'admin@example.com',
  role: 'supervisor'
}

const DEMO_TOKEN = 'demo-token'
const DEMO_CREDENTIALS = {
  email: 'admin@example.com',
  password: 'adminpassword123'
}

const DEFAULT_COURSES = [
  {
    id: 1,
    code: 'CSC101',
    name: 'Introduction to Computer Science',
    credits: 3,
    instructor: 'Dr. Sarah Johnson',
    schedule: 'Mon/Wed 09:00 - 10:30',
    capacity: 45,
    description: 'Foundational concepts in computing, algorithms, and problem-solving.',
    status: 'active'
  },
  {
    id: 2,
    code: 'MAT202',
    name: 'Discrete Mathematics',
    credits: 4,
    instructor: 'Prof. David Ndlovu',
    schedule: 'Tue/Thu 11:00 - 12:30',
    capacity: 40,
    description: 'Logic, sets, relations, combinatorics, and graph theory for computing students.',
    status: 'active'
  },
  {
    id: 3,
    code: 'INF305',
    name: 'Database Systems',
    credits: 3,
    instructor: 'Dr. Emily Chen',
    schedule: 'Fri 13:00 - 16:00',
    capacity: 35,
    description: 'Relational databases, SQL, normalization, and introductory database design.',
    status: 'inactive'
  }
]

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(STORAGE_KEYS.token)
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

const shouldUseMockApi = () => !import.meta.env.VITE_API_URL

const isNetworkError = (error) => !error?.response

const clone = (value) => JSON.parse(JSON.stringify(value))

const readCourses = () => {
  const storedCourses = localStorage.getItem(STORAGE_KEYS.courses)

  if (!storedCourses) {
    localStorage.setItem(STORAGE_KEYS.courses, JSON.stringify(DEFAULT_COURSES))
    return clone(DEFAULT_COURSES)
  }

  try {
    return JSON.parse(storedCourses)
  } catch {
    localStorage.setItem(STORAGE_KEYS.courses, JSON.stringify(DEFAULT_COURSES))
    return clone(DEFAULT_COURSES)
  }
}

const writeCourses = (courses) => {
  localStorage.setItem(STORAGE_KEYS.courses, JSON.stringify(courses))
}

const mockResponse = (data) => Promise.resolve({ data })

const mockLogin = async (email, password) => {
  const normalizedEmail = email.trim().toLowerCase()

  if (
    normalizedEmail !== DEMO_CREDENTIALS.email ||
    password !== DEMO_CREDENTIALS.password
  ) {
    throw {
      response: {
        data: {
          message: 'Invalid email or password. Use the test credentials shown below the form.'
        }
      }
    }
  }

  return mockResponse({
    token: DEMO_TOKEN,
    user: DEMO_USER
  })
}

const mockCoursesApi = {
  getAll: async () => mockResponse(readCourses()),
  getById: async (id) => {
    const course = readCourses().find((item) => String(item.id) === String(id))

    if (!course) {
      throw {
        response: {
          data: {
            message: 'Course not found.'
          }
        }
      }
    }

    return mockResponse(course)
  },
  create: async (courseData) => {
    const courses = readCourses()
    const nextId = courses.length > 0 ? Math.max(...courses.map((course) => Number(course.id) || 0)) + 1 : 1
    const newCourse = { ...courseData, id: nextId }
    const updatedCourses = [...courses, newCourse]
    writeCourses(updatedCourses)
    return mockResponse(newCourse)
  },
  update: async (id, courseData) => {
    const courses = readCourses()
    const updatedCourses = courses.map((course) =>
      String(course.id) === String(id) ? { ...course, ...courseData, id: course.id } : course
    )
    const updatedCourse = updatedCourses.find((course) => String(course.id) === String(id))

    if (!updatedCourse) {
      throw {
        response: {
          data: {
            message: 'Course not found.'
          }
        }
      }
    }

    writeCourses(updatedCourses)
    return mockResponse(updatedCourse)
  },
  delete: async (id) => {
    const courses = readCourses()
    const updatedCourses = courses.filter((course) => String(course.id) !== String(id))

    if (updatedCourses.length === courses.length) {
      throw {
        response: {
          data: {
            message: 'Course not found.'
          }
        }
      }
    }

    writeCourses(updatedCourses)
    return mockResponse({ success: true })
  }
}

export const authAPI = {
  login: async (email, password) => {
    if (shouldUseMockApi()) {
      return mockLogin(email, password)
    }

    try {
      return await api.post('/auth/login', { email, password })
    } catch (error) {
      if (isNetworkError(error)) {
        return mockLogin(email, password)
      }
      throw error
    }
  }
}

export const courseAPI = {
  getAll: async () => {
    if (shouldUseMockApi()) {
      return mockCoursesApi.getAll()
    }

    try {
      return await api.get('/courses')
    } catch (error) {
      if (isNetworkError(error)) {
        return mockCoursesApi.getAll()
      }
      throw error
    }
  },
  getById: async (id) => {
    if (shouldUseMockApi()) {
      return mockCoursesApi.getById(id)
    }

    try {
      return await api.get(`/courses/${id}`)
    } catch (error) {
      if (isNetworkError(error)) {
        return mockCoursesApi.getById(id)
      }
      throw error
    }
  },
  create: async (courseData) => {
    if (shouldUseMockApi()) {
      return mockCoursesApi.create(courseData)
    }

    try {
      return await api.post('/courses', courseData)
    } catch (error) {
      if (isNetworkError(error)) {
        return mockCoursesApi.create(courseData)
      }
      throw error
    }
  },
  update: async (id, courseData) => {
    if (shouldUseMockApi()) {
      return mockCoursesApi.update(id, courseData)
    }

    try {
      return await api.put(`/courses/${id}`, courseData)
    } catch (error) {
      if (isNetworkError(error)) {
        return mockCoursesApi.update(id, courseData)
      }
      throw error
    }
  },
  delete: async (id) => {
    if (shouldUseMockApi()) {
      return mockCoursesApi.delete(id)
    }

    try {
      return await api.delete(`/courses/${id}`)
    } catch (error) {
      if (isNetworkError(error)) {
        return mockCoursesApi.delete(id)
      }
      throw error
    }
  }
}

export default api
