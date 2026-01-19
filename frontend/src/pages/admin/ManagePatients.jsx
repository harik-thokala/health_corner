import { useState, useEffect } from 'react'
import {
  Paper,
  Typography,
  Box,
  Button,
  TextField,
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
  Menu,
  MenuItem,
  InputAdornment,
  Grid,
  Card,
  CardContent,
  Select,
  FormControl,
  InputLabel,
} from '@mui/material'
import {
  Add,
  Search,
  FilterList,
  MoreVert,
  Edit,
  Delete,
  Visibility,
  Person,
  Email,
  Phone,
  CalendarToday,
  LocalHospital,
  Download,
  ArrowForward,
} from '@mui/icons-material'
import { useNavigate } from 'react-router-dom'

const ManagePatients = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filter, setFilter] = useState('all')
  const [patients, setPatients] = useState([])
  const [openDialog, setOpenDialog] = useState(false)
  const [anchorEl, setAnchorEl] = useState(null)
  const [selectedPatient, setSelectedPatient] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    // Mock data
    const mockPatients = [
      {
        id: 1,
        name: 'John Smith',
        email: 'john.smith@email.com',
        phone: '+1 234 567 8901',
        dateOfBirth: '1985-05-15',
        age: 38,
        gender: 'Male',
        bloodGroup: 'O+',
        status: 'active',
        lastVisit: '2024-01-10',
        totalAppointments: 12,
        doctor: 'Dr. Sarah Johnson',
      },
      {
        id: 2,
        name: 'Emma Wilson',
        email: 'emma.wilson@email.com',
        phone: '+1 234 567 8902',
        dateOfBirth: '1972-08-22',
        age: 51,
        gender: 'Female',
        bloodGroup: 'A+',
        status: 'active',
        lastVisit: '2024-01-09',
        totalAppointments: 8,
        doctor: 'Dr. Michael Chen',
      },
      {
        id: 3,
        name: 'Robert Brown',
        email: 'robert.brown@email.com',
        phone: '+1 234 567 8903',
        dateOfBirth: '1990-11-30',
        age: 33,
        gender: 'Male',
        bloodGroup: 'B+',
        status: 'inactive',
        lastVisit: '2023-12-15',
        totalAppointments: 5,
        doctor: 'Dr. Emily Wilson',
      },
      {
        id: 4,
        name: 'Sarah Johnson',
        email: 'sarah.johnson@email.com',
        phone: '+1 234 567 8904',
        dateOfBirth: '1962-03-10',
        age: 61,
        gender: 'Female',
        bloodGroup: 'AB+',
        status: 'active',
        lastVisit: '2024-01-08',
        totalAppointments: 15,
        doctor: 'Dr. James Brown',
      },
      {
        id: 5,
        name: 'Michael Chen',
        email: 'michael.chen@email.com',
        phone: '+1 234 567 8905',
        dateOfBirth: '1995-07-18',
        age: 28,
        gender: 'Male',
        bloodGroup: 'O-',
        status: 'active',
        lastVisit: '2024-01-07',
        totalAppointments: 3,
        doctor: 'Dr. Lisa Taylor',
      },
      {
        id: 6,
        name: 'Lisa Taylor',
        email: 'lisa.taylor@email.com',
        phone: '+1 234 567 8906',
        dateOfBirth: '1983-12-05',
        age: 40,
        gender: 'Female',
        bloodGroup: 'A-',
        status: 'pending',
        lastVisit: '2023-11-20',
        totalAppointments: 0,
        doctor: 'N/A',
      },
      {
        id: 7,
        name: 'David Miller',
        email: 'david.miller@email.com',
        phone: '+1 234 567 8907',
        dateOfBirth: '1978-09-25',
        age: 45,
        gender: 'Male',
        bloodGroup: 'B-',
        status: 'active',
        lastVisit: '2024-01-06',
        totalAppointments: 7,
        doctor: 'Dr. Sarah Johnson',
      },
      {
        id: 8,
        name: 'Jennifer Lee',
        email: 'jennifer.lee@email.com',
        phone: '+1 234 567 8908',
        dateOfBirth: '1992-04-12',
        age: 31,
        gender: 'Female',
        bloodGroup: 'O+',
        status: 'active',
        lastVisit: '2024-01-05',
        totalAppointments: 4,
        doctor: 'Dr. Michael Chen',
      },
    ]
    setPatients(mockPatients)
  }, [])

  const handleMenuOpen = (event, patient) => {
    setAnchorEl(event.currentTarget)
    setSelectedPatient(patient)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
    setSelectedPatient(null)
  }

  const handleEdit = () => {
    console.log('Edit patient:', selectedPatient)
    handleMenuClose()
  }

  const handleDelete = () => {
    console.log('Delete patient:', selectedPatient)
    handleMenuClose()
  }

  const handleView = () => {
    navigate(`/admin/patients/${selectedPatient.id}`)
    handleMenuClose()
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'success'
      case 'inactive':
        return 'error'
      case 'pending':
        return 'warning'
      default:
        return 'default'
    }
  }

  const filteredPatients = patients.filter(
    (patient) =>
      patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.phone.includes(searchTerm)
  )

  const stats = {
    total: patients.length,
    active: patients.filter(p => p.status === 'active').length,
    inactive: patients.filter(p => p.status === 'inactive').length,
    pending: patients.filter(p => p.status === 'pending').length,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Box className="flex justify-between items-center">
        <div>
          <Typography variant="h4" className="font-bold text-gray-800">
            Manage Patients
          </Typography>
          <Typography variant="body1" className="text-gray-600">
            Total {patients.length} patients in the system
          </Typography>
        </div>
        <Box className="flex space-x-2">
          <Button
            variant="outlined"
            startIcon={<Download />}
            onClick={() => {/* Export patients */}}
          >
            Export
          </Button>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => setOpenDialog(true)}
            className="bg-primary-600 hover:bg-primary-700"
          >
            Add Patient
          </Button>
        </Box>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Total Patients
              </Typography>
              <Typography variant="h4" className="font-bold">
                {stats.total}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Active
              </Typography>
              <Typography variant="h4" className="font-bold text-green-600">
                {stats.active}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Inactive
              </Typography>
              <Typography variant="h4" className="font-bold text-red-600">
                {stats.inactive}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Pending
              </Typography>
              <Typography variant="h4" className="font-bold text-orange-600">
                {stats.pending}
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
              placeholder="Search patients by name, email, or phone..."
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
          <Grid item xs={12} md={6} className="flex justify-end space-x-2">
            <FormControl size="small" className="w-32">
              <InputLabel>Status</InputLabel>
              <Select
                value={filter}
                label="Status"
                onChange={(e) => setFilter(e.target.value)}
              >
                <MenuItem value="all">All</MenuItem>
                <MenuItem value="active">Active</MenuItem>
                <MenuItem value="inactive">Inactive</MenuItem>
                <MenuItem value="pending">Pending</MenuItem>
              </Select>
            </FormControl>
            <Button variant="outlined" startIcon={<FilterList />}>
              More Filters
            </Button>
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
                <TableCell>Contact</TableCell>
                <TableCell>Age/Gender</TableCell>
                <TableCell>Medical Info</TableCell>
                <TableCell>Doctor</TableCell>
                <TableCell>Last Visit</TableCell>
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
                          ID: P-{patient.id.toString().padStart(4, '0')}
                        </Typography>
                      </div>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center">
                        <Email fontSize="small" className="mr-1 text-gray-400" />
                        <Typography variant="body2">{patient.email}</Typography>
                      </div>
                      <div className="flex items-center">
                        <Phone fontSize="small" className="mr-1 text-gray-400" />
                        <Typography variant="body2">{patient.phone}</Typography>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Typography>{patient.age} years</Typography>
                    <Typography variant="caption" color="text.secondary">
                      {patient.gender}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <Typography variant="body2">
                        Blood: {patient.bloodGroup}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        DOB: {patient.dateOfBirth}
                      </Typography>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Box className="flex items-center">
                      <Avatar sx={{ width: 24, height: 24, fontSize: '0.75rem', mr: 1 }}>
                        {patient.doctor.charAt(0)}
                      </Avatar>
                      <Typography variant="body2">{patient.doctor}</Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <CalendarToday fontSize="small" className="mr-1 text-gray-400" />
                      <Typography variant="body2">{patient.lastVisit}</Typography>
                    </div>
                    <Typography variant="caption" color="text.secondary">
                      {patient.totalAppointments} appointments
                    </Typography>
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
                    <IconButton
                      size="small"
                      onClick={(e) => handleMenuOpen(e, patient)}
                    >
                      <MoreVert />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Action Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleView}>
          <Visibility fontSize="small" className="mr-2" />
          View Details
        </MenuItem>
        <MenuItem onClick={handleEdit}>
          <Edit fontSize="small" className="mr-2" />
          Edit
        </MenuItem>
        <MenuItem onClick={handleDelete} className="text-red-600">
          <Delete fontSize="small" className="mr-2" />
          Delete
        </MenuItem>
      </Menu>

      {/* Add Patient Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Add New Patient</DialogTitle>
        <DialogContent>
          <Grid container spacing={3} className="pt-4">
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Full Name"
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Email Address"
                type="email"
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Phone Number"
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Date of Birth"
                type="date"
                required
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                select
                fullWidth
                label="Gender"
                required
              >
                <MenuItem value="male">Male</MenuItem>
                <MenuItem value="female">Female</MenuItem>
                <MenuItem value="other">Other</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                select
                fullWidth
                label="Blood Group"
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
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Emergency Contact"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                select
                fullWidth
                label="Assigned Doctor"
              >
                <MenuItem value="1">Dr. Sarah Johnson</MenuItem>
                <MenuItem value="2">Dr. Michael Chen</MenuItem>
                <MenuItem value="3">Dr. Emily Wilson</MenuItem>
                <MenuItem value="4">Dr. James Brown</MenuItem>
                <MenuItem value="5">Dr. Lisa Taylor</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Address"
                multiline
                rows={2}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Medical History"
                multiline
                rows={3}
                placeholder="Any pre-existing conditions, allergies, etc."
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Insurance Information"
                multiline
                rows={2}
                placeholder="Insurance provider and policy number"
              />
            </Grid>
          </Grid>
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

export default ManagePatients