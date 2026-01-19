import { useState } from 'react'
import {
  Paper,
  Typography,
  Box,
  Button,
  Grid,
  Card,
  CardContent,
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
  Switch,
  FormControlLabel,
} from '@mui/material'
import {
  Add,
  Edit,
  Delete,
  AccessTime,
  CalendarToday,
  EventAvailable,
  EventBusy,
  Person,
  MoreVert,
  ArrowBack,
  ArrowForward,
} from '@mui/icons-material'
import { useNavigate } from 'react-router-dom'

const DoctorSchedule = () => {
  const navigate = useNavigate()
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [openDialog, setOpenDialog] = useState(false)
  const [availability, setAvailability] = useState({
    monday: { from: '09:00', to: '17:00', available: true },
    tuesday: { from: '09:00', to: '17:00', available: true },
    wednesday: { from: '09:00', to: '17:00', available: true },
    thursday: { from: '09:00', to: '17:00', available: true },
    friday: { from: '09:00', to: '17:00', available: true },
    saturday: { from: '10:00', to: '14:00', available: false },
    sunday: { from: '00:00', to: '00:00', available: false },
  })

  const [schedule, setSchedule] = useState([
    {
      id: 1,
      date: '2024-01-15',
      time: '09:00 AM',
      patient: 'John Smith',
      type: 'Follow-up',
      duration: '30 min',
      status: 'scheduled',
    },
    {
      id: 2,
      date: '2024-01-15',
      time: '10:00 AM',
      patient: 'Emma Wilson',
      type: 'Consultation',
      duration: '45 min',
      status: 'scheduled',
    },
    {
      id: 3,
      date: '2024-01-15',
      time: '11:30 AM',
      patient: 'Robert Brown',
      type: 'Emergency',
      duration: '60 min',
      status: 'scheduled',
    },
    {
      id: 4,
      date: '2024-01-16',
      time: '02:00 PM',
      patient: 'Sarah Johnson',
      type: 'Follow-up',
      duration: '30 min',
      status: 'scheduled',
    },
    {
      id: 5,
      date: '2024-01-16',
      time: '03:30 PM',
      patient: 'Michael Chen',
      type: 'Consultation',
      duration: '45 min',
      status: 'scheduled',
    },
  ])

  const handleAvailabilityToggle = (day) => {
    setAvailability(prev => ({
      ...prev,
      [day]: {
        ...prev[day],
        available: !prev[day].available,
      }
    }))
  }

  const handleTimeChange = (day, field, value) => {
    setAvailability(prev => ({
      ...prev,
      [day]: {
        ...prev[day],
        [field]: value,
      }
    }))
  }

  const handleDeleteSlot = (id) => {
    setSchedule(prev => prev.filter(slot => slot.id !== id))
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'scheduled':
        return 'success'
      case 'completed':
        return 'info'
      case 'cancelled':
        return 'error'
      case 'pending':
        return 'warning'
      default:
        return 'default'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Box className="flex justify-between items-center">
        <div>
          <Typography variant="h4" className="font-bold text-gray-800">
            My Schedule
          </Typography>
          <Typography variant="body1" className="text-gray-600">
            Manage your appointments and availability
          </Typography>
        </div>
        <Box className="flex space-x-2">
          <Button
            variant="outlined"
            startIcon={<ArrowBack />}
          >
            Previous Week
          </Button>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => setOpenDialog(true)}
            className="bg-primary-600 hover:bg-primary-700"
          >
            Add Time Slot
          </Button>
          <Button
            variant="outlined"
            startIcon={<ArrowForward />}
          >
            Next Week
          </Button>
        </Box>
      </Box>

      {/* Schedule Overview */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Paper className="p-6">
            <Box className="flex justify-between items-center mb-6">
              <Typography variant="h6" className="font-bold">
                Upcoming Appointments
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Week of Jan 15, 2024
              </Typography>
            </Box>

            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow className="bg-gray-50">
                    <TableCell>Date & Time</TableCell>
                    <TableCell>Patient</TableCell>
                    <TableCell>Type</TableCell>
                    <TableCell>Duration</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {schedule.map((slot) => (
                    <TableRow key={slot.id} hover>
                      <TableCell>
                        <Box>
                          <Typography className="font-medium">
                            {slot.date}
                          </Typography>
                          <Typography variant="caption" color="text.secondary" className="flex items-center">
                            <AccessTime fontSize="small" className="mr-1" />
                            {slot.time}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box className="flex items-center">
                          <Avatar className="mr-3">
                            {slot.patient.charAt(0)}
                          </Avatar>
                          <Typography className="font-medium">
                            {slot.patient}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={slot.type}
                          size="small"
                          className={
                            slot.type === 'Emergency'
                              ? 'bg-red-50 text-red-700'
                              : slot.type === 'Consultation'
                              ? 'bg-blue-50 text-blue-700'
                              : 'bg-green-50 text-green-700'
                          }
                        />
                      </TableCell>
                      <TableCell>
                        <Typography>{slot.duration}</Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={slot.status}
                          size="small"
                          color={getStatusColor(slot.status)}
                          className="capitalize"
                        />
                      </TableCell>
                      <TableCell align="right">
                        <Box className="flex justify-end space-x-1">
                          <Button
                            size="small"
                            variant="outlined"
                            onClick={() => navigate(`/doctor/appointments/${slot.id}`)}
                          >
                            View
                          </Button>
                          <IconButton
                            size="small"
                            color="error"
                            onClick={() => handleDeleteSlot(slot.id)}
                          >
                            <Delete fontSize="small" />
                          </IconButton>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>

        {/* Availability Settings */}
        <Grid item xs={12} md={4}>
          <Paper className="p-6">
            <Typography variant="h6" className="font-bold mb-6">
              Weekly Availability
            </Typography>

            <Box className="space-y-4">
              {Object.entries(availability).map(([day, config]) => (
                <Card key={day} variant="outlined">
                  <CardContent className="p-4">
                    <Box className="flex items-center justify-between">
                      <Box className="flex items-center">
                        <FormControlLabel
                          control={
                            <Switch
                              checked={config.available}
                              onChange={() => handleAvailabilityToggle(day)}
                              size="small"
                            />
                          }
                          label={
                            <Typography className="capitalize font-medium">
                              {day}
                            </Typography>
                          }
                        />
                      </Box>
                      {config.available ? (
                        <Box className="flex items-center space-x-2">
                          <TextField
                            size="small"
                            type="time"
                            value={config.from}
                            onChange={(e) => handleTimeChange(day, 'from', e.target.value)}
                            InputLabelProps={{ shrink: true }}
                            disabled={!config.available}
                          />
                          <Typography>-</Typography>
                          <TextField
                            size="small"
                            type="time"
                            value={config.to}
                            onChange={(e) => handleTimeChange(day, 'to', e.target.value)}
                            InputLabelProps={{ shrink: true }}
                            disabled={!config.available}
                          />
                        </Box>
                      ) : (
                        <Chip
                          label="Not Available"
                          size="small"
                          color="error"
                          variant="outlined"
                        />
                      )}
                    </Box>
                  </CardContent>
                </Card>
              ))}
            </Box>

            <Box className="mt-6 p-4 bg-blue-50 rounded-lg">
              <Typography variant="subtitle2" className="font-bold mb-2 text-blue-800">
                Schedule Summary
              </Typography>
              <ul className="space-y-1 text-sm text-blue-700">
                <li className="flex items-center">
                  <EventAvailable fontSize="small" className="mr-2" />
                  <span>25 hours available this week</span>
                </li>
                <li className="flex items-center">
                  <Person fontSize="small" className="mr-2" />
                  <span>18 scheduled appointments</span>
                </li>
                <li className="flex items-center">
                  <CalendarToday fontSize="small" className="mr-2" />
                  <span>Next available slot: Tomorrow, 10:00 AM</span>
                </li>
              </ul>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* Add Time Slot Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add New Time Slot</DialogTitle>
        <DialogContent>
          <Box className="space-y-4 pt-4">
            <TextField
              fullWidth
              label="Date"
              type="date"
              required
              InputLabelProps={{ shrink: true }}
            />
            <Box className="flex space-x-4">
              <TextField
                fullWidth
                label="Start Time"
                type="time"
                required
                InputLabelProps={{ shrink: true }}
              />
              <TextField
                fullWidth
                label="End Time"
                type="time"
                required
                InputLabelProps={{ shrink: true }}
              />
            </Box>
            <TextField
              select
              fullWidth
              label="Slot Type"
              defaultValue="consultation"
            >
              <MenuItem value="consultation">Consultation</MenuItem>
              <MenuItem value="follow-up">Follow-up</MenuItem>
              <MenuItem value="emergency">Emergency</MenuItem>
              <MenuItem value="surgery">Surgery</MenuItem>
            </TextField>
            <TextField
              fullWidth
              label="Duration (minutes)"
              type="number"
              defaultValue="30"
            />
            <FormControlLabel
              control={<Switch defaultChecked />}
              label="Recurring weekly"
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={() => setOpenDialog(false)}>
            Add Slot
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  )
}

export default DoctorSchedule