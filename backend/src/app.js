const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
const mysql = require('mysql2/promise');

// Create connection pool
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test database connection
pool.getConnection()
  .then(connection => {
    console.log('✅ Database connected successfully');
    connection.release();
  })
  .catch(err => {
    console.error('❌ Database connection failed:', err.message);
    console.log('💡 Make sure:');
    console.log('1. MySQL is running (XAMPP/WAMP/MAMP)');
    console.log('2. Database "healthcare_db" exists');
    console.log('3. Credentials in .env are correct');
  });

// Basic routes
app.get('/', (req, res) => {
  res.json({ 
    message: '🏥 Healthcare Management System API',
    version: '1.0.0',
    status: 'running',
    endpoints: {
      auth: '/api/auth',
      patients: '/api/patients',
      doctors: '/api/doctors',
      admin: '/api/admin',
      test: '/api/test'
    }
  });
});

app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy',
    timestamp: new Date().toISOString(),
    database: 'MySQL',
    port: process.env.PORT
  });
});

// Test database endpoint
app.get('/api/test-db', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT 1 + 1 AS result');
    res.json({
      success: true,
      message: 'Database connection successful',
      data: rows[0]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Database connection failed',
      message: error.message
    });
  }
});

// Demo authentication endpoints (for frontend testing)
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Check if user exists in database
    const [users] = await pool.query(
      'SELECT id, email, role, full_name FROM users WHERE email = ?',
      [email]
    );
    
    if (users.length === 0) {
      // For demo purposes, create fake responses
      const demoUsers = {
        'admin@hospital.com': { 
          id: 1, 
          role: 'admin', 
          name: 'System Administrator',
          token: 'demo_admin_token_123'
        },
        'doctor1@hospital.com': { 
          id: 2, 
          role: 'doctor', 
          name: 'Dr. Sarah Johnson',
          token: 'demo_doctor_token_123'
        },
        'patient1@email.com': { 
          id: 3, 
          role: 'patient', 
          name: 'John Smith',
          token: 'demo_patient_token_123'
        }
      };
      
      const user = demoUsers[email];
      
      if (user && (password === 'admin123' || password === 'doctor123' || password === 'patient123')) {
        res.json({
          success: true,
          message: 'Login successful (demo)',
          token: user.token,
          user: {
            id: user.id,
            email: email,
            role: user.role,
            name: user.name
          }
        });
      } else {
        res.status(401).json({ 
          success: false,
          error: 'Invalid credentials' 
        });
      }
    } else {
      // Real database user found
      const user = users[0];
      // Note: In production, you should verify password with bcrypt
      res.json({
        success: true,
        message: 'Login successful',
        token: 'jwt_token_' + user.id,
        user: user
      });
    }
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Login failed',
      message: error.message 
    });
  }
});

app.post('/api/auth/register', async (req, res) => {
  try {
    const { email, password, role, full_name, phone } = req.body;
    
    // Check if user already exists
    const [existing] = await pool.query(
      'SELECT id FROM users WHERE email = ?',
      [email]
    );
    
    if (existing.length > 0) {
      return res.status(400).json({
        success: false,
        error: 'User already exists'
      });
    }
    
    // Insert new user
    const [result] = await pool.query(
      'INSERT INTO users (email, password, role, full_name, phone) VALUES (?, ?, ?, ?, ?)',
      [email, password, role, full_name, phone]
    );
    
    res.json({
      success: true,
      message: 'User registered successfully',
      userId: result.insertId
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      success: false,
      error: 'Registration failed',
      message: error.message
    });
  }
});

// Get all users (for testing)
app.get('/api/users', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, email, role, full_name, phone, created_at FROM users'
    );
    res.json({
      success: true,
      count: rows.length,
      users: rows
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch users',
      message: error.message
    });
  }
});

// Demo data endpoints for frontend
app.get('/api/demo/doctors', async (req, res) => {
  try {
    const [doctors] = await pool.query(`
      SELECT u.full_name, d.specialization, d.experience_years, d.consultation_fee
      FROM users u
      JOIN doctors d ON u.id = d.user_id
    `);
    
    // If no doctors in DB, return demo data
    if (doctors.length === 0) {
      res.json({
        success: true,
        doctors: [
          {
            id: 1,
            name: 'Dr. Sarah Johnson',
            specialization: 'Cardiology',
            experience: 10,
            fee: 150,
            available: true
          },
          {
            id: 2,
            name: 'Dr. Michael Chen',
            specialization: 'Neurology',
            experience: 8,
            fee: 200,
            available: true
          }
        ]
      });
    } else {
      res.json({
        success: true,
        doctors: doctors
      });
    }
  } catch (error) {
    res.json({
      success: true,
      doctors: []  // Return empty array on error
    });
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found',
    path: req.originalUrl
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({
    success: false,
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 API Base URL: http://localhost:${PORT}`);
  console.log(`🌐 Health Check: http://localhost:${PORT}/health`);
  console.log(`🔗 Frontend URL: ${process.env.CORS_ORIGIN}`);
  console.log(`📊 Database: ${process.env.DB_NAME}@${process.env.DB_HOST}`);
});