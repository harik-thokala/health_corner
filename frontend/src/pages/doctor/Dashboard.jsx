import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import {
  Container,
  Grid,
  Paper,
  Typography,
  Box,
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
  CircularProgress,
  Avatar,
  LinearProgress,
} from '@mui/material';
import {
  People,
  CalendarToday,
  AccessTime,
  LocalHospital,
  TrendingUp,
  CheckCircle,
  Pending,
  Schedule,
  MonetizationOn,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const DoctorDashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalPatients: 0,
    todayAppointments: 0,
    completedAppointments: 0,
    monthlyEarnings: 0,
  });

  const [appointments, setAppointments] = useState([]);
  const [recentPatients, setRecentPatients] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Mock data
        const mockAppointments = [
          { id: 1, patient: 'John Doe', time: '09:00 AM', status: 'completed', type: 'Consultation' },
          { id: 2, patient: 'Jane Smith', time: '10:30 AM', status: 'in-progress', type: 'Follow-up' },
          { id: 3, patient: 'Robert Johnson', time: '11:45 AM', status: 'pending', type: 'Checkup' },
          { id: 4, patient: 'Sarah Williams', time: '02:00 PM', status: 'pending', type: 'Consultation' },
          { id: 5, patient: 'Michael Brown', time: '03:30 PM', status: 'pending', type: 'Lab Review' },
        ];

        const mockPatients = [
          { id: 1, name: 'John Doe', lastVisit: '2024-01-10', condition: 'Hypertension' },
          { id: 2, name: 'Jane Smith', lastVisit: '2024-01-09', condition: 'Diabetes' },
          { id: 3, name: 'Robert Johnson', lastVisit: '2024-01-08', condition: 'Asthma' },
          { id: 4, name: 'Sarah Williams', lastVisit: '2024-01-07', condition: 'Arthritis' },
        ];

        const mockMonthlyData = [
          { month: 'Jan', patients: 65, revenue: 12000 },
          { month: 'Feb', patients: 78, revenue: 14500 },
          { month: 'Mar', patients: 90, revenue: 16800 },
          { month: 'Apr', patients: 85, revenue: 15500 },
          { month: 'May', patients: 95, revenue: 17800 },
          { month: 'Jun', patients: 110, revenue: 19500 },
        ];

        setAppointments(mockAppointments);
        setRecentPatients(mockPatients);
        setMonthlyData(mockMonthlyData);
        setStats({
          totalPatients: 156,
          todayAppointments: mockAppointments.length,
          completedAppointments: mockAppointments.filter(a => a.status === 'completed').length,
          monthlyEarnings: 125600,
        });
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'success';
      case 'in-progress': return 'info';
      case 'pending': return 'warning';
      default: return 'default';
    }
  };

  const calculateProgress = () => {
    const completed = appointments.filter(a => a.status === 'completed').length;
    const total = appointments.length;
    return total > 0 ? (completed / total) * 100 : 0;
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 0, pt: 0 }}>
      {/* Welcome Section */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 600, color: '#1e293b', mb: 1 }}>
          Welcome, Dr. {user?.name?.split(' ')[0] || 'Doctor'}!
        </Typography>
        <Typography variant="body1" sx={{ color: '#64748b' }}>
          Here's your practice overview for today
        </Typography>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: '100%', borderRadius: 2, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography color="textSecondary" variant="body2" gutterBottom>
                    Total Patients
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    {stats.totalPatients}
                  </Typography>
                  <Typography variant="caption" color="success.main" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <TrendingUp fontSize="small" /> 12% growth
                  </Typography>
                </Box>
                <Avatar sx={{ bgcolor: '#3b82f6', width: 56, height: 56 }}>
                  <People />
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: '100%', borderRadius: 2, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography color="textSecondary" variant="body2" gutterBottom>
                    Today's Appointments
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 700, color: '#10b981' }}>
                    {stats.todayAppointments}
                  </Typography>
                  <Box sx={{ mt: 1 }}>
                    <LinearProgress 
                      variant="determinate" 
                      value={calculateProgress()} 
                      sx={{ height: 6, borderRadius: 3 }}
                    />
                    <Typography variant="caption" color="textSecondary">
                      {stats.completedAppointments}/{stats.todayAppointments} completed
                    </Typography>
                  </Box>
                </Box>
                <Avatar sx={{ bgcolor: '#10b981', width: 56, height: 56 }}>
                  <CalendarToday />
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: '100%', borderRadius: 2, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography color="textSecondary" variant="body2" gutterBottom>
                    Monthly Revenue
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 700, color: '#f59e0b' }}>
                    ${stats.monthlyEarnings.toLocaleString()}
                  </Typography>
                  <Typography variant="caption" color="success.main" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <TrendingUp fontSize="small" /> 18% growth
                  </Typography>
                </Box>
                <Avatar sx={{ bgcolor: '#f59e0b', width: 56, height: 56 }}>
                  <MonetizationOn />
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: '100%', borderRadius: 2, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography color="textSecondary" variant="body2" gutterBottom>
                    Avg. Wait Time
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 700, color: '#8b5cf6' }}>
                    15min
                  </Typography>
                  <Typography variant="caption" color="success.main">
                    5min less than last month
                  </Typography>
                </Box>
                <Avatar sx={{ bgcolor: '#8b5cf6', width: 56, height: 56 }}>
                  <AccessTime />
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Charts and Tables */}
      <Grid container spacing={3}>
        {/* Patient Growth Chart */}
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3, borderRadius: 2, boxShadow: '0 1px 3px rgba(0,0,0,0.1)', height: '100%' }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
              Patient Growth & Revenue
            </Typography>
            <Box sx={{ height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip 
                    formatter={(value, name) => [
                      name === 'patients' ? `${value} patients` : `$${value.toLocaleString()}`,
                      name === 'patients' ? 'Patients' : 'Revenue'
                    ]}
                  />
                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="patients"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    dot={{ r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="revenue"
                    stroke="#10b981"
                    strokeWidth={2}
                    dot={{ r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Box>
          </Paper>
        </Grid>

        {/* Today's Schedule */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, borderRadius: 2, boxShadow: '0 1px 3px rgba(0,0,0,0.1)', height: '100%' }}>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Today's Schedule
              </Typography>
              <Button 
                variant="outlined" 
                size="small"
                onClick={() => navigate('/doctor/schedule')}
              >
                View All
              </Button>
            </Box>
            
            <Box sx={{ maxHeight: 300, overflow: 'auto' }}>
              {appointments.map((appointment) => (
                <Box
                  key={appointment.id}
                  sx={{
                    p: 2,
                    mb: 2,
                    borderRadius: 1,
                    border: '1px solid',
                    borderColor: getStatusColor(appointment.status) === 'success' ? '#d1fae5' :
                                 getStatusColor(appointment.status) === 'info' ? '#dbeafe' :
                                 '#fef3c7',
                    bgcolor: getStatusColor(appointment.status) === 'success' ? '#ecfdf5' :
                             getStatusColor(appointment.status) === 'info' ? '#eff6ff' :
                             '#fffbeb',
                  }}
                >
                  <Box display="flex" justifyContent="space-between" alignItems="flex-start">
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        {appointment.patient}
                      </Typography>
                      <Typography variant="caption" color="textSecondary">
                        {appointment.type}
                      </Typography>
                    </Box>
                    <Chip
                      label={appointment.status}
                      color={getStatusColor(appointment.status)}
                      size="small"
                    />
                  </Box>
                  <Box display="flex" alignItems="center" mt={1}>
                    <Schedule fontSize="small" sx={{ mr: 1, color: '#64748b' }} />
                    <Typography variant="body2">{appointment.time}</Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </Paper>
        </Grid>

        {/* Recent Patients Table */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3, borderRadius: 2, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Recent Patients
              </Typography>
              <Button 
                variant="outlined"
                onClick={() => navigate('/doctor/patients')}
              >
                View All Patients
              </Button>
            </Box>
            
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Patient Name</TableCell>
                    <TableCell>Last Visit</TableCell>
                    <TableCell>Condition</TableCell>
                    <TableCell>Next Appointment</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {recentPatients.map((patient) => (
                    <TableRow key={patient.id} hover>
                      <TableCell>
                        <Box display="flex" alignItems="center">
                          <Avatar sx={{ width: 32, height: 32, mr: 2, bgcolor: '#3b82f6' }}>
                            {patient.name.charAt(0)}
                          </Avatar>
                          {patient.name}
                        </Box>
                      </TableCell>
                      <TableCell>{patient.lastVisit}</TableCell>
                      <TableCell>
                        <Chip
                          label={patient.condition}
                          size="small"
                          variant="outlined"
                          sx={{ borderColor: '#d1fae5', bgcolor: '#ecfdf5', color: '#065f46' }}
                        />
                      </TableCell>
                      <TableCell>Tomorrow, 10:00 AM</TableCell>
                      <TableCell align="right">
                        <Button size="small" variant="outlined" sx={{ mr: 1 }}>
                          View
                        </Button>
                        <Button size="small" variant="contained">
                          Message
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default DoctorDashboard;