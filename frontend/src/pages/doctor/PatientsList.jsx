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
  InputAdornment,
  Grid,
  Card,
  CardContent,
  MenuItem,
} from '@mui/material'
import {
  Search,
  FilterList,
  Add,
  Edit,
  Visibility,
  MedicalServices,
  AccessTime,
  Person,
  CalendarToday,
  Phone,
  Email,
  ArrowForward,
} from '@mui/icons-material'
import { useNavigate } from 'react-router-dom'

const DoctorPatientsList = () => {
  const navigate = useNavigate()
  const [patients, setPatients] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [filter, setFilter] = useState('all')
  const [openDialog, setOpenDialog] = useState(false)
  const [selectedPatient, setSelectedPatient] = useState(null)

  useEffect(() => {
    // Mock data
    const mockPatients = [
      {
        id: 1,
        name: 'John Smith',
        patientId: 'P-1234',
        age: 45,
        gender: 'Male',
        lastVisit: '2024-01-10',
        nextAppointment: '2024-01-25',
        condition: 'Hypertension',
        status: 'stable',
        phone: '+1 234 567 8901',
        email: 'john.smith@email.com',
      },
      {
        id: 2,
        name: 'Emma Wilson',
        patientId: 'P-1235',
        age: 52,
        gender: 'Female',
        lastVisit: '2024-01-09',
        nextAppointment: '2024-01-30',
        condition: 'Diabetes Type 2',
        status: 'improving',
        phone: '+1 234 567 8902',
        email: 'emma.wilson@email.com',
      },
      {
        id: 3,
        name: 'Robert Brown',
        patientId: 'P-1236',
        age: 38,
        gender: 'Male',
        lastVisit: '2024-01-08',
        nextAppointment: '2024-01-22',
        condition: 'Asthma',
        status: 'stable',
        phone: '+1 234 567 8903',
        email: 'robert.brown@email.com',
      },
      {
        id: 4,
        name: 'Sarah Johnson',
        patientId: 'P-1237',
        age: 62,
        gender: 'Female',
        lastVisit: '2024-01-07',
        nextAppointment: '2024-02-05',
        condition: 'Arthritis',
        status: 'monitoring',
        phone: '+1 234 567 8904',
        email: 'sarah.johnson@email.com',
      },
      {
        id: 5,
        name: 'Michael Chen',
        patientId: 'P-1238',
        age: 29,
        gender: 'Male',
        lastVisit: '2024-01-06',
        nextAppointment: '2024-01-28',
        condition: 'Migraine',
        status: 'improving',
        phone: '+1 234 567 8905',
        email: 'michael.chen@email.com',
      },
      {
        id: 6,
        name: 'Lisa Taylor',
        patientId: 'P-1239',
        age: 41,
        gender: 'Female',
        lastVisit: '2024-01-05',
        nextAppointment: '2024-02-10',
        condition: 'High Cholesterol',
        status: 'stable',
        phone: '+1 234 567 8906',
        email: 'lisa.taylor@email.com',
      },
    ]
    setPatients(mockPatients)
  }, [])

  const getStatusColor = (status) => {
    switch (status) {
      case 'stable':
        return 'success'
      case 'improving':
        return 'info'
      case 'monitoring':
        return 'warning'
      case 'critical':
        return 'error'
      default:
        return 'default'
    }
  }

  const filteredPatients = patients.filter(patient => {
    if (filter !== 'all' && patient.status !== filter) return false
    if (searchTerm && !patient.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !patient.patientId.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false
    }
    return true
  })

  const handleViewPatient = (patient) => {
    navigate(`/doctor/patients/${patient.id}`)
  }

  const handleAddPatient = () => {
    setOpenDialog(true)
  }

  const stats = {
    total: patients.length,
    stable: patients.filter(p => p.status === 'stable').length,
    improving: patients.filter(p => p.status === 'improving').length,
    monitoring: patients.filter(p => p.status === 'monitoring').length,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Box className="flex justify-between items-center">
        <div>
          <Typography variant="h4" className="font-bold text-gray-800">
            My Patients
          </Typography>
          <Typography variant="body1" className="text-gray-600">
            Manage your patient roster
          </Typography>
        </div>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={handleAddPatient}
          className="bg-primary-600 hover:bg-primary-700"
        >
          Add Patient
        </Button>
      </Box>

      {/* Stats */}
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent className="text-center">
              <Typography color="text.secondary" gutterBottom>
                Total Patients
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
                Stable
              </Typography>
              <Typography variant="h3" className="font-bold text-green-600">
                {stats.stable}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent className="text-center">
              <Typography color="text.secondary" gutterBottom>
                Improving
              </Typography>
              <Typography variant="h3" className="font-bold text-info-600">
                {stats.improving}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent className="text-center">
              <Typography color="text.secondary" gutterBottom>
                Monitoring
              </Typography>
              <Typography variant="h3" className="font-bold text-orange-600">
                {stats.monitoring}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Search and Filter */}
      <Paper className="p-4">
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              placeholder="Search patients by name or ID..."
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
                variant={filter === 'stable' ? 'contained' : 'outlined'}
                onClick={() => setFilter('stable')}
                size="small"
                color="success"
              >
                Stable
              </Button>
              <Button
                variant={filter === 'improving' ? 'contained' : 'outlined'}
                onClick={() => setFilter('improving')}
                size="small"
                color="info"
              >
                Improving
              </Button>
              <Button
                variant={filter === 'monitoring' ? 'contained' : 'outlined'}
                onClick={() => setFilter('monitoring')}
                size="small"
                color="warning"
              >
                Monitoring
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* Patients Table */}
      <Paper>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow className="bg-gray-50">
                <TableCell>Patient</TableCell>
                <TableCell>Age/Gender</TableCell>
                <TableCell>Condition</TableCell>
                <TableCell>Last Visit</TableCell>
                <TableCell>Next Appointment</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredPatients.map((patient) => (
                <TableRow key={patient.id} hover>
                  <TableCell>
                    <Box className="flex items-center">
                      <Avatar className="mr-3">
                        {patient.name.charAt(0)}
                      </Avatar>
                      <div>
                        <Typography className="font-medium">
                          {patient.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {patient.patientId}
                        </Typography>
                      </div>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Typography>
                      {patient.age} years
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {patient.gender}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={patient.condition}
                      size="small"
                      className="bg-blue-50 text-blue-700"
                    />
                  </TableCell>
                  <TableCell>
                    <Box className="flex items-center">
                      <CalendarToday fontSize="small" className="mr-1 text-gray-400" />
                      <Typography>{patient.lastVisit}</Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box className="flex items-center">
                      <AccessTime fontSize="small" className="mr-1 text-gray-400" />
                      <Typography className="font-medium">
                        {patient.nextAppointment}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={patient.status}
                      size="small"
                      color={getStatusColor(patient.status)}
                      className="capitalize"
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Box className="flex justify-end space-x-2">
                      <Button
                        size="small"
                        variant="outlined"
                        startIcon={<Visibility />}
                        onClick={() => handleViewPatient(patient)}
                      >
                        View
                      </Button>
                      <Button
                        size="small"
                        variant="contained"
                        onClick={() => navigate(`/doctor/consultation/new?patient=${patient.id}`)}
                      >
                        Consult
                      </Button>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Add Patient Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add New Patient</DialogTitle>
        <DialogContent>
          <Box className="space-y-4 pt-4">
            <TextField
              fullWidth
              label="Full Name"
              required
            />
            <TextField
              fullWidth
              label="Date of Birth"
              type="date"
              required
              InputLabelProps={{ shrink: true }}
            />
            <TextField
              select
              fullWidth
              label="Gender"
              defaultValue=""
            >
              <MenuItem value="male">Male</MenuItem>
              <MenuItem value="female">Female</MenuItem>
              <MenuItem value="other">Other</MenuItem>
            </TextField>
            <TextField
              fullWidth
              label="Phone Number"
              required
            />
            <TextField
              fullWidth
              label="Email Address"
              type="email"
            />
            <TextField
              fullWidth
              label="Address"
              multiline
              rows={2}
            />
            <TextField
              fullWidth
              label="Medical Condition"
              multiline
              rows={2}
            />
            <TextField
              fullWidth
              label="Medical History"
              multiline
              rows={3}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={() => setOpenDialog(false)}>
            Add Patient
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  )
}

export default DoctorPatientsList