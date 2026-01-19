import { useState, useEffect } from 'react'
import {
  Paper,
  Typography,
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Avatar,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Grid,
  Card,
  CardContent,
  InputAdornment,
} from '@mui/material'
import {
  Search,
  FilterList,
  VideoCall,
  Edit,
  CheckCircle,
  Cancel,
  AccessTime,
  Person,
  MedicalServices,
  ArrowForward,
  Add,
} from '@mui/icons-material'
import { useNavigate } from 'react-router-dom'

const DoctorAppointments = () => {
  const navigate = useNavigate()
  const [appointments, setAppointments] = useState([])
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [openDialog, setOpenDialog] = useState(false)
  const [selectedAppointment, setSelectedAppointment] = useState(null)

  useEffect(() => {
    // Mock data
    const mockAppointments = [
      {
        id: 1,
        patient: 'John Smith',
        patientId: 'P-1234',
        date: '2024-01-15',
        time: '10:00 AM',
        type: 'Follow-up',
        status: 'confirmed',
        symptoms: 'Diabetes management',
        age: 45,
        gender: 'Male',
      },
      {
        id: 2,
        patient: 'Emma Wilson',
        patientId: 'P-1235',
        date: '2024-01-15',
        time: '11:30 AM',
        type: 'New Patient',
        status: 'pending',
        symptoms: 'Hypertension evaluation',
        age: 52,
        gender: 'Female',
      },
      {
        id: 3,
        patient: 'Robert Brown',
        patientId: 'P-1236',
        date: '2024-01-15',
        time: '2:00 PM',
        type: 'Consultation',
        status: 'confirmed',
        symptoms: 'Chest pain assessment',
        age: 38,
        gender: 'Male',
      },
      {
        id: 4,
        patient: 'Sarah Johnson',
        patientId: 'P-1237',
        date: '2024-01-16',
        time: '9:00 AM',
        type: 'Follow-up',
        status: 'completed',
        symptoms: 'Post-surgery check',
        age: 62,
        gender: 'Female',
      },
      {
        id: 5,
        patient: 'Michael Chen',
        patientId: 'P-1238',
        date: '2024-01-16',
        time: '3:30 PM',
        type: 'Consultation',
        status: 'cancelled',
        symptoms: 'Migraine treatment',
        age: 29,
        gender: 'Male',
      },
    ]
    setAppointments(mockAppointments)
  }, [])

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

  const filteredAppointments = appointments.filter(appointment => {
    if (filter !== 'all' && appointment.status !== filter) return false
    if (searchTerm && !appointment.patient.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false
    }
    return true
  })

  const handleStartConsultation = (appointment) => {
    navigate(`/doctor/consultation/${appointment.id}`)
  }

  const handleUpdateStatus = (id, status) => {
    setAppointments(prev => 
      prev.map(app => 
        app.id === id ? { ...app, status } : app
      )
    )
  }

  const stats = {
    total: appointments.length,
    confirmed: appointments.filter(a => a.status === 'confirmed').length,
    pending: appointments.filter(a => a.status === 'pending').length,
    completed: appointments.filter(a => a.status === 'completed').length,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Box className="flex justify-between items-center">
        <div>
          <Typography variant="h4" className="font-bold text-gray-800">
            Appointments
          </Typography>
          <Typography variant="body1" className="text-gray-600">
            Manage your patient appointments
          </Typography>
        </div>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => setOpenDialog(true)}
          className="bg-primary-600 hover:bg-primary-700"
        >
          Add Appointment
        </Button>
      </Box>

      {/* Stats */}
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent className="text-center">
              <Typography color="text.secondary" gutterBottom>
                Total
              </Typography>
              <Typography variant="h3" className="font-bold text-blue-600">
                {stats.total}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent className="text-center">
              <Typography color="text.secondary" gutterBottom>
                Confirmed
              </Typography>
              <Typography variant="h3" className="font-bold text-green-600">
                {stats.confirmed}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent className="text-center">
              <Typography color="text.secondary" gutterBottom>
                Pending
              </Typography>
              <Typography variant="h3" className="font-bold text-orange-600">
                {stats.pending}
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
              <Typography variant="h3" className="font-bold text-purple-600">
                {stats.completed}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Filters and Search */}
      <Paper className="p-4">
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              placeholder="Search patients..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Box className="flex justify-end space-x-2">
              <Button
                variant={filter === 'all' ? 'contained' : 'outlined'}
                onClick={() => setFilter('all')}
                size="small"
              >
                All
              </Button>
              <Button
                variant={filter === 'confirmed' ? 'contained' : 'outlined'}
                onClick={() => setFilter('confirmed')}
                size="small"
                color="success"
              >
                Confirmed
              </Button>
              <Button
                variant={filter === 'pending' ? 'contained' : 'outlined'}
                onClick={() => setFilter('pending')}
                size="small"
                color="warning"
              >
                Pending
              </Button>
              <Button
                variant={filter === 'completed' ? 'contained' : 'outlined'}
                onClick={() => setFilter('completed')}
                size="small"
                color="info"
              >
                Completed
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* Appointments Table */}
      <Paper>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow className="bg-gray-50">
                <TableCell>Patient</TableCell>
                <TableCell>Date & Time</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Symptoms</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredAppointments.map((appointment) => (
                <TableRow key={appointment.id} hover>
                  <TableCell>
                    <Box className="flex items-center">
                      <Avatar className="mr-3">
                        {appointment.patient.charAt(0)}
                      </Avatar>
                      <div>
                        <Typography className="font-medium">
                          {appointment.patient}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {appointment.patientId} • {appointment.age}y, {appointment.gender}
                        </Typography>
                      </div>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <div>
                      <Typography className="font-medium">
                        {appointment.date}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" className="flex items-center">
                        <AccessTime fontSize="small" className="mr-1" />
                        {appointment.time}
                      </Typography>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={appointment.type}
                      size="small"
                      variant="outlined"
                      className={
                        appointment.type === 'New Patient'
                          ? 'bg-green-50 text-green-700 border-green-200'
                          : 'bg-blue-50 text-blue-700 border-blue-200'
                      }
                    />
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" noWrap className="max-w-xs">
                      {appointment.symptoms}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={appointment.status}
                      size="small"
                      color={getStatusColor(appointment.status)}
                      className="capitalize"
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Box className="flex justify-end space-x-1">
                      {appointment.status === 'confirmed' && (
                        <Button
                          size="small"
                          variant="contained"
                          startIcon={<VideoCall />}
                          onClick={() => handleStartConsultation(appointment)}
                          className="bg-green-600 hover:bg-green-700"
                        >
                          Start
                        </Button>
                      )}
                      {appointment.status === 'pending' && (
                        <>
                          <Button
                            size="small"
                            variant="contained"
                            startIcon={<CheckCircle />}
                            onClick={() => handleUpdateStatus(appointment.id, 'confirmed')}
                            className="bg-green-600 hover:bg-green-700"
                          >
                            Confirm
                          </Button>
                          <Button
                            size="small"
                            variant="outlined"
                            color="error"
                            startIcon={<Cancel />}
                            onClick={() => handleUpdateStatus(appointment.id, 'cancelled')}
                          >
                            Cancel
                          </Button>
                        </>
                      )}
                      {appointment.status === 'completed' && (
                        <Button
                          size="small"
                          variant="outlined"
                          onClick={() => navigate(`/doctor/patients/${appointment.patientId}`)}
                        >
                          View Record
                        </Button>
                      )}
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Add Appointment Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add New Appointment</DialogTitle>
        <DialogContent>
          <Box className="space-y-4 pt-4">
            <TextField
              fullWidth
              label="Patient Name"
              required
            />
            <TextField
              fullWidth
              label="Date"
              type="date"
              required
              InputLabelProps={{ shrink: true }}
            />
            <TextField
              fullWidth
              label="Time"
              type="time"
              required
              InputLabelProps={{ shrink: true }}
            />
            <TextField
              select
              fullWidth
              label="Appointment Type"
              defaultValue="consultation"
            >
              <MenuItem value="consultation">Consultation</MenuItem>
              <MenuItem value="follow-up">Follow-up</MenuItem>
              <MenuItem value="emergency">Emergency</MenuItem>
              <MenuItem value="routine">Routine Checkup</MenuItem>
            </TextField>
            <TextField
              fullWidth
              label="Symptoms / Reason"
              multiline
              rows={3}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={() => setOpenDialog(false)}>
            Schedule Appointment
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  )
}

export default DoctorAppointments