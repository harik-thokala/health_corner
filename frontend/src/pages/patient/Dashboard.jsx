import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const PatientDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [upcomingAppointments, setUpcomingAppointments] = useState([]);
  const [medicalStats, setMedicalStats] = useState({});
  const [recentActivities, setRecentActivities] = useState([]);
  const [healthTips, setHealthTips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call delay
    setLoading(true);
    
    setTimeout(() => {
      // Mock data for upcoming appointments
      const mockAppointments = [
        {
          id: 1,
          doctor: 'Dr. Sarah Smith',
          specialization: 'Cardiologist',
          date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 2 days from now
          time: '10:00 AM',
          status: 'confirmed',
          type: 'Consultation',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah'
        },
        {
          id: 2,
          doctor: 'Dr. Michael Chen',
          specialization: 'Dermatologist',
          date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 5 days from now
          time: '2:30 PM',
          status: 'pending',
          type: 'Follow-up',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael'
        },
        {
          id: 3,
          doctor: 'Dr. James Wilson',
          specialization: 'Orthopedic',
          date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 7 days from now
          time: '11:00 AM',
          status: 'confirmed',
          type: 'Check-up',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James'
        },
      ];

      // Mock medical stats
      const mockMedicalStats = {
        bloodPressure: { value: '120/80', status: 'normal', trend: 'stable' },
        heartRate: { value: '72', status: 'normal', trend: 'stable' },
        glucose: { value: '98', status: 'normal', trend: 'improving' },
        cholesterol: { value: '180', status: 'borderline', trend: 'watching' },
        bmi: { value: '24.5', status: 'healthy', trend: 'improving' }
      };

      // Mock recent activities
      const mockActivities = [
        { id: 1, action: 'Appointment booked with Dr. Smith', time: '2 hours ago', type: 'appointment' },
        { id: 2, action: 'Prescription renewed: Lisinopril', time: '1 day ago', type: 'prescription' },
        { id: 3, action: 'Lab test results uploaded', time: '3 days ago', type: 'medical' },
        { id: 4, action: 'Insurance information updated', time: '1 week ago', type: 'profile' },
        { id: 5, action: 'Video consultation completed', time: '2 weeks ago', type: 'consultation' },
      ];

      // Mock health tips
      const mockHealthTips = [
        { id: 1, tip: 'Drink at least 8 glasses of water daily', category: 'Hydration' },
        { id: 2, tip: 'Aim for 30 minutes of moderate exercise daily', category: 'Exercise' },
        { id: 3, tip: 'Include fruits and vegetables in every meal', category: 'Nutrition' },
        { id: 4, tip: 'Get 7-9 hours of quality sleep each night', category: 'Sleep' },
      ];

      setUpcomingAppointments(mockAppointments);
      setMedicalStats(mockMedicalStats);
      setRecentActivities(mockActivities);
      setHealthTips(mockHealthTips);
      setLoading(false);
    }, 1000);
  }, []);

  const getStatusColor = (status) => {
    switch(status) {
      case 'confirmed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'confirmed': return '✅';
      case 'pending': return '⏳';
      case 'cancelled': return '❌';
      case 'completed': return '✓';
      default: return '📅';
    }
  };

  const getMetricStatusColor = (status) => {
    switch(status) {
      case 'normal': 
      case 'healthy': return 'text-green-600';
      case 'borderline': 
      case 'watching': return 'text-yellow-600';
      case 'high': 
      case 'low': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getTrendIcon = (trend) => {
    switch(trend) {
      case 'improving': return '📈';
      case 'stable': return '➡️';
      case 'watching': return '👀';
      case 'worsening': return '📉';
      default: return '📊';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Welcome Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome back, <span className="text-blue-600">{user?.name || 'Patient'}</span>!
        </h1>
        <p className="text-gray-600 mt-2">
          Here's what's happening with your health today
        </p>
        <div className="flex items-center gap-4 mt-4">
          <div className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
            Patient ID: {user?.id || 'P001'}
          </div>
          <div className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
            Last visit: 2 weeks ago
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Upcoming Appointments</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {upcomingAppointments.filter(a => a.status === 'confirmed' || a.status === 'pending').length}
              </p>
              <p className="text-xs text-blue-600 mt-1">
                Next: {upcomingAppointments[0]?.date || 'No appointments'}
              </p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <span className="text-2xl">📅</span>
            </div>
          </div>
          <Link to="/patient/appointments" className="inline-flex items-center text-sm text-blue-600 hover:text-blue-800 mt-4">
            View all appointments →
          </Link>
        </div>

        <div className="card hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Prescriptions</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">3</p>
              <p className="text-xs text-green-600 mt-1">
                Next refill: 5 days
              </p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <span className="text-2xl">💊</span>
            </div>
          </div>
          <button 
            onClick={() => navigate('/patient/prescriptions')}
            className="inline-flex items-center text-sm text-green-600 hover:text-green-800 mt-4"
          >
            View prescriptions →
          </button>
        </div>

        <div className="card hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Pending Tests</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">1</p>
              <p className="text-xs text-yellow-600 mt-1">
                Results due tomorrow
              </p>
            </div>
            <div className="p-3 bg-yellow-50 rounded-lg">
              <span className="text-2xl">🔬</span>
            </div>
          </div>
          <Link to="/patient/medical-records" className="inline-flex items-center text-sm text-yellow-600 hover:text-yellow-800 mt-4">
            Check test results →
          </Link>
        </div>

        <div className="card hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Health Score</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">84/100</p>
              <p className="text-xs text-green-600 mt-1">
                ↑ 5 points this month
              </p>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg">
              <span className="text-2xl">⭐</span>
            </div>
          </div>
          <button 
            onClick={() => alert('Health insights coming soon!')}
            className="inline-flex items-center text-sm text-purple-600 hover:text-purple-800 mt-4"
          >
            View insights →
          </button>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Upcoming Appointments & Health Metrics */}
        <div className="lg:col-span-2 space-y-6">
          {/* Upcoming Appointments */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Upcoming Appointments</h2>
              <Link to="/patient/book-appointment" className="btn-primary text-sm">
                + Book New Appointment
              </Link>
            </div>

            {upcomingAppointments.length > 0 ? (
              <div className="space-y-4">
                {upcomingAppointments.map((appointment) => (
                  <div key={appointment.id} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <img
                          src={appointment.avatar}
                          alt={appointment.doctor}
                          className="w-12 h-12 rounded-full"
                        />
                        <div>
                          <h3 className="font-medium text-gray-900">{appointment.doctor}</h3>
                          <p className="text-sm text-gray-600">{appointment.specialization}</p>
                          <p className="text-sm text-blue-600 mt-1">{appointment.type}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-gray-900">
                          {new Date(appointment.date).toLocaleDateString('en-US', { 
                            weekday: 'short', 
                            month: 'short', 
                            day: 'numeric' 
                          })}
                        </p>
                        <p className="text-sm text-gray-600">{appointment.time}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <span>{getStatusIcon(appointment.status)}</span>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                            {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-3 mt-4">
                      <button className="btn-secondary text-sm flex-1">
                        Reschedule
                      </button>
                      <button className="btn-primary text-sm flex-1">
                        View Details
                      </button>
                      {appointment.status === 'confirmed' && (
                        <button className="btn-primary text-sm flex-1 bg-green-600 hover:bg-green-700">
                          Join Virtual Visit
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="text-4xl mb-4">📅</div>
                <p className="text-gray-600">No upcoming appointments</p>
                <Link to="/patient/book-appointment" className="btn-primary mt-4 inline-block">
                  Book your first appointment
                </Link>
              </div>
            )}
          </div>

          {/* Health Metrics */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Health Metrics</h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {Object.entries(medicalStats).map(([key, metric]) => (
                <div key={key} className="text-center p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 capitalize">{key.replace(/([A-Z])/g, ' $1')}</p>
                  <p className={`text-2xl font-bold mt-2 ${getMetricStatusColor(metric.status)}`}>
                    {metric.value}
                  </p>
                  <div className="flex items-center justify-center gap-1 mt-2">
                    <span className="text-sm">{getTrendIcon(metric.trend)}</span>
                    <span className={`text-xs ${getMetricStatusColor(metric.status)}`}>
                      {metric.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-800">
                <span className="font-medium">Note:</span> These are example metrics. For actual readings, 
                consult with your healthcare provider.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column - Recent Activity & Health Tips */}
        <div className="space-y-6">
          {/* Recent Activity */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Activity</h2>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${
                    activity.type === 'appointment' ? 'bg-blue-50 text-blue-600' :
                    activity.type === 'prescription' ? 'bg-green-50 text-green-600' :
                    activity.type === 'medical' ? 'bg-purple-50 text-purple-600' :
                    'bg-gray-50 text-gray-600'
                  }`}>
                    {activity.type === 'appointment' && '📅'}
                    {activity.type === 'prescription' && '💊'}
                    {activity.type === 'medical' && '📋'}
                    {activity.type === 'consultation' && '🎥'}
                    {activity.type === 'profile' && '👤'}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/patient/activity" className="block text-center text-sm text-blue-600 hover:text-blue-800 mt-4">
              View all activity →
            </Link>
          </div>

          {/* Health Tips */}
          <div className="card bg-gradient-to-br from-green-50 to-blue-50">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Health Tips</h2>
            <div className="space-y-4">
              {healthTips.map((tip) => (
                <div key={tip.id} className="p-3 bg-white/70 rounded-lg">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <span className="text-green-600">💡</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{tip.tip}</p>
                      <span className="inline-block px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full mt-1">
                        {tip.category}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 text-center">
              <button className="text-sm text-green-600 hover:text-green-800 font-medium">
                Show more tips →
              </button>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
            <div className="space-y-3">
              <button
                onClick={() => navigate('/patient/book-appointment')}
                className="w-full flex items-center justify-between p-3 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors"
              >
                <span className="font-medium">Book Appointment</span>
                <span>→</span>
              </button>
              <button
                onClick={() => navigate('/patient/medical-records')}
                className="w-full flex items-center justify-between p-3 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors"
              >
                <span className="font-medium">View Medical Records</span>
                <span>→</span>
              </button>
              <button
                onClick={() => navigate('/patient/prescriptions')}
                className="w-full flex items-center justify-between p-3 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors"
              >
                <span className="font-medium">Request Prescription</span>
                <span>→</span>
              </button>
              <button
                onClick={() => navigate('/patient/insurance')}
                className="w-full flex items-center justify-between p-3 bg-yellow-50 text-yellow-700 rounded-lg hover:bg-yellow-100 transition-colors"
              >
                <span className="font-medium">Update Insurance</span>
                <span>→</span>
              </button>
            </div>
          </div>

          {/* Emergency Contact */}
          <div className="card bg-red-50 border border-red-200">
            <h3 className="font-bold text-red-800 mb-3 flex items-center gap-2">
              <span>🆘</span> Emergency Contact
            </h3>
            <p className="text-sm text-red-700 mb-3">
              In case of emergency, contact:
            </p>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-700">Primary Contact:</span>
                <span className="font-medium">(555) 123-4567</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-700">Hospital:</span>
                <span className="font-medium">City General (555) 987-6543</span>
              </div>
            </div>
            <button className="w-full mt-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm">
              Emergency Help
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Section - Additional Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <div className="card">
          <h3 className="font-bold text-gray-900 mb-3">Medication Reminders</h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
              <span className="text-sm">Lisinopril (10mg)</span>
              <span className="text-xs text-blue-600">8:00 AM Daily</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
              <span className="text-sm">Metformin (500mg)</span>
              <span className="text-xs text-blue-600">With meals</span>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="font-bold text-gray-900 mb-3">Upcoming Tests</h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between p-2 bg-yellow-50 rounded">
              <span className="text-sm">Blood Work</span>
              <span className="text-xs text-yellow-600">Tomorrow</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
              <span className="text-sm">Annual Physical</span>
              <span className="text-xs text-gray-600">Next month</span>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="font-bold text-gray-900 mb-3">Insurance Information</h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Provider:</span>
              <span className="text-sm font-medium">BlueCross</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Member ID:</span>
              <span className="text-sm font-medium">BC123456789</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Expires:</span>
              <span className="text-sm font-medium">Dec 31, 2024</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;