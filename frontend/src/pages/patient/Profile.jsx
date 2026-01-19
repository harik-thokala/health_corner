import { useState } from 'react'
import {
  Paper,
  Typography,
  Box,
  Grid,
  TextField,
  Button,
  Avatar,
  Card,
  CardContent,
  Divider,
  Alert,
  InputAdornment,
} from '@mui/material'
import {
  Person,
  Email,
  Phone,
  LocationOn,
  CalendarToday,
  LocalHospital,
  Edit,
  Save,
  Lock,
} from '@mui/icons-material'

const PatientProfile = () => {
  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 234 567 8900',
    address: '123 Main St, New York, NY 10001',
    dateOfBirth: '1985-05-15',
    bloodGroup: 'O+',
    gender: 'Male',
    emergencyContact: '+1 234 567 8901',
    insuranceProvider: 'HealthCare Plus',
    insuranceId: 'HCP-123456789',
  })

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    })
  }

  const handleSave = () => {
    setIsEditing(false)
    // In real app, you would save to backend here
    console.log('Profile saved:', profile)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Box className="flex justify-between items-center">
        <div>
          <Typography variant="h4" className="font-bold text-gray-800">
            My Profile
          </Typography>
          <Typography variant="body1" className="text-gray-600">
            Manage your personal information
          </Typography>
        </div>
        <Button
          variant={isEditing ? "contained" : "outlined"}
          startIcon={isEditing ? <Save /> : <Edit />}
          onClick={isEditing ? handleSave : () => setIsEditing(true)}
          className={isEditing ? "bg-primary-600 hover:bg-primary-700" : ""}
        >
          {isEditing ? 'Save Changes' : 'Edit Profile'}
        </Button>
      </Box>

      <Grid container spacing={3}>
        {/* Left Column - Profile Info */}
        <Grid item xs={12} lg={8}>
          <Paper className="p-6">
            <Typography variant="h6" className="font-bold mb-6">
              Personal Information
            </Typography>
            
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Box className="flex items-center space-x-4">
                  <Avatar
                    sx={{ width: 100, height: 100, fontSize: '2rem' }}
                    className="bg-primary-100 text-primary-600"
                  >
                    {profile.name.charAt(0)}
                  </Avatar>
                  <div>
                    <Typography variant="h5" className="font-bold">
                      {profile.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Patient ID: P-123456
                    </Typography>
                    {isEditing && (
                      <Button size="small" className="mt-2">
                        Change Photo
                      </Button>
                    )}
                  </div>
                </Box>
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Full Name"
                  name="name"
                  value={profile.name}
                  onChange={handleChange}
                  disabled={!isEditing}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Person />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Email Address"
                  name="email"
                  type="email"
                  value={profile.email}
                  onChange={handleChange}
                  disabled={!isEditing}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Email />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Phone Number"
                  name="phone"
                  value={profile.phone}
                  onChange={handleChange}
                  disabled={!isEditing}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Phone />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Date of Birth"
                  name="dateOfBirth"
                  type="date"
                  value={profile.dateOfBirth}
                  onChange={handleChange}
                  disabled={!isEditing}
                  InputLabelProps={{ shrink: true }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <CalendarToday />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Address"
                  name="address"
                  value={profile.address}
                  onChange={handleChange}
                  disabled={!isEditing}
                  multiline
                  rows={2}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LocationOn />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
            </Grid>

            <Divider className="my-6" />

            <Typography variant="h6" className="font-bold mb-6">
              Medical Information
            </Typography>

            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Blood Group"
                  name="bloodGroup"
                  value={profile.bloodGroup}
                  onChange={handleChange}
                  disabled={!isEditing}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LocalHospital />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  select
                  label="Gender"
                  name="gender"
                  value={profile.gender}
                  onChange={handleChange}
                  disabled={!isEditing}
                  SelectProps={{
                    native: true,
                  }}
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </TextField>
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Emergency Contact"
                  name="emergencyContact"
                  value={profile.emergencyContact}
                  onChange={handleChange}
                  disabled={!isEditing}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Phone />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* Right Column - Insurance & Security */}
        <Grid item xs={12} lg={4}>
          <Paper className="p-6 mb-6">
            <Typography variant="h6" className="font-bold mb-6">
              Insurance Information
            </Typography>
            
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Insurance Provider"
                  name="insuranceProvider"
                  value={profile.insuranceProvider}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Insurance ID"
                  name="insuranceId"
                  value={profile.insuranceId}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </Grid>

              <Grid item xs={12}>
                <Alert severity="info" className="mt-4">
                  <Typography variant="body2">
                    Insurance coverage verified. Next renewal: 2024-12-31
                  </Typography>
                </Alert>
              </Grid>
            </Grid>
          </Paper>

          <Paper className="p-6">
            <Typography variant="h6" className="font-bold mb-6">
              Account Security
            </Typography>
            
            <Box className="space-y-4">
              <Button
                fullWidth
                variant="outlined"
                startIcon={<Lock />}
                onClick={() => {/* Change password logic */}}
              >
                Change Password
              </Button>

              <Button
                fullWidth
                variant="outlined"
                color="error"
                onClick={() => {/* Delete account logic */}}
              >
                Delete Account
              </Button>

              <Divider className="my-4" />

              <Card variant="outlined">
                <CardContent>
                  <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                    Account Status
                  </Typography>
                  <Typography variant="body2" className="text-green-600 font-medium">
                    ✓ Active
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Member since: 2023-01-15
                  </Typography>
                </CardContent>
              </Card>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </div>
  )
}

export default PatientProfile