import { useState } from 'react'
import {
  Paper,
  Typography,
  Box,
  Button,
  Tabs,
  Tab,
  Grid,
  Card,
  CardContent,
  Avatar,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  InputAdornment,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Divider,
} from '@mui/material'
import {
  Add,
  CalendarToday,
  AccessTime,
  Person,
  LocalHospital,
  Edit,
  Delete,
  Search,
  FilterList,
  VideoCall,
  MoreVert,
} from '@mui/icons-material'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { TimePicker } from '@mui/x-date-pickers/TimePicker'
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'

const PatientAppointments = () => {
  const [tabValue, setTabValue] = useState(0)
  const [openDialog, setOpenDialog] = useState(false)
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [selectedTime, setSelectedTime] = useState(new Date())

  const appointments = {
    upcoming: [
      {
        id: 1,
        doctor: 'Dr. Sarah Johnson',
        specialization: 'Cardiology',
        date: '2024-01-15',
        time: '10:00 AM',
        status: 'confirmed',
        type: 'In-person',
        symptoms: 'Chest pain evaluation',
      },
      {
        id: 2,
        doctor: 'Dr. Michael Chen',
        specialization: 'Neurology',
        date: '2024-01-18',
        time: '2:30 PM',
        status: 'pending',
        type: 'Teleconsultation',
        symptoms: 'Migraine follow-up',
      },
    ],
    past: [
      {
        id: 3,
        doctor: 'Dr. Emily Wilson',
        specialization: 'Dermatology',
        date: '2024-01-05',
        time: '11:15 AM',
        status: 'completed',
        type: 'In-person',
        symptoms: 'Skin rash treatment',
      },
    ],
    cancelled: [
      {
        id: 4,
        doctor: 'Dr. James Brown',
        specialization: 'Orthopedics',
        date: '2024-01-08',
        time: '3:00 PM',
        status: 'cancelled',
        type: 'In-person',
        symptoms: 'Knee pain consultation',
      },
    ],
  }

  const doctors = [
    { id: 1, name: 'Dr. Sarah Johnson', specialization: 'Cardiology' },
    { id: 2, name: 'Dr. Michael Chen', specialization: 'Neurology' },
    { id: 3, name: 'Dr. Emily Wilson', specialization: 'Dermatology' },
    { id: 4, name: 'Dr. James Brown', specialization: 'Orthopedics' },
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'success'
      case 'pending':
        return 'warning'
      case 'completed':
        return 'info'
      case 'cancelled':
        return 'error'
      default:
        return 'default'
    }
  }

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Box className="flex justify-between items-center">
        <div>
          <Typography variant="h4" className="font-bold text-gray-800">
            My Appointments
          </Typography>
          <Typography variant="body1" className="text-gray-600">
            Manage your healthcare appointments
          </Typography>
        </div>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => setOpenDialog(true)}
          className="bg-primary-600 hover:bg-primary-700"
        >
          Book Appointment
        </Button>
      </Box>

      {/* Stats */}
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent className="text-center">
              <Typography color="text.secondary" gutterBottom>
                Upcoming
              </Typography>
              <Typography variant="h3" className="font-bold text-blue-600">
                {appointments.upcoming.length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent className="text-center">
              <Typography color="text.secondary" gutterBottom>
                Completed
              </Typography>
              <Typography variant="h3" className="font-bold text-green-600">
                {appointments.past.length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent className="text-center">
              <Typography color="text.secondary" gutterBottom>
                Cancelled
              </Typography>
              <Typography variant="h3" className="font-bold text-red-600">
                {appointments.cancelled.length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent className="text-center">
              <Typography color="text.secondary" gutterBottom>
                Total
              </Typography>
              <Typography variant="h3" className="font-bold text-gray-800">
                {appointments.upcoming.length + appointments.past.length + appointments.cancelled.length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Tabs */}
      <Paper>
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          className="border-b"
        >
          <Tab label="Upcoming" />
          <Tab label="Past" />
          <Tab label="Cancelled" />
        </Tabs>

        <Box className="p-6">
          {/* Search Bar */}
          <Box className="flex items-center justify-between mb-6">
            <TextField
              placeholder="Search appointments..."
              size="small"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
              }}
              className="w-64"
            />
            <Button startIcon={<FilterList />} variant="outlined">
              Filter
            </Button>
          </Box>

          {/* Appointments List */}
          {tabValue === 0 && (
            <div className="space-y-4">
              {appointments.upcoming.map((appointment) => (
                <Card key={appointment.id} variant="outlined">
                  <CardContent>
                    <Grid container alignItems="center" spacing={3}>
                      <Grid item xs={12} md={4}>
                        <Box className="flex items-center">
                          <Avatar className="mr-3">
                            {appointment.doctor.split(' ')[1].charAt(0)}
                          </Avatar>
                          <div>
                            <Typography className="font-medium">
                              {appointment.doctor}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {appointment.specialization}
                            </Typography>
                          </div>
                        </Box>
                      </Grid>
                      <Grid item xs={12} md={3}>
                        <Box>
                          <div className="flex items-center">
                            <CalendarToday fontSize="small" className="mr-1 text-gray-400" />
                            <Typography variant="body2">{appointment.date}</Typography>
                          </div>
                          <div className="flex items-center mt-1">
                            <AccessTime fontSize="small" className="mr-1 text-gray-400" />
                            <Typography variant="body2">{appointment.time}</Typography>
                          </div>
                        </Box>
                      </Grid>
                      <Grid item xs={12} md={2}>
                        <Chip
                          label={appointment.type}
                          size="small"
                          variant="outlined"
                        />
                      </Grid>
                      <Grid item xs={12} md={2}>
                        <Chip
                          label={appointment.status}
                          size="small"
                          color={getStatusColor(appointment.status)}
                          className="capitalize"
                        />
                      </Grid>
                      <Grid item xs={12} md={1} className="flex justify-end">
                        {appointment.type === 'Teleconsultation' && (
                          <Button
                            startIcon={<VideoCall />}
                            variant="contained"
                            size="small"
                            className="bg-green-600 hover:bg-green-700"
                          >
                            Join
                          </Button>
                        )}
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {tabValue === 1 && (
            <div className="space-y-4">
              {appointments.past.map((appointment) => (
                <Card key={appointment.id} variant="outlined">
                  <CardContent>
                    <Grid container alignItems="center" spacing={3}>
                      <Grid item xs={12} md={4}>
                        <Box className="flex items-center">
                          <Avatar className="mr-3">
                            {appointment.doctor.split(' ')[1].charAt(0)}
                          </Avatar>
                          <div>
                            <Typography className="font-medium">
                              {appointment.doctor}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {appointment.specialization}
                            </Typography>
                          </div>
                        </Box>
                      </Grid>
                      <Grid item xs={12} md={3}>
                        <Box>
                          <div className="flex items-center">
                            <CalendarToday fontSize="small" className="mr-1 text-gray-400" />
                            <Typography variant="body2">{appointment.date}</Typography>
                          </div>
                          <div className="flex items-center mt-1">
                            <AccessTime fontSize="small" className="mr-1 text-gray-400" />
                            <Typography variant="body2">{appointment.time}</Typography>
                          </div>
                        </Box>
                      </Grid>
                      <Grid item xs={12} md={2}>
                        <Chip
                          label={appointment.type}
                          size="small"
                          variant="outlined"
                        />
                      </Grid>
                      <Grid item xs={12} md={2}>
                        <Chip
                          label={appointment.status}
                          size="small"
                          color={getStatusColor(appointment.status)}
                          className="capitalize"
                        />
                      </Grid>
                      <Grid item xs={12} md={1} className="flex justify-end">
                        <Button size="small" variant="outlined">
                          View Details
                        </Button>
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {tabValue === 2 && (
            <div className="space-y-4">
              {appointments.cancelled.map((appointment) => (
                <Card key={appointment.id} variant="outlined">
                  <CardContent>
                    <Grid container alignItems="center" spacing={3}>
                      <Grid item xs={12} md={4}>
                        <Box className="flex items-center">
                          <Avatar className="mr-3">
                            {appointment.doctor.split(' ')[1].charAt(0)}
                          </Avatar>
                          <div>
                            <Typography className="font-medium">
                              {appointment.doctor}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {appointment.specialization}
                            </Typography>
                          </div>
                        </Box>
                      </Grid>
                      <Grid item xs={12} md={3}>
                        <Box>
                          <div className="flex items-center">
                            <CalendarToday fontSize="small" className="mr-1 text-gray-400" />
                            <Typography variant="body2">{appointment.date}</Typography>
                          </div>
                          <div className="flex items-center mt-1">
                            <AccessTime fontSize="small" className="mr-1 text-gray-400" />
                            <Typography variant="body2">{appointment.time}</Typography>
                          </div>
                        </Box>
                      </Grid>
                      <Grid item xs={12} md={2}>
                        <Chip
                          label={appointment.type}
                          size="small"
                          variant="outlined"
                        />
                      </Grid>
                      <Grid item xs={12} md={2}>
                        <Chip
                          label={appointment.status}
                          size="small"
                          color={getStatusColor(appointment.status)}
                          className="capitalize"
                        />
                      </Grid>
                      <Grid item xs={12} md={1} className="flex justify-end">
                        <Button size="small" variant="outlined">
                          Rebook
                        </Button>
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </Box>
      </Paper>

      {/* Book Appointment Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Book New Appointment</DialogTitle>
        <DialogContent>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <Box className="space-y-4 pt-4">
              <TextField
                select
                fullWidth
                label="Select Doctor"
                required
              >
                {doctors.map((doctor) => (
                  <MenuItem key={doctor.id} value={doctor.id}>
                    {doctor.name} - {doctor.specialization}
                  </MenuItem>
                ))}
              </TextField>
              
              <TextField
                fullWidth
                label="Symptoms / Reason"
                multiline
                rows={3}
                required
              />
              
              <DatePicker
                label="Appointment Date"
                value={selectedDate}
                onChange={(newValue) => setSelectedDate(newValue)}
                slotProps={{ textField: { fullWidth: true } }}
              />
              
              <TimePicker
                label="Appointment Time"
                value={selectedTime}
                onChange={(newValue) => setSelectedTime(newValue)}
                slotProps={{ textField: { fullWidth: true } }}
              />
              
              <TextField
                select
                fullWidth
                label="Appointment Type"
                defaultValue="in-person"
              >
                <MenuItem value="in-person">In-person</MenuItem>
                <MenuItem value="teleconsultation">Teleconsultation</MenuItem>
              </TextField>
            </Box>
          </LocalizationProvider>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={() => setOpenDialog(false)}>
            Book Appointment
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  )
}

export default PatientAppointments