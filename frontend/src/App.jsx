import { Routes, Route, Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Layout from './pages/Layout'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'


// Patient Pages
import PatientDashboard from './pages/patient/Dashboard'
import PatientAppointments from './pages/patient/Appointments'
import PatientMedicalRecords from './pages/patient/MedicalRecords'
import PatientProfile from './pages/patient/Profile'

// Doctor Pages
import DoctorDashboard from './pages/doctor/Dashboard'
import DoctorSchedule from './pages/doctor/Schedule'
import DoctorPatientsList from './pages/doctor/PatientsList'
import DoctorAppointments from './pages/doctor/Appointments'

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard'
import ManageDoctors from './pages/admin/ManageDoctors'
import ManagePatients from './pages/admin/ManagePatients'
import SystemAnalytics from './pages/admin/SystemAnalytics'

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, isAuthenticated } = useSelector((state) => state.auth)
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }
  
  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    return <Navigate to={`/${user?.role}/dashboard`} replace />
  }
  
  return children
}

// Index Redirect Component
const IndexRedirect = () => {
  const { user } = useSelector((state) => state.auth)
  return <Navigate to={`/${user?.role}/dashboard`} replace />
}

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Protected Routes */}
        <Route path="/" element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }>
          {/* Default redirect based on role */}
          <Route index element={
            <ProtectedRoute>
              <IndexRedirect />
            </ProtectedRoute>
          } />
          
          {/* Patient Routes */}
          <Route path="patient/dashboard" element={
            <ProtectedRoute allowedRoles={['patient']}>
              <PatientDashboard />
            </ProtectedRoute>
          } />
          <Route path="patient/appointments" element={
            <ProtectedRoute allowedRoles={['patient']}>
              <PatientAppointments />
            </ProtectedRoute>
          } />
          <Route path="patient/medical-records" element={
            <ProtectedRoute allowedRoles={['patient']}>
              <PatientMedicalRecords />
            </ProtectedRoute>
          } />
          <Route path="patient/profile" element={
            <ProtectedRoute allowedRoles={['patient']}>
              <PatientProfile />
            </ProtectedRoute>
          } />
          
          {/* Doctor Routes */}
          <Route path="doctor/dashboard" element={
            <ProtectedRoute allowedRoles={['doctor']}>
              <DoctorDashboard />
            </ProtectedRoute>
          } />
          <Route path="doctor/schedule" element={
            <ProtectedRoute allowedRoles={['doctor']}>
              <DoctorSchedule />
            </ProtectedRoute>
          } />
          <Route path="doctor/patients" element={
            <ProtectedRoute allowedRoles={['doctor']}>
              <DoctorPatientsList />
            </ProtectedRoute>
          } />
          <Route path="doctor/appointments" element={
            <ProtectedRoute allowedRoles={['doctor']}>
              <DoctorAppointments />
            </ProtectedRoute>
          } />
          
          {/* Admin Routes */}
          <Route path="admin/dashboard" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          } />
          <Route path="admin/doctors" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <ManageDoctors />
            </ProtectedRoute>
          } />
          <Route path="admin/patients" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <ManagePatients />
            </ProtectedRoute>
          } />
          <Route path="admin/analytics" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <SystemAnalytics />
            </ProtectedRoute>
          } />
        </Route>
        
        {/* Catch all route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

export default App