import React, { createContext, useState, useContext, useEffect } from 'react';

// Create the context
const AuthContext = createContext();

// Custom hook to use the auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Provider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user is logged in on initial load
  useEffect(() => {
    const storedUser = localStorage.getItem('healthcare_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error('Error parsing stored user:', error);
        localStorage.removeItem('healthcare_user');
      }
    }
    setLoading(false);
  }, []);

  // Mock login function
  const login = async (email, password, role) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Create mock user based on role
    const mockUser = {
      id: role === 'patient' ? 'P001' : role === 'doctor' ? 'D001' : 'A001',
      name: role === 'patient' ? 'John Doe' : 
            role === 'doctor' ? 'Dr. Sarah Smith' : 
            'Admin User',
      email: email,
      role: role,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${role}`,
      ...(role === 'doctor' && { specialization: 'Cardiologist' }),
      ...(role === 'patient' && { 
        age: 32,
        bloodGroup: 'O+',
        phone: '+1 (555) 123-4567'
      })
    };

    setUser(mockUser);
    localStorage.setItem('healthcare_user', JSON.stringify(mockUser));
    return mockUser;
  };

  // Logout function
  const logout = () => {
    setUser(null);
    localStorage.removeItem('healthcare_user');
  };

  // Update user function
  const updateUser = (updates) => {
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    localStorage.setItem('healthcare_user', JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        updateUser,
        loading,
        isAuthenticated: !!user
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};