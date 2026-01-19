import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loginUser } from '../../store/slices/authSlice'; // Make sure this path matches your file structure
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [activeDemo, setActiveDemo] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const demoAccounts = {
    patient: { 
      email: "patient@demo.com", 
      password: "demo123",
      role: 'patient'
    },
    doctor: { 
      email: "doctor@demo.com", 
      password: "demo456",
      role: 'doctor'
    },
    admin: { 
      email: "admin@demo.com", 
      password: "demo789",
      role: 'admin'
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      // CORRECTED: Use loginUser instead of login
      const result = await dispatch(loginUser({ email, password })).unwrap();
      
      // If login successful, navigate based on role
      if (result.user?.role) {
        navigate(`/${result.user.role}/dashboard`);
      } else {
        // For demo accounts or if role is not in response
        let userRole = 'patient'; // default
        if (email === demoAccounts.doctor.email) userRole = 'doctor';
        if (email === demoAccounts.admin.email) userRole = 'admin';
        navigate(`/${userRole}/dashboard`);
      }
    } catch (error) {
      console.error('Login failed:', error);
      // CORRECTED: error might be a string, not an object with message property
      alert(`Login failed: ${error || 'Invalid credentials'}`);
    } finally {
      setIsLoading(false);
    }
  };

  const loadDemoAccount = (type) => {
    const demo = demoAccounts[type];
    setEmail(demo.email);
    setPassword(demo.password);
    setActiveDemo(type);
  };

  return (
    <div className="login-container">
      <div className="login-left-panel">
        <div className="login-content">
          <div className="logo">
            <div className="logo-icon">
              <i className="fas fa-stethoscope"></i>
            </div>
            <div className="logo-text">Healthcare Pro</div>
          </div>
          <div className="tagline">Advanced Healthcare Management System</div>
          
          <ul className="features">
            <li>
              <i className="fas fa-shield-alt"></i>
              Secure patient management
            </li>
            <li>
              <i className="fas fa-calendar-check"></i>
              Real-time appointment scheduling
            </li>
            <li>
              <i className="fas fa-file-medical"></i>
              Comprehensive medical records
            </li>
            <li>
              <i className="fas fa-user-lock"></i>
              Role-based access control
            </li>
          </ul>
        </div>
        
        <div className="copyright">
          &copy; {new Date().getFullYear()} Healthcare Pro. All rights reserved.
        </div>
      </div>
      
      <div className="login-right-panel">
        <div className="welcome-text">
          <h1>Welcome Back</h1>
          <p>Sign in to your healthcare portal</p>
        </div>
        
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <div className="input-with-icon">
              <i className="fas fa-envelope"></i>
              <input
                type="email"
                id="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="input-with-icon">
              <i className="fas fa-lock"></i>
              <input
                type="password"
                id="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>
          </div>
          
          <div className="form-options">
            <div className="remember-me">
              <input
                type="checkbox"
                id="remember"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                disabled={isLoading}
              />
              <label htmlFor="remember">Remember me</label>
            </div>
            <a href="#" className="forgot-password">Forgot password?</a>
          </div>
          
          <button 
            type="submit" 
            className="btn-signin" 
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <i className="fas fa-spinner fa-spin"></i> Signing in...
              </>
            ) : (
              'SIGN IN'
            )}
          </button>
        </form>
        
        <div className="demo-section">
          <p>Or try demo accounts</p>
          <div className="demo-buttons">
            <button 
              className={`demo-btn patient ${activeDemo === 'patient' ? 'active' : ''}`}
              onClick={() => loadDemoAccount('patient')}
              type="button"
              disabled={isLoading}
            >
              <i className="fas fa-user-injured"></i> PATIENT DEMO
            </button>
            <button 
              className={`demo-btn doctor ${activeDemo === 'doctor' ? 'active' : ''}`}
              onClick={() => loadDemoAccount('doctor')}
              type="button"
              disabled={isLoading}
            >
              <i className="fas fa-user-md"></i> DOCTOR DEMO
            </button>
            <button 
              className={`demo-btn admin ${activeDemo === 'admin' ? 'active' : ''}`}
              onClick={() => loadDemoAccount('admin')}
              type="button"
              disabled={isLoading}
            >
              <i className="fas fa-user-cog"></i> ADMIN DEMO
            </button>
          </div>
        </div>
        
        <div className="signup-link">
          Don't have an account? <a href="/register">Sign up now</a>
        </div>
      </div>
    </div>
  );
};

export default Login;