import { useState, useEffect } from 'react'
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
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from '@mui/material'
import {
  TrendingUp,
  TrendingDown,
  People,
  LocalHospital,
  CalendarToday,
  MonetizationOn,
  Download,
  FilterList,
  AccessTime,
} from '@mui/icons-material'

const SystemAnalytics = () => {
  const [timeRange, setTimeRange] = useState('month')
  const [analytics, setAnalytics] = useState({
    patientGrowth: 0,
    doctorGrowth: 0,
    appointmentGrowth: 0,
    revenueGrowth: 0,
  })

  const [topDepartments, setTopDepartments] = useState([])
  const [patientDemographics, setPatientDemographics] = useState([])

  useEffect(() => {
    // Mock data
    setAnalytics({
      patientGrowth: 12.5,
      doctorGrowth: 8.2,
      appointmentGrowth: 15.7,
      revenueGrowth: 18.3,
    })

    setTopDepartments([
      { name: 'Cardiology', patients: 245, growth: 15, revenue: 125000 },
      { name: 'Neurology', patients: 198, growth: 12, revenue: 98000 },
      { name: 'Orthopedics', patients: 176, growth: 8, revenue: 85000 },
      { name: 'Pediatrics', patients: 154, growth: 10, revenue: 72000 },
      { name: 'Dermatology', patients: 132, growth: 18, revenue: 68000 },
    ])

    setPatientDemographics([
      { ageGroup: '0-18', count: 156, percentage: 12.5 },
      { ageGroup: '19-35', count: 312, percentage: 25.0 },
      { ageGroup: '36-50', count: 374, percentage: 30.0 },
      { ageGroup: '51-65', count: 280, percentage: 22.5 },
      { ageGroup: '65+', count: 126, percentage: 10.0 },
    ])
  }, [timeRange])

  const getGrowthColor = (value) => {
    return value >= 0 ? 'text-green-600' : 'text-red-600'
  }

  const getGrowthIcon = (value) => {
    return value >= 0 ? <TrendingUp /> : <TrendingDown />
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Box className="flex justify-between items-center">
        <div>
          <Typography variant="h4" className="font-bold text-gray-800">
            System Analytics
          </Typography>
          <Typography variant="body1" className="text-gray-600">
            Comprehensive system performance metrics
          </Typography>
        </div>
        <Box className="flex space-x-2">
          <FormControl size="small" className="w-40">
            <InputLabel>Time Range</InputLabel>
            <Select
              value={timeRange}
              label="Time Range"
              onChange={(e) => setTimeRange(e.target.value)}
            >
              <MenuItem value="week">Last Week</MenuItem>
              <MenuItem value="month">Last Month</MenuItem>
              <MenuItem value="quarter">Last Quarter</MenuItem>
              <MenuItem value="year">Last Year</MenuItem>
            </Select>
          </FormControl>
          <Button variant="outlined" startIcon={<Download />}>
            Export Report
          </Button>
        </Box>
      </Box>

      {/* Growth Metrics */}
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box className="flex items-center justify-between">
                <div>
                  <Typography color="text.secondary" gutterBottom>
                    Patient Growth
                  </Typography>
                  <Box className="flex items-center">
                    <Typography variant="h4" className="font-bold mr-2">
                      {analytics.patientGrowth}%
                    </Typography>
                    <Box className={getGrowthColor(analytics.patientGrowth)}>
                      {getGrowthIcon(analytics.patientGrowth)}
                    </Box>
                  </Box>
                </div>
                <Avatar className="bg-blue-100 text-blue-600">
                  <People />
                </Avatar>
              </Box>
              <Typography variant="caption" color="text.secondary">
                +124 new patients this {timeRange}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box className="flex items-center justify-between">
                <div>
                  <Typography color="text.secondary" gutterBottom>
                    Doctor Growth
                  </Typography>
                  <Box className="flex items-center">
                    <Typography variant="h4" className="font-bold mr-2">
                      {analytics.doctorGrowth}%
                    </Typography>
                    <Box className={getGrowthColor(analytics.doctorGrowth)}>
                      {getGrowthIcon(analytics.doctorGrowth)}
                    </Box>
                  </Box>
                </div>
                <Avatar className="bg-green-100 text-green-600">
                  <LocalHospital />
                </Avatar>
              </Box>
              <Typography variant="caption" color="text.secondary">
                +8 new doctors this {timeRange}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box className="flex items-center justify-between">
                <div>
                  <Typography color="text.secondary" gutterBottom>
                    Appointment Growth
                  </Typography>
                  <Box className="flex items-center">
                    <Typography variant="h4" className="font-bold mr-2">
                      {analytics.appointmentGrowth}%
                    </Typography>
                    <Box className={getGrowthColor(analytics.appointmentGrowth)}>
                      {getGrowthIcon(analytics.appointmentGrowth)}
                    </Box>
                  </Box>
                </div>
                <Avatar className="bg-orange-100 text-orange-600">
                  <CalendarToday />
                </Avatar>
              </Box>
              <Typography variant="caption" color="text.secondary">
                +256 appointments this {timeRange}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box className="flex items-center justify-between">
                <div>
                  <Typography color="text.secondary" gutterBottom>
                    Revenue Growth
                  </Typography>
                  <Box className="flex items-center">
                    <Typography variant="h4" className="font-bold mr-2">
                      {analytics.revenueGrowth}%
                    </Typography>
                    <Box className={getGrowthColor(analytics.revenueGrowth)}>
                      {getGrowthIcon(analytics.revenueGrowth)}
                    </Box>
                  </Box>
                </div>
                <Avatar className="bg-purple-100 text-purple-600">
                  <MonetizationOn />
                </Avatar>
              </Box>
              <Typography variant="caption" color="text.secondary">
                $25.6K revenue this {timeRange}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Main Content */}
      <Grid container spacing={3}>
        {/* Top Departments */}
        <Grid item xs={12} lg={8}>
          <Paper className="p-6">
            <Box className="flex justify-between items-center mb-6">
              <Typography variant="h6" className="font-bold">
                Top Performing Departments
              </Typography>
              <Button startIcon={<FilterList />} variant="outlined" size="small">
                Filter
              </Button>
            </Box>
            
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow className="bg-gray-50">
                    <TableCell>Department</TableCell>
                    <TableCell align="center">Patients</TableCell>
                    <TableCell align="center">Growth</TableCell>
                    <TableCell align="center">Revenue</TableCell>
                    <TableCell align="center">Avg. Wait Time</TableCell>
                    <TableCell align="right">Performance</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {topDepartments.map((dept, index) => (
                    <TableRow key={index} hover>
                      <TableCell>
                        <Typography className="font-medium">{dept.name}</Typography>
                      </TableCell>
                      <TableCell align="center">
                        <Typography className="font-bold">{dept.patients}</Typography>
                      </TableCell>
                      <TableCell align="center">
                        <Box className="flex items-center justify-center">
                          <Box className={getGrowthColor(dept.growth)}>
                            {getGrowthIcon(dept.growth)}
                          </Box>
                          <Typography className={`ml-1 ${getGrowthColor(dept.growth)}`}>
                            {dept.growth}%
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell align="center">
                        <Typography className="font-bold">
                          ${dept.revenue.toLocaleString()}
                        </Typography>
                      </TableCell>
                      <TableCell align="center">
                        <Box className="flex items-center justify-center">
                          <AccessTime fontSize="small" className="mr-1 text-gray-400" />
                          <Typography>24 min</Typography>
                        </Box>
                      </TableCell>
                      <TableCell align="right">
                        <Box className="flex justify-end">
                          <Box className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <Box
                              className="h-full bg-gradient-to-r from-green-400 to-green-600"
                              style={{ width: `${Math.min(dept.growth * 5, 100)}%` }}
                            />
                          </Box>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>

        {/* Patient Demographics */}
        <Grid item xs={12} lg={4}>
          <Paper className="p-6">
            <Typography variant="h6" className="font-bold mb-6">
              Patient Demographics
            </Typography>
            
            <div className="space-y-4">
              {patientDemographics.map((demo, index) => (
                <div key={index}>
                  <Box className="flex justify-between items-center mb-1">
                    <Typography variant="body2" className="font-medium">
                      {demo.ageGroup} years
                    </Typography>
                    <Typography variant="body2" className="font-bold">
                      {demo.count} ({demo.percentage}%)
                    </Typography>
                  </Box>
                  <Box className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <Box
                      className="h-full bg-gradient-to-r from-blue-400 to-blue-600"
                      style={{ width: `${demo.percentage}%` }}
                    />
                  </Box>
                </div>
              ))}
            </div>

            <Box className="mt-6 p-4 bg-gray-50 rounded-lg">
              <Typography variant="subtitle2" className="font-bold mb-2">
                Key Insights
              </Typography>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start">
                  <Box className="w-2 h-2 bg-blue-500 rounded-full mt-1 mr-2" />
                  <span>36-50 age group is the largest (30%)</span>
                </li>
                <li className="flex items-start">
                  <Box className="w-2 h-2 bg-green-500 rounded-full mt-1 mr-2" />
                  <span>Pediatric patients increased by 15%</span>
                </li>
                <li className="flex items-start">
                  <Box className="w-2 h-2 bg-purple-500 rounded-full mt-1 mr-2" />
                  <span>Senior care needs growing steadily</span>
                </li>
              </ul>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* Additional Metrics */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper className="p-6">
            <Typography variant="h6" className="font-bold mb-6">
              System Performance
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={6}>
                <Card variant="outlined">
                  <CardContent className="text-center">
                    <Typography color="text.secondary">Server Uptime</Typography>
                    <Typography variant="h3" className="font-bold text-green-600">
                      99.9%
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={6}>
                <Card variant="outlined">
                  <CardContent className="text-center">
                    <Typography color="text.secondary">Response Time</Typography>
                    <Typography variant="h3" className="font-bold text-blue-600">
                      124ms
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={6}>
                <Card variant="outlined">
                  <CardContent className="text-center">
                    <Typography color="text.secondary">Active Sessions</Typography>
                    <Typography variant="h3" className="font-bold text-orange-600">
                      156
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={6}>
                <Card variant="outlined">
                  <CardContent className="text-center">
                    <Typography color="text.secondary">Data Accuracy</Typography>
                    <Typography variant="h3" className="font-bold text-purple-600">
                      99.5%
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper className="p-6">
            <Typography variant="h6" className="font-bold mb-6">
              Recent System Alerts
            </Typography>
            <div className="space-y-3">
              {[
                { message: 'Database backup completed successfully', time: '2 hours ago', level: 'info' },
                { message: 'High memory usage detected on server 3', time: '5 hours ago', level: 'warning' },
                { message: 'New doctor registration needs approval', time: '1 day ago', level: 'info' },
                { message: 'Scheduled maintenance in 3 days', time: '2 days ago', level: 'info' },
              ].map((alert, index) => (
                <Box
                  key={index}
                  className={`p-3 rounded-lg ${
                    alert.level === 'warning' ? 'bg-yellow-50 border border-yellow-200' : 'bg-gray-50'
                  }`}
                >
                  <Typography variant="body2" className="font-medium">
                    {alert.message}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {alert.time}
                  </Typography>
                </Box>
              ))}
            </div>
          </Paper>
        </Grid>
      </Grid>
    </div>
  )
}

export default SystemAnalytics