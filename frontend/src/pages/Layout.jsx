import { Outlet } from 'react-router-dom'
import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import {
  AppBar,
  Box,
  CssBaseline,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  Avatar,
  Badge,
  Menu,
  MenuItem,
  Divider,
} from '@mui/material'
import {
  Menu as MenuIcon,
  Dashboard,
  CalendarToday,
  People,
  MedicalServices,
  Settings,
  Notifications,
  Logout,
  Person,
  LocalHospital,
  AdminPanelSettings,
} from '@mui/icons-material'
import { logout } from '../store/slices/authSlice'
import { useNavigate } from 'react-router-dom'
import './Layout.css' // Import the CSS file

const drawerWidth = 280

const Layout = () => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [anchorEl, setAnchorEl] = useState(null)
  const { user } = useSelector((state) => state.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen)
  }

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    dispatch(logout())
    navigate('/login')
  }

  const getMenuItems = () => {
    const baseItems = [
      { text: 'Dashboard', icon: <Dashboard />, path: `/${user?.role}/dashboard` },
    ]

    if (user?.role === 'patient') {
      return [
        ...baseItems,
        { text: 'Appointments', icon: <CalendarToday />, path: '/patient/appointments' },
        { text: 'Medical Records', icon: <MedicalServices />, path: '/patient/medical-records' },
        { text: 'Profile', icon: <Person />, path: '/patient/profile' },
      ]
    } else if (user?.role === 'doctor') {
      return [
        ...baseItems,
        { text: 'My Schedule', icon: <CalendarToday />, path: '/doctor/schedule' },
        { text: 'Patients', icon: <People />, path: '/doctor/patients' },
        { text: 'Appointments', icon: <MedicalServices />, path: '/doctor/appointments' },
      ]
    } else if (user?.role === 'admin') {
      return [
        ...baseItems,
        { text: 'Manage Doctors', icon: <LocalHospital />, path: '/admin/doctors' },
        { text: 'Manage Patients', icon: <People />, path: '/admin/patients' },
        { text: 'Analytics', icon: <AdminPanelSettings />, path: '/admin/analytics' },
        { text: 'Settings', icon: <Settings />, path: '/admin/settings' },
      ]
    }

    return baseItems
  }

  const drawer = (
    <div className="sidebar-content">
      {/* Header */}
      <div className="sidebar-header">
        <div className="user-info">
          <Avatar
            sx={{ width: 48, height: 48, bgcolor: 'primary.main' }}
            src={user?.avatar}
          >
            {user?.name?.charAt(0).toUpperCase()}
          </Avatar>
          <div className="user-details">
            <Typography variant="subtitle1" noWrap className="user-name">
              {user?.name}
            </Typography>
            <Typography variant="caption" className="user-role capitalize">
              {user?.role}
            </Typography>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="menu-items">
        <List className="menu-list">
          {getMenuItems().map((item) => (
            <ListItem
              key={item.text}
              button
              onClick={() => {
                navigate(item.path)
                setMobileOpen(false)
              }}
              className="menu-item"
            >
              <ListItemIcon className="menu-icon">
                {item.icon}
              </ListItemIcon>
              <ListItemText 
                primary={item.text}
                primaryTypographyProps={{ className: "menu-text" }}
              />
            </ListItem>
          ))}
        </List>
      </div>

      {/* Footer */}
      <div className="sidebar-footer">
        <ListItem
          button
          onClick={handleLogout}
          className="logout-item"
        >
          <ListItemIcon className="logout-icon">
            <Logout />
          </ListItemIcon>
          <ListItemText 
            primary="Logout"
            primaryTypographyProps={{ className: "logout-text" }}
          />
        </ListItem>
      </div>
    </div>
  )

  return (
    <Box className="layout-container">
      <CssBaseline />
      
      {/* AppBar */}
      <AppBar
        position="fixed"
        className="app-bar"
        sx={{
          width: { md: `calc(100% - ${drawerWidth}px)` },
          ml: { md: `${drawerWidth}px` },
          zIndex: (theme) => theme.zIndex.drawer + 1,
        }}
      >
        <Toolbar className="toolbar">
          <div className="toolbar-left">
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              className="mobile-menu-button"
            >
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" noWrap className="app-title">
              HealthCare Pro
            </Typography>
          </div>
          
          <div className="toolbar-right">
            <IconButton color="inherit" className="notification-button">
              <Badge badgeContent={3} color="error">
                <Notifications />
              </Badge>
            </IconButton>
            
            <IconButton
              onClick={handleMenuOpen}
              size="small"
              className="profile-button"
            >
              <Avatar sx={{ width: 36, height: 36, bgcolor: 'primary.main' }}>
                {user?.name?.charAt(0).toUpperCase()}
              </Avatar>
            </IconButton>
          </div>
        </Toolbar>
      </AppBar>

      {/* Sidebar Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        className="mobile-drawer"
        sx={{
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: drawerWidth,
          },
        }}
      >
        {drawer}
      </Drawer>

      {/* Desktop Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', md: 'block' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: drawerWidth,
            position: 'fixed',
            height: '100vh',
            overflowY: 'auto',
          },
        }}
        open
      >
        {drawer}
      </Drawer>

      {/* Main Content Area */}
      <Box
        component="main"
        className="main-content"
        sx={{
          width: { md: `calc(100% - ${drawerWidth}px)` },
          ml: { md: `${drawerWidth}px` },
          mt: '64px', // Height of AppBar
          minHeight: 'calc(100vh - 64px)',
        }}
      >
        <div className="content-wrapper">
          <Outlet />
        </div>
      </Box>

      {/* Profile Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        onClick={handleMenuClose}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        className="profile-menu"
      >
        <MenuItem onClick={() => navigate(`/${user?.role}/profile`)} className="menu-option">
          <ListItemIcon className="option-icon">
            <Person fontSize="small" />
          </ListItemIcon>
          My Profile
        </MenuItem>
        <MenuItem onClick={() => navigate('/settings')} className="menu-option">
          <ListItemIcon className="option-icon">
            <Settings fontSize="small" />
          </ListItemIcon>
          Settings
        </MenuItem>
        <Divider />
        <MenuItem onClick={handleLogout} className="logout-option">
          <ListItemIcon className="logout-option-icon">
            <Logout fontSize="small" />
          </ListItemIcon>
          Logout
        </MenuItem>
      </Menu>
    </Box>
  )
}

export default Layout