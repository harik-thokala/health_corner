import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptor
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error.response?.data || error.message)
  }
)

export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  logout: () => api.post('/auth/logout'),
}

export const patientAPI = {
  getAppointments: () => api.get('/patient/appointments'),
  bookAppointment: (data) => api.post('/patient/appointments', data),
  cancelAppointment: (id) => api.delete(`/patient/appointments/${id}`),
  getMedicalRecords: () => api.get('/patient/medical-records'),
  updateProfile: (data) => api.put('/patient/profile', data),
}

export const doctorAPI = {
  getSchedule: () => api.get('/doctor/schedule'),
  getPatients: () => api.get('/doctor/patients'),
  getAppointments: () => api.get('/doctor/appointments'),
  updateAvailability: (data) => api.put('/doctor/availability', data),
  writePrescription: (data) => api.post('/doctor/prescriptions', data),
}

export const adminAPI = {
  getDoctors: () => api.get('/admin/doctors'),
  addDoctor: (data) => api.post('/admin/doctors', data),
  updateDoctor: (id, data) => api.put(`/admin/doctors/${id}`, data),
  deleteDoctor: (id) => api.delete(`/admin/doctors/${id}`),
  getPatients: () => api.get('/admin/patients'),
  getAnalytics: () => api.get('/admin/analytics'),
}

export default api