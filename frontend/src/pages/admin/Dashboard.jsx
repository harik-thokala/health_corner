import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import SettingsIcon from '@mui/icons-material/Settings';

const AdminDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({});
  const [recentActivities, setRecentActivities] = useState([]);
  const [systemMetrics, setSystemMetrics] = useState([]);

  useEffect(() => {
    // Mock data loading
    setLoading(true);
    
    setTimeout(() => {
      setStats({
        totalUsers: 1245,
        todayAppointments: 89,
        activeDoctors: 42,
        monthlyRevenue: '$45,670',
        occupancyRate: '78%',
        avgWaitTime: '18min'
      });

      setRecentActivities([
        { id: 1, user: 'New Patient', action: 'Registered', time: '10 min ago', type: 'success' },
        { id: 2, user: 'Dr. James', action: 'Added prescription', time: '30 min ago', type: 'info' },
        { id: 3, user: 'System', action: 'Backup completed', time: '2 hours ago', type: 'info' },
      ]);

      setSystemMetrics([
        { name: 'System Uptime', value: 99.8, status: 'good' },
        { name: 'Server Load', value: 68, status: 'good' },
        { name: 'Database', value: 95, status: 'warning' },
        { name: 'API Response', value: 120, status: 'good' },
      ]);

      setLoading(false);
    }, 500);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch(status) {
      case 'good': return 'bg-green-100 text-green-800';
      case 'warning': return 'bg-yellow-100 text-yellow-800';
      case 'critical': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getActivityIcon = (type) => {
    switch(type) {
      case 'success': return '✅';
      case 'warning': return '⚠️';
      case 'info': return 'ℹ️';
      default: return '📝';
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          System Overview
        </h1>
        <p className="text-gray-600 mt-2">
          Welcome back, <span className="font-semibold text-blue-600">{user?.name || 'Admin'}</span>. 
          Here's what's happening with your hospital today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Users</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{stats.totalUsers}</p>
              <p className="text-xs text-green-600 mt-1">↑ 5% from last month</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <span className="text-2xl">👥</span>
            </div>
          </div>
        </div>

        <div className="card hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Today's Appointments</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{stats.todayAppointments}</p>
              <p className="text-xs text-green-600 mt-1">↑ 12 from yesterday</p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <span className="text-2xl">📅</span>
            </div>
          </div>
        </div>

        <div className="card hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Doctors</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{stats.activeDoctors}</p>
              <p className="text-xs text-green-600 mt-1">↑ 3 new this month</p>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg">
              <span className="text-2xl">👨‍⚕️</span>
            </div>
          </div>
        </div>

        <div className="card hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Monthly Revenue</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{stats.monthlyRevenue}</p>
              <p className="text-xs text-green-600 mt-1">↑ 8.2% growth</p>
            </div>
            <div className="p-3 bg-yellow-50 rounded-lg">
              <span className="text-2xl">💰</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* System Health */}
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-6">System Health</h2>
          <div className="space-y-4">
            {systemMetrics.map((metric, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{metric.name}</p>
                  <p className="text-sm text-gray-600">{metric.name === 'API Response' ? 'ms' : '%'}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-lg font-bold">{metric.value}</span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(metric.status)}`}>
                    {metric.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activities */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Recent Activities</h2>
            <Link to="/admin/activities" className="text-blue-600 hover:text-blue-800 text-sm">
              View all
            </Link>
          </div>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                <div className="text-lg">{getActivityIcon(activity.type)}</div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{activity.user}</p>
                  <p className="text-sm text-gray-600">{activity.action}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">{activity.time}</p>
                  <span className={`inline-block px-2 py-1 rounded text-xs mt-1 ${
                    activity.type === 'success' ? 'bg-green-100 text-green-800' :
                    activity.type === 'warning' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {activity.type}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card mt-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            onClick={() => navigate('/admin/users')}
            className="p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors text-left"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <span className="text-xl">👥</span>
              </div>
              <div>
                <h3 className="font-medium text-gray-900">Manage Users</h3>
                <p className="text-sm text-gray-600">Add/Edit staff accounts</p>
              </div>
            </div>
          </button>
          
          <button
            onClick={() => navigate('/admin/appointments')}
            className="p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors text-left"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <span className="text-xl">📅</span>
              </div>
              <div>
                <h3 className="font-medium text-gray-900">Appointments</h3>
                <p className="text-sm text-gray-600">View all appointments</p>
              </div>
            </div>
          </button>
          
          <button
            onClick={() => navigate('/admin/reports')}
            className="p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors text-left"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <span className="text-xl">📊</span>
              </div>
              <div>
                <h3 className="font-medium text-gray-900">Reports</h3>
                <p className="text-sm text-gray-600">Generate reports</p>
              </div>
            </div>
          </button>
          
          <button
            onClick={() => navigate('/admin/settings')}
            className="p-4 bg-yellow-50 rounded-lg hover:bg-yellow-100 transition-colors text-left"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <span className="text-xl">⚙️</span>
              </div>
              <div>
                <h3 className="font-medium text-gray-900">Settings</h3>
                <p className="text-sm text-gray-600">System configuration</p>
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Charts Placeholder */}
      <div className="card mt-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Appointment Trends</h2>
        <div className="p-8 bg-gray-50 rounded-lg text-center">
          <div className="text-4xl mb-4">📈</div>
          <p className="text-gray-600">Charts will be displayed here</p>
          <p className="text-sm text-gray-500 mt-2">Install recharts library for interactive charts</p>
          <div className="mt-4 p-3 bg-blue-50 rounded-lg inline-block">
            <code className="text-sm">npm install recharts</code>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;