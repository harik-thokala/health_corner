import { useState } from 'react'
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
} from '@mui/material'
import {
  Add,
  Search,
  FilterList,
  MoreVert,
  Edit,
  Delete,
  Visibility,
  Email,
  Phone,
  MedicalServices,
} from '@mui/icons-material'

const ManageDoctors = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [openDialog, setOpenDialog] = useState(false)
  const [anchorEl, setAnchorEl] = useState(null)
  const [selectedDoctor, setSelectedDoctor] = useState(null)

  const doctors = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      email: 'sarah.j@hospital.com',
      phone: '+1 234 567 8901',
      specialization: 'Cardiology',
      status: 'active',
      patients: 156,
      rating: 4.8,
      joinDate: '2022-03-15',
    },
    {
      id: 2,
      name: 'Dr. Michael Chen',
      email: 'michael.c@hospital.com',
      phone: '+1 234 567 8902',
      specialization: 'Neurology',
      status: 'active',
      patients: 142,
      rating: 4.7,
      joinDate: '2021-11-20',
    },
    {
      id: 3,
      name: 'Dr. Emily Wilson',
      email: 'emily.w@hospital.com',
      phone: '+1 234 567 8903',
      specialization: 'Dermatology',
      status: 'on-leave',
      patients: 128,
      rating: 4.9,
      joinDate: '2023-01-10',
    },
    {
      id: 4,
      name: 'Dr. James Brown',
      email: 'james.b@hospital.com',
      phone: '+1 234 567 8904',
      specialization: 'Orthopedics',
      status: 'active',
      patients: 115,
      rating: 4.6,
      joinDate: '2020-08-05',
    },
    {
      id: 5,
      name: 'Dr. Lisa Taylor',
      email: 'lisa.t@hospital.com',
      phone: '+1 234 567 8905',
      specialization: 'Pediatrics',
      status: 'inactive',
      patients: 108,
      rating: 4.5,
      joinDate: '2023-06-18',
    },
  ]

  const handleMenuOpen = (event, doctor) => {
    setAnchorEl(event.currentTarget)
    setSelectedDoctor(doctor)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
    setSelectedDoctor(null)
  }

  const handleEdit = () => {
    console.log('Edit doctor:', selectedDoctor)
    handleMenuClose()
  }

  const handleDelete = () => {
    console.log('Delete doctor:', selectedDoctor)
    handleMenuClose()
  }

  const handleView = () => {
    console.log('View doctor:', selectedDoctor)
    handleMenuClose()
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'success'
      case 'inactive':
        return 'error'
      case 'on-leave':
        return 'warning'
      default:
        return 'default'
    }
  }

  const filteredDoctors = doctors.filter(
    (doctor) =>
      doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <Box className="flex justify-between items-center">
        <div>
          <Typography variant="h4" className="font-bold text-gray-800">
            Manage Doctors
          </Typography>
          <Typography variant="body1" className="text-gray-600">
            Total {doctors.length} doctors in the system
          </Typography>
        </div>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => setOpenDialog(true)}
          className="bg-primary-600 hover:bg-primary-700"
        >
          Add New Doctor
        </Button>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Active Doctors
              </Typography>
              <Typography variant="h4" className="font-bold">
                {doctors.filter(d => d.status === 'active').length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Average Rating
              </Typography>
              <Typography variant="h4" className="font-bold">
                4.7
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Total Patients
              </Typography>
              <Typography variant="h4" className="font-bold">
                649
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                New This Month
              </Typography>
              <Typography variant="h4" className="font-bold">
                3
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
              placeholder="Search doctors by name, specialty, or email"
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
            <Button variant="outlined" startIcon={<FilterList />}>
              Filter
            </Button>
            <Button variant="outlined">Export</Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Doctors Table */}
      <Paper>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow className="bg-gray-50">
                <TableCell>Doctor</TableCell>
                <TableCell>Specialization</TableCell>
                <TableCell>Contact</TableCell>
                <TableCell>Patients</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Rating</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredDoctors.map((doctor) => (
                <TableRow key={doctor.id} hover>
                  <TableCell>
                    <Box className="flex items-center">
                      <Avatar className="mr-3">
                        {doctor.name.split(' ')[1].charAt(0)}
                      </Avatar>
                      <div>
                        <Typography className="font-medium">
                          {doctor.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Joined {doctor.joinDate}
                        </Typography>
                      </div>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={doctor.specialization}
                      size="small"
                      icon={<MedicalServices />}
                      className="bg-blue-50 text-blue-700"
                    />
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center">
                        <Email fontSize="small" className="mr-1 text-gray-400" />
                        <Typography variant="body2">{doctor.email}</Typography>
                      </div>
                      <div className="flex items-center">
                        <Phone fontSize="small" className="mr-1 text-gray-400" />
                        <Typography variant="body2">{doctor.phone}</Typography>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Typography className="font-bold">
                      {doctor.patients}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      patients
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={doctor.status}
                      size="small"
                      color={getStatusColor(doctor.status)}
                      className="capitalize"
                    />
                  </TableCell>
                  <TableCell>
                    <Box className="flex items-center">
                      <Typography className="font-bold mr-1">
                        {doctor.rating}
                      </Typography>
                      <Box className="text-yellow-500">★</Box>
                    </Box>
                  </TableCell>
                  <TableCell align="right">
                    <IconButton
                      size="small"
                      onClick={(e) => handleMenuOpen(e, doctor)}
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

      {/* Add Doctor Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add New Doctor</DialogTitle>
        <DialogContent>
          <Box className="space-y-4 pt-4">
            <TextField fullWidth label="Full Name" required />
            <TextField fullWidth label="Email Address" type="email" required />
            <TextField fullWidth label="Phone Number" required />
            <TextField fullWidth label="Specialization" required />
            <TextField fullWidth label="Qualification" multiline rows={2} />
            <TextField fullWidth label="Experience (years)" type="number" />
            <TextField fullWidth label="Consultation Fee" type="number" />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={() => setOpenDialog(false)}>
            Add Doctor
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  )
}

export default ManageDoctors