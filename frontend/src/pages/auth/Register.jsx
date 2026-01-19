import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, Link } from 'react-router-dom'
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  InputAdornment,
  IconButton,
  Grid,
  MenuItem,
  Stepper,
  Step,
  StepLabel,
} from '@mui/material'
import {
  Visibility,
  VisibilityOff,
  Person,
  Email,
  Lock,
  Phone,
  MedicalServices,
  ArrowBack,
  ArrowForward,
} from '@mui/icons-material'
import { registerUser, clearError } from '../../store/slices/authSlice'

const Register = () => {
  const [activeStep, setActiveStep] = useState(0)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [formData, setFormData] = useState({
    // Step 1
    role: 'patient',
    email: '',
    password: '',
    confirmPassword: '',
    // Step 2
    fullName: '',
    phone: '',
    dateOfBirth: '',
    gender: '',
    // Step 3 (Patient specific)
    bloodGroup: '',
    emergencyContact: '',
    address: '',
    // Step 3 (Doctor specific)
    specialization: '',
    qualification: '',
    experience: '',
    licenseNumber: '',
  })

  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error } = useSelector((state) => state.auth)

  const steps = ['Account Type', 'Personal Info', 'Additional Details']

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value,
    })
  }

  const handleNext = () => {
    setActiveStep((prevStep) => prevStep + 1)
  }

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    dispatch(clearError())

    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!')
      return
    }

    // Prepare user data based on role
    const userData = {
      email: formData.email,
      password: formData.password,
      role: formData.role,
      full_name: formData.fullName,
      phone: formData.phone,
      date_of_birth: formData.dateOfBirth,
      gender: formData.gender,
    }

    // Add role-specific data
    if (formData.role === 'patient') {
      Object.assign(userData, {
        blood_group: formData.bloodGroup,
        emergency_contact: formData.emergencyContact,
        address: formData.address,
      })
    } else if (formData.role === 'doctor') {
      Object.assign(userData, {
        specialization: formData.specialization,
        qualification: formData.qualification,
        experience_years: parseInt(formData.experience),
        license_number: formData.licenseNumber,
      })
    }

    const result = await dispatch(registerUser(userData))
    
    if (registerUser.fulfilled.match(result)) {
      navigate('/login')
    }
  }

  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <div className="space-y-6">
            <Typography variant="h6" className="font-semibold text-center mb-4">
              Choose Your Role
            </Typography>
            
            <TextField
              select
              fullWidth
              label="I am a"
              name="role"
              value={formData.role}
              onChange={handleChange}
              required
            >
              <MenuItem value="patient">Patient</MenuItem>
              <MenuItem value="doctor">Doctor</MenuItem>
              <MenuItem value="admin">Administrator</MenuItem>
            </TextField>

            <TextField
              fullWidth
              label="Email Address"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Email className="text-gray-400" />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              fullWidth
              label="Password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              value={formData.password}
              onChange={handleChange}
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock className="text-gray-400" />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              fullWidth
              label="Confirm Password"
              name="confirmPassword"
              type={showConfirmPassword ? 'text' : 'password'}
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock className="text-gray-400" />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      edge="end"
                    >
                      {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
          </div>
        )

      case 1:
        return (
          <div className="space-y-6">
            <Typography variant="h6" className="font-semibold text-center mb-4">
              Personal Information
            </Typography>

            <TextField
              fullWidth
              label="Full Name"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Person className="text-gray-400" />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              fullWidth
              label="Phone Number"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Phone className="text-gray-400" />
                  </InputAdornment>
                ),
              }}
            />

            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Date of Birth"
                  name="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  required
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  select
                  fullWidth
                  label="Gender"
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  required
                >
                  <MenuItem value="male">Male</MenuItem>
                  <MenuItem value="female">Female</MenuItem>
                  <MenuItem value="other">Other</MenuItem>
                  <MenuItem value="prefer-not-to-say">Prefer not to say</MenuItem>
                </TextField>
              </Grid>
            </Grid>
          </div>
        )

      case 2:
        if (formData.role === 'patient') {
          return (
            <div className="space-y-6">
              <Typography variant="h6" className="font-semibold text-center mb-4">
                Medical Information
              </Typography>

              <TextField
                select
                fullWidth
                label="Blood Group"
                name="bloodGroup"
                value={formData.bloodGroup}
                onChange={handleChange}
              >
                <MenuItem value="A+">A+</MenuItem>
                <MenuItem value="A-">A-</MenuItem>
                <MenuItem value="B+">B+</MenuItem>
                <MenuItem value="B-">B-</MenuItem>
                <MenuItem value="O+">O+</MenuItem>
                <MenuItem value="O-">O-</MenuItem>
                <MenuItem value="AB+">AB+</MenuItem>
                <MenuItem value="AB-">AB-</MenuItem>
              </TextField>

              <TextField
                fullWidth
                label="Emergency Contact"
                name="emergencyContact"
                value={formData.emergencyContact}
                onChange={handleChange}
              />

              <TextField
                fullWidth
                label="Address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                multiline
                rows={3}
              />
            </div>
          )
        } else if (formData.role === 'doctor') {
          return (
            <div className="space-y-6">
              <Typography variant="h6" className="font-semibold text-center mb-4">
                Professional Information
              </Typography>

              <TextField
                fullWidth
                label="Specialization"
                name="specialization"
                value={formData.specialization}
                onChange={handleChange}
                required
              />

              <TextField
                fullWidth
                label="Qualification"
                name="qualification"
                value={formData.qualification}
                onChange={handleChange}
                required
              />

              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Years of Experience"
                    name="experience"
                    type="number"
                    value={formData.experience}
                    onChange={handleChange}
                    required
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="License Number"
                    name="licenseNumber"
                    value={formData.licenseNumber}
                    onChange={handleChange}
                    required
                  />
                </Grid>
              </Grid>
            </div>
          )
        } else {
          return (
            <div className="space-y-6">
              <Typography variant="h6" className="font-semibold text-center mb-4">
                Administrative Information
              </Typography>
              
              <Alert severity="info">
                <Typography variant="body2">
                  Administrative accounts require manual approval from existing administrators.
                  Your registration will be reviewed within 24-48 hours.
                </Typography>
              </Alert>

              <TextField
                fullWidth
                label="Department"
                name="department"
                value={formData.department || ''}
                onChange={handleChange}
              />

              <TextField
                fullWidth
                label="Employee ID"
                name="employeeId"
                value={formData.employeeId || ''}
                onChange={handleChange}
              />
            </div>
          )
        }

      default:
        return <div>Unknown step</div>
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <Container maxWidth="md">
        <Paper elevation={6} className="rounded-2xl p-8">
          <div className="text-center mb-8">
            <MedicalServices className="text-5xl text-primary-600 mx-auto mb-4" />
            <Typography variant="h4" className="font-bold text-gray-800 mb-2">
              Create Account
            </Typography>
            <Typography variant="body1" className="text-gray-600">
              Join our healthcare community
            </Typography>
          </div>

          {error && (
            <Alert severity="error" className="mb-6">
              {error}
            </Alert>
          )}

          <Stepper activeStep={activeStep} className="mb-8">
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>

          <form onSubmit={activeStep === steps.length - 1 ? handleSubmit : (e) => { e.preventDefault(); handleNext(); }}>
            {renderStepContent(activeStep)}

            <Box className="flex justify-between mt-8">
              <Button
                disabled={activeStep === 0}
                onClick={handleBack}
                startIcon={<ArrowBack />}
              >
                Back
              </Button>

              {activeStep === steps.length - 1 ? (
                <Button
                  type="submit"
                  variant="contained"
                  disabled={loading}
                  endIcon={<MedicalServices />}
                  className="bg-primary-600 hover:bg-primary-700"
                >
                  {loading ? 'Creating Account...' : 'Create Account'}
                </Button>
              ) : (
                <Button
                  type="submit"
                  variant="contained"
                  endIcon={<ArrowForward />}
                  className="bg-primary-600 hover:bg-primary-700"
                >
                  Next
                </Button>
              )}
            </Box>
          </form>

          <div className="text-center mt-8 pt-6 border-t">
            <Typography variant="body2" className="text-gray-600">
              Already have an account?{' '}
              <Link
                to="/login"
                className="text-primary-600 hover:text-primary-800 font-semibold"
              >
                Sign in here
              </Link>
            </Typography>
          </div>

          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <Typography variant="caption" className="text-gray-600">
              <strong>Note:</strong> By creating an account, you agree to our Terms of Service and Privacy Policy.
              All medical information is stored securely and confidentially.
            </Typography>
          </div>
        </Paper>
      </Container>
    </div>
  )
}

export default Register