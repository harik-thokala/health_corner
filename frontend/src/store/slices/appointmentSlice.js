import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

const API_URL = 'http://localhost:5000/api'

// Async Thunks
export const fetchAppointments = createAsyncThunk(
  'appointments/fetchAppointments',
  async ({ role, userId }, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_URL}/${role}/appointments`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      })
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch appointments')
    }
  }
)

export const bookAppointment = createAsyncThunk(
  'appointments/bookAppointment',
  async (appointmentData, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_URL}/appointments`, appointmentData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      })
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to book appointment')
    }
  }
)

export const updateAppointment = createAsyncThunk(
  'appointments/updateAppointment',
  async ({ id, status }, { rejectWithValue }) => {
    try {
      const response = await axios.put(
        `${API_URL}/appointments/${id}`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      )
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update appointment')
    }
  }
)

export const cancelAppointment = createAsyncThunk(
  'appointments/cancelAppointment',
  async (id, { rejectWithValue }) => {
    try {
      await axios.delete(`${API_URL}/appointments/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      })
      return id
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to cancel appointment')
    }
  }
)

const appointmentSlice = createSlice({
  name: 'appointments',
  initialState: {
    appointments: [],
    loading: false,
    error: null,
    selectedAppointment: null,
  },
  reducers: {
    setSelectedAppointment: (state, action) => {
      state.selectedAppointment = action.payload
    },
    clearError: (state) => {
      state.error = null
    },
    addMockAppointment: (state, action) => {
      state.appointments.push(action.payload)
    },
    updateMockAppointment: (state, action) => {
      const index = state.appointments.findIndex(app => app.id === action.payload.id)
      if (index !== -1) {
        state.appointments[index] = { ...state.appointments[index], ...action.payload }
      }
    },
    deleteMockAppointment: (state, action) => {
      state.appointments = state.appointments.filter(app => app.id !== action.payload)
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch appointments
      .addCase(fetchAppointments.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchAppointments.fulfilled, (state, action) => {
        state.loading = false
        state.appointments = action.payload
      })
      .addCase(fetchAppointments.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
        
        // Mock data for demo purposes
        state.appointments = [
          {
            id: 1,
            patientName: 'John Smith',
            doctorName: 'Dr. Sarah Johnson',
            date: '2024-01-15',
            time: '10:00 AM',
            type: 'Follow-up',
            status: 'confirmed',
            symptoms: 'Diabetes management',
            patientId: 'P-1234',
            doctorId: 'D-001',
          },
          {
            id: 2,
            patientName: 'Emma Wilson',
            doctorName: 'Dr. Michael Chen',
            date: '2024-01-18',
            time: '2:30 PM',
            type: 'New Patient',
            status: 'pending',
            symptoms: 'Hypertension evaluation',
            patientId: 'P-1235',
            doctorId: 'D-002',
          },
        ]
      })
      
      // Book appointment
      .addCase(bookAppointment.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(bookAppointment.fulfilled, (state, action) => {
        state.loading = false
        state.appointments.push(action.payload)
      })
      .addCase(bookAppointment.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Update appointment
      .addCase(updateAppointment.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(updateAppointment.fulfilled, (state, action) => {
        state.loading = false
        const index = state.appointments.findIndex(app => app.id === action.payload.id)
        if (index !== -1) {
          state.appointments[index] = action.payload
        }
      })
      .addCase(updateAppointment.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Cancel appointment
      .addCase(cancelAppointment.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(cancelAppointment.fulfilled, (state, action) => {
        state.loading = false
        state.appointments = state.appointments.filter(app => app.id !== action.payload)
      })
      .addCase(cancelAppointment.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const {
  setSelectedAppointment,
  clearError,
  addMockAppointment,
  updateMockAppointment,
  deleteMockAppointment,
} = appointmentSlice.actions

export default appointmentSlice.reducer