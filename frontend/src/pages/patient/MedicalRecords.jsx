import { useState } from 'react'
import {
  Paper,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  InputAdornment,
} from '@mui/material'
import {
  Search,
  FilterList,
  Download,
  Visibility,
  MedicalServices,
  Description,
  PictureAsPdf,
  InsertDriveFile,
  CalendarToday,
  Person,
} from '@mui/icons-material'

const PatientMedicalRecords = () => {
  const [records, setRecords] = useState([
    {
      id: 1,
      date: '2024-01-10',
      type: 'Lab Report',
      doctor: 'Dr. Sarah Johnson',
      description: 'Complete Blood Count (CBC)',
      fileType: 'pdf',
      status: 'completed',
    },
    {
      id: 2,
      date: '2024-01-05',
      type: 'Prescription',
      doctor: 'Dr. Michael Chen',
      description: 'Diabetes medication',
      fileType: 'document',
      status: 'active',
    },
    {
      id: 3,
      date: '2023-12-20',
      type: 'X-Ray',
      doctor: 'Dr. Emily Wilson',
      description: 'Chest X-Ray results',
      fileType: 'image',
      status: 'completed',
    },
    {
      id: 4,
      date: '2023-12-15',
      type: 'Consultation',
      doctor: 'Dr. James Brown',
      description: 'Annual checkup notes',
      fileType: 'document',
      status: 'completed',
    },
    {
      id: 5,
      date: '2023-11-30',
      type: 'Lab Report',
      doctor: 'Dr. Sarah Johnson',
      description: 'Liver function test',
      fileType: 'pdf',
      status: 'completed',
    },
  ])

  const [selectedRecord, setSelectedRecord] = useState(null)
  const [openDialog, setOpenDialog] = useState(false)

  const getFileIcon = (type) => {
    switch (type) {
      case 'pdf':
        return <PictureAsPdf className="text-red-500" />
      case 'image':
        return <MedicalServices className="text-blue-500" />
      default:
        return <InsertDriveFile className="text-gray-500" />
    }
  }

  const handleViewRecord = (record) => {
    setSelectedRecord(record)
    setOpenDialog(true)
  }

  return (
    <div className="space-y-6">
      <Box className="flex justify-between items-center">
        <div>
          <Typography variant="h4" className="font-bold text-gray-800">
            Medical Records
          </Typography>
          <Typography variant="body1" className="text-gray-600">
            Your complete medical history
          </Typography>
        </div>
        <Button variant="outlined" startIcon={<Download />}>
          Export All
        </Button>
      </Box>

      {/* Stats */}
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent className="text-center">
              <MedicalServices className="text-3xl text-blue-500 mx-auto mb-2" />
              <Typography variant="h4" className="font-bold">
                {records.length}
              </Typography>
              <Typography color="text.secondary">Total Records</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent className="text-center">
              <Description className="text-3xl text-green-500 mx-auto mb-2" />
              <Typography variant="h4" className="font-bold">
                {records.filter(r => r.type === 'Lab Report').length}
              </Typography>
              <Typography color="text.secondary">Lab Reports</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent className="text-center">
              <Person className="text-3xl text-purple-500 mx-auto mb-2" />
              <Typography variant="h4" className="font-bold">
                {new Set(records.map(r => r.doctor)).size}
              </Typography>
              <Typography color="text.secondary">Doctors</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent className="text-center">
              <CalendarToday className="text-3xl text-orange-500 mx-auto mb-2" />
              <Typography variant="h4" className="font-bold">
                2023-2024
              </Typography>
              <Typography color="text.secondary">Time Period</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Search and Filter */}
      <Paper className="p-4">
        <Box className="flex items-center space-x-4">
          <TextField
            placeholder="Search records..."
            fullWidth
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              ),
            }}
          />
          <Button startIcon={<FilterList />} variant="outlined">
            Filter
          </Button>
        </Box>
      </Paper>

      {/* Records Table */}
      <Paper>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow className="bg-gray-50">
                <TableCell>Date</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Doctor</TableCell>
                <TableCell>Description</TableCell>
                <TableCell>File Type</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {records.map((record) => (
                <TableRow key={record.id} hover>
                  <TableCell>
                    <Typography className="font-medium">{record.date}</Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={record.type}
                      size="small"
                      className={
                        record.type === 'Lab Report'
                          ? 'bg-blue-50 text-blue-700'
                          : record.type === 'Prescription'
                          ? 'bg-green-50 text-green-700'
                          : 'bg-purple-50 text-purple-700'
                      }
                    />
                  </TableCell>
                  <TableCell>
                    <Typography className="font-medium">{record.doctor}</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">{record.description}</Typography>
                  </TableCell>
                  <TableCell>
                    <Box className="flex items-center">
                      {getFileIcon(record.fileType)}
                      <Typography className="ml-2 capitalize">{record.fileType}</Typography>
                    </Box>
                  </TableCell>
                  <TableCell align="right">
                    <Box className="flex justify-end space-x-2">
                      <Button
                        size="small"
                        variant="outlined"
                        startIcon={<Visibility />}
                        onClick={() => handleViewRecord(record)}
                      >
                        View
                      </Button>
                      <Button size="small" variant="outlined" startIcon={<Download />}>
                        Download
                      </Button>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* View Record Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="md" fullWidth>
        {selectedRecord && (
          <>
            <DialogTitle>Medical Record Details</DialogTitle>
            <DialogContent>
              <Grid container spacing={3} className="pt-4">
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Date
                  </Typography>
                  <Typography variant="body1" className="font-medium">
                    {selectedRecord.date}
                  </Typography>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Record Type
                  </Typography>
                  <Chip
                    label={selectedRecord.type}
                    className="mt-1"
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Doctor
                  </Typography>
                  <Typography variant="body1" className="font-medium">
                    {selectedRecord.doctor}
                  </Typography>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle2" color="text.secondary">
                    File Type
                  </Typography>
                  <Box className="flex items-center mt-1">
                    {getFileIcon(selectedRecord.fileType)}
                    <Typography className="ml-2 capitalize">{selectedRecord.fileType}</Typography>
                  </Box>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Description
                  </Typography>
                  <Typography variant="body1" className="mt-1">
                    {selectedRecord.description}
                  </Typography>
                </Grid>
                <Grid item xs={12}>
                  <Paper className="p-4 bg-gray-50">
                    <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                      Record Preview
                    </Typography>
                    <Box className="flex items-center justify-center h-64 border-2 border-dashed border-gray-300 rounded-lg">
                      <Box className="text-center">
                        {getFileIcon(selectedRecord.fileType)}
                        <Typography className="mt-2">
                          {selectedRecord.fileType.toUpperCase()} Document
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Click download to view full document
                        </Typography>
                      </Box>
                    </Box>
                  </Paper>
                </Grid>
              </Grid>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setOpenDialog(false)}>Close</Button>
              <Button variant="contained" startIcon={<Download />}>
                Download Full Document
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </div>
  )
}

export default PatientMedicalRecords