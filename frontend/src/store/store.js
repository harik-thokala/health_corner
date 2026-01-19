import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
// Remove appointmentSlice import if not needed
// import appointmentReducer from './slices/appointmentSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    // appointments: appointmentReducer, // Comment out or remove this line
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
})