import React, { useState } from 'react';
// import Analytics from './components/Analytics';
import PWAPrompt from './components/PWAPrompt';
import OfflineIndicator from './components/OfflineIndicator';
import AdminManagement from './components/AdminManagement';
import AssignmentSupervision from './components/AssignmentSupervision';
import QuizSupervision from './components/QuizSupervision';
import AdminUserOverview from './components/AdminUserOverview';
import InstructorProfileManagement from './components/InstructorProfileManagement';
import StudentCourseDiscovery from './components/StudentCourseDiscovery';
import StudentCourseConsumption from './components/StudentCourseConsumption';
import DiscussionChat from './components/DiscussionChat';
import InstructorCoursesView from './components/InstructorCoursesView';
import InstructorStudentsView from './components/InstructorStudentsView';
import CreateAssignment from './components/CreateAssignment';
import CreateQuiz from './components/CreateQuiz';
import StudentCertificates from './components/StudentCertificates';
import Gamification from './components/Gamification';
import AdminCertificateManagement from './components/AdminCertificateManagement';
import { usePWA } from './hooks/usePWA';
import { User as UserType, UserRole, AuthMode } from './types';
import { mockUsers, mockCourses, getCoursesByInstructor } from './data/mockData';
import './App.css';

// Material-UI imports
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Radio from '@mui/material/Radio';

import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
// import AccountCircle from '@mui/icons-material/AccountCircle';
import MenuItem from '@mui/material/MenuItem';
import Menu from '@mui/material/Menu';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import Tooltip from '@mui/material/Tooltip';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';

import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import TextField from '@mui/material/TextField';
import Select from '@mui/material/Select';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import { SelectChangeEvent } from '@mui/material';

// Lucide React Icons (will be replaced with MUI icons where appropriate)
import { BookOpen, User, LogIn, UserPlus, Mail, Lock, Settings, Users, Award, Play, Bell, MessageSquare } from 'lucide-react';

import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Legend, ResponsiveContainer } from 'recharts';

// Define a basic Material-UI theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#667eea', // Vibrant Blue-Purple
    },
    secondary: {
      main: '#764ba2', // Deeper Purple
    },
    
    background: {
      default: '#f5f5f5', // Light gray background
      paper: '#ffffff', // White for cards and surfaces
    },
    text: {
      primary: '#333333', // Dark gray for main text
      secondary: '#666666', // Lighter gray for secondary text
    },
    grey: {
      300: '#cccccc', // For borders, dividers
    },
  },
  typography: {
    fontFamily: 'Inter, system-ui, Avenir, Helvetica, Arial, sans-serif',
    h1: {
      fontSize: '2.5rem',
      fontWeight: 700,
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 600,
    },
    h3: {
      fontSize: '1.75rem',
      fontWeight: 600,
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.6,
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.5,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none', // Prevent uppercase button text
          borderRadius: '8px', // Slightly rounded corners
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '12px', // More rounded cards
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)', // Subtle shadow
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: '8px',
          },
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        select: {
          borderRadius: '8px',
        },
      },
    },
  },
});

export default function App() {
  const [currentUser, setCurrentUser] = useState<UserType | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [authMode, setAuthMode] = useState<AuthMode>('signin');
  const [showPWAPrompt, setShowPWAPrompt] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { isInstallable, isInstalled, requestNotificationPermission, showNotification } = usePWA();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student' as UserRole
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const [anchorElUser, setAnchorElUser] = useState<null | HTMLElement>(null);
  const [, setEnrollmentChange] = useState(0);

  // Show PWA install prompt if installable and not installed
  React.useEffect(() => {
    if (isInstallable && !isInstalled) {
      setShowPWAPrompt(true);
    }
  }, [isInstallable, isInstalled]);

  // Request notification permission when user logs in
  React.useEffect(() => {
    if (currentUser) {
      requestNotificationPermission().then((granted) => {
        if (granted) {
          showNotification('Welcome to ELearn!', {
            body: `Hello ${currentUser.name}, you're now logged in as ${currentUser.role}.`,
            tag: 'welcome'
          });
        }
      });
    }
  }, [currentUser]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | SelectChangeEvent<UserRole>) => {
    const target = e.target as HTMLInputElement | HTMLTextAreaElement;
    setFormData({
      ...formData,
      [target.name]: target.value
    });
    setError('');
  };

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    setTimeout(() => {
      const user = mockUsers.find(u => u.email === formData.email && u.password === formData.password);
      
      if (user) {
        setCurrentUser(user);
        setFormData({ name: '', email: '', password: '', role: 'student' });
      } else {
        setError('Invalid email or password');
      }
      setIsLoading(false);
    }, 1000);
  };

    const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    setTimeout(() => {
      // Check if user already exists
      const existingUser = mockUsers.find(u => u.email === formData.email);
      if (existingUser) {
        setError('User with this email already exists');
        setIsLoading(false);
        return;
      }

      // Create new user
      const newUser: UserType = {
        id: (mockUsers.length + 1).toString(),
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role,
        joinDate: new Date().toISOString().split('T')[0],
        status: 'active'
      };

      mockUsers.push(newUser);
      setCurrentUser(newUser);
      setFormData({ name: '', email: '', password: '', role: 'student' });
      setIsLoading(false);
    }, 1500);
  };

  const handleRoleSelect = (user: UserType) => {
    setCurrentUser(user);
  };

  const handleEnrollmentToggle = () => {
    setEnrollmentChange(prev => prev + 1);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setAnchorElUser(null);
  };

  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const LoginScreen = () => {
    if (authMode === 'login') {
      return (
        <React.Fragment>
          <Box
            sx={{
              minHeight: '100vh',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            }}
          >
            <Box
              sx={{
                background: 'white',
                padding: '40px 30px',
                borderRadius: '20px',
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
                textAlign: 'center',
                width: '100%',
                maxWidth: '400px',
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '10px',
                  marginBottom: '30px',
                  color: 'primary.main',
                }}
              >
                <BookOpen size={48} />
                <Typography variant="h1" color="primary">ELearn App</Typography>
              </Box>
              <Typography variant="body1" color="text.secondary">Select your role to continue</Typography>
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '15px',
                  marginTop: '30px',
                  marginBottom: '30px',
                }}
              >
                {mockUsers.map((user) => (
                  <Button
                    key={user.id}
                    onClick={() => handleRoleSelect(user)}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '15px',
                      padding: '15px 20px',
                      border: '2px solid',
                      borderColor: 'grey.300',
                      borderRadius: '12px',
                      background: 'white',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      textAlign: 'left',
                      justifyContent: 'flex-start',
                      '&:hover': {
                        borderColor: 'primary.main',
                        transform: 'translateY(-2px)',
                        boxShadow: '0 5px 15px rgba(102, 126, 234, 0.2)',
                      },
                    }}
                    startIcon={<User size={20} color={theme.palette.primary.main} />}
                  >
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography variant="body1" sx={{ fontWeight: 600, fontSize: '16px', color: 'text.primary' }}>{user.name}</Typography>
                      <Typography variant="body2" sx={{ fontSize: '12px', color: 'text.secondary', fontWeight: 500 }}>{user.role ? user.role.toUpperCase() : ''}</Typography>
                    </Box>
                  </Button>
                ))}
              </Box>
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                  marginTop: '20px',
                  paddingTop: '20px',
                  borderTop: '1px solid',
                  borderColor: 'grey.300',
                }}
              >
                <Button
                  onClick={() => setAuthMode('signin')}
                  startIcon={<LogIn size={16} />}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    padding: '12px',
                    background: 'none',
                    border: '1px solid',
                    borderColor: 'grey.300',
                    borderRadius: '8px',
                    color: 'primary.main',
                    fontSize: '14px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      background: '#f8f9fa',
                      borderColor: 'primary.main',
                    },
                  }}
                >
                  Sign In with Email
                </Button>
                <Button
                  onClick={() => setAuthMode('signup')}
                  startIcon={<UserPlus size={16} />}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    padding: '12px',
                    background: 'none',
                    border: '1px solid',
                    borderColor: 'grey.300',
                    borderRadius: '8px',
                    color: 'primary.main',
                    fontSize: '14px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      background: '#f8f9fa',
                      borderColor: 'primary.main',
                    },
                  }}
                >
                  Create New Account
                </Button>
              </Box>
            </Box>
          </Box>
        </React.Fragment>
      );
    }

    if (authMode === 'signin') {
      return (
        <React.Fragment>
          <Box
            sx={{
              minHeight: '100vh',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            }}
          >
            <Box
              sx={{
                background: 'white',
                padding: '40px 30px',
                borderRadius: '20px',
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
                textAlign: 'center',
                width: '100%',
                maxWidth: '400px',
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '10px',
                  marginBottom: '30px',
                  color: 'primary.main',
                }}
              >
                <BookOpen size={48} />
                <Typography variant="h1" color="primary">Sign In</Typography>
              </Box>
              <form onSubmit={handleSignIn}>
                {error && <Typography color="error" sx={{ marginBottom: '15px' }}>{error}</Typography>}
                <TextField
                  fullWidth
                  margin="normal"
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  disabled={isLoading}
                  required
                  InputProps={{
                    startAdornment: (
                      <Mail size={20} color={theme.palette.primary.main} style={{ marginRight: '10px' }} />
                    ),
                  }}
                />
                <TextField
                  fullWidth
                  margin="normal"
                  label="Password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  disabled={isLoading}
                  required
                  InputProps={{
                    startAdornment: (
                      <Lock size={20} color={theme.palette.primary.main} style={{ marginRight: '10px' }} />
                    ),
                  }}
                />
                <Button type="submit" variant="contained" color="primary" fullWidth disabled={isLoading} sx={{ marginTop: '20px', padding: '12px' }}>
                  {isLoading ? 'Signing In...' : 'Sign In'}
                </Button>
              </form>
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                  marginTop: '20px',
                  paddingTop: '20px',
                  borderTop: '1px solid',
                  borderColor: 'grey.300',
                }}
              >
                <Button onClick={() => setAuthMode('login')} disabled={isLoading} sx={{ color: 'primary.main' }}>
                  Back to Role Selection
                </Button>
                <Button onClick={() => setAuthMode('signup')} disabled={isLoading} sx={{ color: 'primary.main' }}>
                  Don't have an account? Sign Up
                </Button>
              </Box>
              <Box
                sx={{
                  marginTop: '20px',
                  padding: '15px',
                  background: '#f8f9fa',
                  borderRadius: '8px',
                  fontSize: '12px',
                  color: 'text.secondary',
                  textAlign: 'left',
                }}
              >
                <Typography variant="body2" sx={{ fontWeight: 'bold', marginBottom: '5px' }}>Demo Credentials:</Typography>
                <Typography variant="body2">Admin: admin@elearn.com / admin123</Typography>
                <Typography variant="body2">Instructor: sarah@elearn.com / teacher123</Typography>
                <Typography variant="body2">Student: mike@elearn.com / student123</Typography>
              </Box>
            </Box>
          </Box>
        </React.Fragment>
      );
    }

    if (authMode === 'signup') {
      return (
        <React.Fragment>
          <Box
            sx={{
              minHeight: '100vh',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            }}
          >
            <Box
              sx={{
                background: 'white',
                padding: '40px 30px',
                borderRadius: '20px',
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
                textAlign: 'center',
                width: '100%',
                maxWidth: '400px',
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '10px',
                  marginBottom: '30px',
                  color: 'primary.main',
                }}
              >
                <BookOpen size={48} />
                <Typography variant="h1" color="primary">Sign Up</Typography>
              </Box>
              <form onSubmit={handleSignUp}>
                {error && <Typography color="error" sx={{ marginBottom: '15px' }}>{error}</Typography>}
                <TextField
                  fullWidth
                  margin="normal"
                  label="Full Name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleInputChange}
                  disabled={isLoading}
                  required
                  InputProps={{
                    startAdornment: (
                      <User size={20} color={theme.palette.primary.main} style={{ marginRight: '10px' }} />
                    ),
                  }}
                />
                <TextField
                  fullWidth
                  margin="normal"
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  disabled={isLoading}
                  required
                  InputProps={{
                    startAdornment: (
                      <Mail size={20} color={theme.palette.primary.main} style={{ marginRight: '10px' }} />
                    ),
                  }}
                />
                <TextField
                  fullWidth
                  margin="normal"
                  label="Password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  disabled={isLoading}
                  required
                  InputProps={{
                    startAdornment: (
                      <Lock size={20} color={theme.palette.primary.main} style={{ marginRight: '10px' }} />
                    ),
                  }}
                />
                <FormControl fullWidth margin="normal">
                  <InputLabel id="role-select-label">Role</InputLabel>
                  <Select
                    labelId="role-select-label"
                    id="role-select"
                    name="role"
                    value={formData.role}
                    onChange={handleInputChange}
                    disabled={isLoading}
                    required
                    startAdornment={
                      <Settings size={20} color={theme.palette.primary.main} style={{ marginRight: '10px' }} />
                    }
                  >
                    <MenuItem value="student">Student</MenuItem>
                    <MenuItem value="instructor">Instructor</MenuItem>
                    <MenuItem value="admin">Admin</MenuItem>
                  </Select>
                </FormControl>
                <Button type="submit" variant="contained" color="primary" fullWidth disabled={isLoading} sx={{ marginTop: '20px', padding: '12px' }}>
                  {isLoading ? 'Creating Account...' : 'Create Account'}
                </Button>
              </form>
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                  marginTop: '20px',
                  paddingTop: '20px',
                  borderTop: '1px solid',
                  borderColor: 'grey.300',
                }}
              >
                <Button onClick={() => setAuthMode('login')} disabled={isLoading} sx={{ color: 'primary.main' }}>
                  Back to Role Selection
                </Button>
                <Button onClick={() => setAuthMode('signin')} disabled={isLoading} sx={{ color: 'primary.main' }}>
                  Already have an account? Sign In
                </Button>
              </Box>
            </Box>
          </Box>
        </React.Fragment>
      );
    }

    return <React.Fragment></React.Fragment>;
  };

  

  const AdminDashboard = () => {
    const totalStudents = mockUsers.filter(u => u.role === 'student').length;
    const totalInstructors = mockUsers.filter(u => u.role === 'instructor').length;
    const totalCourses = mockCourses.length;

    const courseStatusData = [
      { name: 'Active', value: mockCourses.filter(c => c.status === 'active').length },
      { name: 'Draft', value: mockCourses.filter(c => c.status === 'draft').length },
      { name: 'Archived', value: mockCourses.filter(c => c.status === 'archived').length },
    ];

    const userRoleData = [
      { name: 'Students', value: totalStudents },
      { name: 'Instructors', value: totalInstructors },
      { name: 'Admins', value: mockUsers.filter(u => u.role === 'admin').length },
    ];

    const PIE_COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
            gap: '15px',
          }}
        >
          <Box
            sx={{
              background: 'white',
              padding: '20px',
              borderRadius: '12px',
              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
              display: 'flex',
              alignItems: 'center',
              gap: '15px',
              borderLeft: '4px solid',
              borderColor: 'primary.main',
            }}
          >
            <Users size={24} color={theme.palette.primary.main} />
            <Box>
              <Typography variant="h4" sx={{ fontSize: '24px', fontWeight: 700, color: 'text.primary' }}>{totalStudents}</Typography>
              <Typography variant="body2" sx={{ fontSize: '14px', color: 'text.secondary' }}>Total Students</Typography>
            </Box>
          </Box>
          <Box
            sx={{
              background: 'white',
              padding: '20px',
              borderRadius: '12px',
              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
              display: 'flex',
              alignItems: 'center',
              gap: '15px',
              borderLeft: '4px solid',
              borderColor: 'primary.main',
            }}
          >
            <BookOpen size={24} color={theme.palette.primary.main} />
            <Box>
              <Typography variant="h4" sx={{ fontSize: '24px', fontWeight: 700, color: 'text.primary' }}>{totalCourses}</Typography>
              <Typography variant="body2" sx={{ fontSize: '14px', color: 'text.secondary' }}>Total Courses</Typography>
            </Box>
          </Box>
          <Box
            sx={{
              background: 'white',
              padding: '20px',
              borderRadius: '12px',
              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
              display: 'flex',
              alignItems: 'center',
              gap: '15px',
              borderLeft: '4px solid',
              borderColor: 'primary.main',
            }}
          >
            <User size={24} color={theme.palette.primary.main} />
            <Box>
              <Typography variant="h4" sx={{ fontSize: '24px', fontWeight: 700, color: 'text.primary' }}>{totalInstructors}</Typography>
              <Typography variant="body2" sx={{ fontSize: '14px', color: 'text.secondary' }}>Instructors</Typography>
            </Box>
          </Box>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            gap: '20px',
          }}
        >
          <Box sx={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)' }}>
            <Typography variant="h3" sx={{ marginBottom: '20px', color: 'text.primary' }}>Course Status</Typography>
            <ResponsiveContainer width="100%" height={300}>
              <Tooltip title="Course Status Chart">
                  <PieChart>
                    <Pie
                      data={courseStatusData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {courseStatusData.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    
                    <Legend />
                  </PieChart>
                </Tooltip>
            </ResponsiveContainer>
          </Box>

          <Box sx={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)' }}>
            <Typography variant="h3" sx={{ marginBottom: '20px', color: 'text.primary' }}>User Roles</Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={userRoleData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                
                <Legend />
                <Bar dataKey="value" fill={theme.palette.secondary.main} />
              </BarChart>
            </ResponsiveContainer>
          </Box>
        </Box>

        <Box
          sx={{
            background: 'white',
            padding: '20px',
            borderRadius: '12px',
            boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
          }}
        >
          <Typography variant="h3" sx={{ marginBottom: '20px', color: 'text.primary' }}>Recent Activity</Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px',
                background: '#f8f9fa',
                borderRadius: '8px',
                fontSize: '14px',
              }}
            >
              <Bell size={16} color={theme.palette.primary.main} />
              <Typography variant="body2">New student enrolled in React Fundamentals</Typography>
            </Box>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px',
                background: '#f8f9fa',
                borderRadius: '8px',
                fontSize: '14px',
              }}
            >
              <Bell size={16} color={theme.palette.primary.main} />
              <Typography variant="body2">Course "JavaScript Basics" completed by 5 students</Typography>
            </Box>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px',
                background: '#f8f9fa',
                borderRadius: '8px',
                fontSize: '14px',
              }}
            >
              <Bell size={16} color={theme.palette.primary.main} />
              <Typography variant="body2">New instructor Sarah Teacher joined</Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    );
  };

  const InstructorDashboard = ({ instructorId }: { instructorId: string }) => {
    const instructorCourses = getCoursesByInstructor(instructorId);

    const calculateAverageProgress = () => {
      if (instructorCourses.length === 0) return 0;
      const totalProgress = instructorCourses.reduce((sum, course) => {
        const courseStudents = course.studentProgress || [];
        if (courseStudents.length === 0) return sum;
        const courseTotalProgress = courseStudents.reduce((s, sp) => s + (sp.completedModules.length / sp.totalModules), 0);
        return sum + (courseTotalProgress / courseStudents.length);
      }, 0);
      return (totalProgress / instructorCourses.length) * 100;
    };

    const calculateAverageAssignmentScore = () => {
      let totalScore = 0;
      let totalAssignments = 0;
      instructorCourses.forEach(course => {
        course.studentProgress?.forEach(sp => {
          sp.assignmentScores.forEach(as => {
            if (as.score !== null) {
              totalScore += as.score;
              totalAssignments++;
            }
          });
        });
      });
      return totalAssignments > 0 ? (totalScore / totalAssignments).toFixed(2) : 'N/A';
    };

    const calculateAverageQuizScore = () => {
      let totalScore = 0;
      let totalQuizzes = 0;
      instructorCourses.forEach(course => {
        course.studentProgress?.forEach(sp => {
          sp.quizScores.forEach(qs => {
            if (qs.score !== null) {
              totalScore += qs.score;
              totalQuizzes++;
            }
          });
        });
      });
      return totalQuizzes > 0 ? (totalScore / totalQuizzes).toFixed(2) : 'N/A';
    };

    const courseEnrollmentData = instructorCourses.map(course => ({
      name: course.title,
      students: course.students,
    }));

    const studentProgressData = [
      { name: 'Completed', value: instructorCourses.filter(c => c.progress === 100).length },
      { name: 'In Progress', value: instructorCourses.filter(c => c.progress > 0 && c.progress < 100).length },
      { name: 'Not Started', value: instructorCourses.filter(c => c.progress === 0).length },
    ];

    const PIE_COLORS = ['#0088FE', '#00C49F', '#FFBB28'];

    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
            gap: '15px',
          }}
        >
          <Box
            sx={{
              background: 'white',
              padding: '20px',
              borderRadius: '12px',
              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
              display: 'flex',
              alignItems: 'center',
              gap: '15px',
              borderLeft: '4px solid',
              borderColor: 'primary.main',
            }}
          >
            <BookOpen size={24} color={theme.palette.primary.main} />
            <Box>
              <Typography variant="h4" sx={{ fontSize: '24px', fontWeight: 700, color: 'text.primary' }}>{instructorCourses.length}</Typography>
              <Typography variant="body2" sx={{ fontSize: '14px', color: 'text.secondary' }}>My Courses</Typography>
            </Box>
          </Box>
          <Box
            sx={{
              background: 'white',
              padding: '20px',
              borderRadius: '12px',
              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
              display: 'flex',
              alignItems: 'center',
              gap: '15px',
              borderLeft: '4px solid',
              borderColor: 'primary.main',
            }}
          >
            <Users size={24} color={theme.palette.primary.main} />
            <Box>
              <Typography variant="h4" sx={{ fontSize: '24px', fontWeight: 700, color: 'text.primary' }}>{instructorCourses.flatMap(course => course.studentProgress || []).length}</Typography>
              <Typography variant="body2" sx={{ fontSize: '14px', color: 'text.secondary' }}>Total Students</Typography>
            </Box>
          </Box>
          <Box
            sx={{
              background: 'white',
              padding: '20px',
              borderRadius: '12px',
              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
              display: 'flex',
              alignItems: 'center',
              gap: '15px',
              borderLeft: '4px solid',
              borderColor: 'primary.main',
            }}
          >
            <Award size={24} color={theme.palette.primary.main} />
            <Box>
              <Typography variant="h4" sx={{ fontSize: '24px', fontWeight: 700, color: 'text.primary' }}>{calculateAverageProgress().toFixed(2)}%</Typography>
              <Typography variant="body2" sx={{ fontSize: '14px', color: 'text.secondary' }}>Avg. Student Progress</Typography>
            </Box>
          </Box>
          <Box
            sx={{
              background: 'white',
              padding: '20px',
              borderRadius: '12px',
              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
              display: 'flex',
              alignItems: 'center',
              gap: '15px',
              borderLeft: '4px solid',
              borderColor: 'primary.main',
            }}
          >
            <Play size={24} color={theme.palette.primary.main} />
            <Box>
              <Typography variant="h4" sx={{ fontSize: '24px', fontWeight: 700, color: 'text.primary' }}>{calculateAverageAssignmentScore()}</Typography>
              <Typography variant="body2" sx={{ fontSize: '14px', color: 'text.secondary' }}>Avg. Assignment Score</Typography>
            </Box>
          </Box>
          <Box
            sx={{
              background: 'white',
              padding: '20px',
              borderRadius: '12px',
              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
              display: 'flex',
              alignItems: 'center',
              gap: '15px',
              borderLeft: '4px solid',
              borderColor: 'primary.main',
            }}
          >
            <Bell size={24} color={theme.palette.primary.main} />
            <Box>
              <Typography variant="h4" sx={{ fontSize: '24px', fontWeight: 700, color: 'text.primary' }}>{calculateAverageQuizScore()}</Typography>
              <Typography variant="body2" sx={{ fontSize: '14px', color: 'text.secondary' }}>Avg. Quiz Score</Typography>
            </Box>
          </Box>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            gap: '20px',
          }}
        >
          <Box sx={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)' }}>
            <Typography variant="h3" sx={{ marginBottom: '20px', color: 'text.primary' }}>Course Enrollment</Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={courseEnrollmentData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                
                <Legend />
                <Bar dataKey="students" fill={theme.palette.primary.main} />
              </BarChart>
            </ResponsiveContainer>
          </Box>

          <Box sx={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)' }}>
            <Typography variant="h3" sx={{ marginBottom: '20px', color: 'text.primary' }}>Student Progress Distribution</Typography>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={studentProgressData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {studentProgressData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </Box>
        </Box>

        <Box
          sx={{
            background: 'white',
            padding: '20px',
            borderRadius: '12px',
            boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
          }}
        >
          <Typography variant="h3" sx={{ marginBottom: '20px', color: 'text.primary' }}>My Courses</Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {instructorCourses.length > 0 ? (
              instructorCourses.map((course) => (
                <Box key={course.id}
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '15px',
                    background: '#f8f9fa',
                    borderRadius: '10px',
                    border: '1px solid',
                    borderColor: 'grey.300',
                  }}
                >
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="h4" sx={{ fontSize: '16px', marginBottom: '5px', color: 'text.primary' }}>{course.title}</Typography>
                    <Typography variant="body2" sx={{ fontSize: '14px', color: 'text.secondary' }}>{course.students} students enrolled</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: '80px' }}>
                    <Box sx={{ width: '60px', height: '6px', background: 'grey.300', borderRadius: '3px', overflow: 'hidden' }}>
                      <Box
                        sx={{
                          height: '100%',
                          background: 'linear-gradient(90deg, #667eea, #764ba2)',
                          borderRadius: '3px',
                          transition: 'width 0.3s ease',
                          width: `${course.progress}%`,
                        }}
                      ></Box>
                    </Box>
                    <Typography variant="body2" sx={{ fontSize: '12px', fontWeight: 600, color: 'primary.main' }}>{course.progress}%</Typography>
                  </Box>
                </Box>
              ))
            ) : (
              <Typography>You are not currently teaching any courses.</Typography>
            )}
          </Box>
        </Box>
      </Box>
    );
  };

  const StudentDashboard = () => {
    const enrolledCourses = currentUser?.enrolledCourses?.map(ec => mockCourses.find(mc => mc.id === ec.courseId)).filter(Boolean) || [];
    const [selectedCourse, setSelectedCourse] = useState<any | null>(null);
    // const [notes, setNotes] = useState<{[courseId: string]: string}>({});
    const [submittingAssignment, setSubmittingAssignment] = useState<any | null>(null);
    const [takingQuiz, setTakingQuiz] = useState<any | null>(null);

    const handleViewCourse = (course: any) => {
      setSelectedCourse(course);
    };

    // const handleNoteChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    //   if (selectedCourse) {
    //     setNotes({
    //       ...notes,
    //       [selectedCourse.id]: e.target.value
    //     });
    //   }
    // };

    const handleAssignmentSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, you would handle file uploads and save the submission
        alert(`Assignment "${submittingAssignment.title}" submitted!`);
        setSubmittingAssignment(null);
    }

    const handleQuizSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, you would grade the quiz and save the score
        alert(`Quiz "${takingQuiz.title}" submitted!`);
        setTakingQuiz(null);
    }

    if (submittingAssignment) {
        return (
            <Box sx={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0, 0, 0, 0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px' }}>
                <Box sx={{ background: 'white', borderRadius: '16px', maxWidth: '500px', width: '100%', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)', padding: '25px' }}>
                    <Typography variant="h2" sx={{ marginBottom: '20px' }}>Submit Assignment: {submittingAssignment.title}</Typography>
                    <form onSubmit={handleAssignmentSubmit}>
                        <TextField
                            fullWidth
                            multiline
                            rows={4}
                            placeholder="Enter your submission here..."
                            sx={{ marginBottom: '15px' }}
                        />
                        <Button variant="outlined" component="label" sx={{ marginBottom: '20px' }}>
                            Upload File
                            <input type="file" hidden />
                        </Button>
                        <Box sx={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                            <Button variant="outlined" onClick={() => setSubmittingAssignment(null)}>Cancel</Button>
                            <Button variant="contained" onClick={handleAssignmentSubmit}>Submit</Button>
                        </Box>
                    </form>
                </Box>
            </Box>
        )
    }

    if (takingQuiz) {
        return (
            <Box sx={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0, 0, 0, 0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px' }}>
                <Box sx={{ background: 'white', borderRadius: '16px', maxWidth: '600px', width: '100%', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)', padding: '25px' }}>
                    <Typography variant="h2" sx={{ marginBottom: '20px' }}>{takingQuiz.title}</Typography>
                    <form onSubmit={handleQuizSubmit}>
                        {takingQuiz.questions.map((q: any) => (
                            <Box key={q.id} sx={{ marginBottom: '20px', padding: '15px', border: '1px solid #e0e0e0', borderRadius: '8px' }}>
                                <Typography variant="body1" sx={{ fontWeight: 'bold', marginBottom: '10px' }}>{q.text}</Typography>
                                {q.type === 'multiple-choice' && q.options.map((opt: string) => (
                                    <FormControlLabel key={opt} control={<Radio />} label={opt} name={q.id} />
                                ))}
                                {q.type === 'true-false' &&
                                    <Box>
                                        <FormControlLabel control={<Radio />} label="True" name={q.id} value="True" />
                                        <FormControlLabel control={<Radio />} label="False" name={q.id} value="False" />
                                    </Box>
                                }
                                {q.type === 'short-answer' && <TextField fullWidth variant="outlined" size="small" name={q.id} sx={{ marginTop: '10px' }} />}
                            </Box>
                        ))}
                        <Box sx={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '20px' }}>
                            <Button variant="outlined" onClick={() => setTakingQuiz(null)}>Cancel</Button>
                            <Button variant="contained" onClick={handleQuizSubmit}>Submit</Button>
                        </Box>
                    </form>
                </Box>
            </Box>
        )
    }

    if (selectedCourse) {
      return <StudentCourseConsumption course={selectedCourse} currentUser={currentUser!} onBack={() => setSelectedCourse(null)} />;
    }

    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
        <Gamification />
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
            gap: '15px',
          }}
        >
          <Box
            sx={{
              background: 'white',
              padding: '20px',
              borderRadius: '12px',
              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
              display: 'flex',
              alignItems: 'center',
              gap: '15px',
              borderLeft: '4px solid',
              borderColor: 'primary.main',
            }}
          >
            <BookOpen size={24} color={theme.palette.primary.main} />
            <Box>
              <Typography variant="h4" sx={{ fontSize: '24px', fontWeight: 700, color: 'text.primary' }}>{enrolledCourses.length}</Typography>
              <Typography variant="body2" sx={{ fontSize: '14px', color: 'text.secondary' }}>Enrolled Courses</Typography>
            </Box>
          </Box>
          <Box
            sx={{
              background: 'white',
              padding: '20px',
              borderRadius: '12px',
              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
              display: 'flex',
              alignItems: 'center',
              gap: '15px',
              borderLeft: '4px solid',
              borderColor: 'primary.main',
            }}
          >
            <Award size={24} color={theme.palette.primary.main} />
            <Box>
              <Typography variant="h4" sx={{ fontSize: '24px', fontWeight: 700, color: 'text.primary' }}>3</Typography>
              <Typography variant="body2" sx={{ fontSize: '14px', color: 'text.secondary' }}>Certificates</Typography>
            </Box>
          </Box>
          <Box
            sx={{
              background: 'white',
              padding: '20px',
              borderRadius: '12px',
              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
              display: 'flex',
              alignItems: 'center',
              gap: '15px',
              borderLeft: '4px solid',
              borderColor: 'primary.main',
            }}
          >
            <Play size={24} color={theme.palette.primary.main} />
            <Box>
              <Typography variant="h4" sx={{ fontSize: '24px', fontWeight: 700, color: 'text.primary' }}>24h</Typography>
              <Typography variant="body2" sx={{ fontSize: '14px', color: 'text.secondary' }}>Study Time</Typography>
            </Box>
          </Box>
        </Box>

        <Box
          sx={{
            background: 'white',
            padding: '20px',
            borderRadius: '12px',
            boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
          }}
        >
          <Typography variant="h3" sx={{ marginBottom: '20px', color: 'text.primary' }}>My Courses</Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {enrolledCourses.length > 0 ? (
              enrolledCourses.map((course: any) => (
                <Box key={course.id}
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '15px',
                    background: '#f8f9fa',
                    borderRadius: '10px',
                    border: '1px solid',
                    borderColor: 'grey.300',
                    cursor: 'pointer',
                    '&:hover': {
                      boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                      transform: 'translateY(-2px)',
                    },
                  }}
                  onClick={() => handleViewCourse(course)}
                >
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="h4" sx={{ fontSize: '16px', marginBottom: '5px', color: 'text.primary' }}>{course.title}</Typography>
                    <Typography variant="body2" sx={{ fontSize: '14px', color: 'text.secondary' }}>by {course.instructor}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: '80px' }}>
                    <Box sx={{ width: '60px', height: '6px', background: 'grey.300', borderRadius: '3px', overflow: 'hidden' }}>
                      <Box
                        sx={{
                          height: '100%',
                          background: 'linear-gradient(90deg, #667eea, #764ba2)',
                          borderRadius: '3px',
                          transition: 'width 0.3s ease',
                          width: `${course.progress}%`,
                        }}
                      ></Box>
                    </Box>
                    <Typography variant="body2" sx={{ fontSize: '12px', fontWeight: 600, color: 'primary.main' }}>{course.progress}%</Typography>
                  </Box>
                </Box>
              ))
            ) : (
              <Typography>You are not currently enrolled in any courses. Browse courses to get started!</Typography>
            )}
          </Box>
        </Box>
      </Box>
    );
  };

  const getNavTabs = (role: UserRole) => {
    const commonTabs = [
      { id: 'dashboard', label: 'Dashboard', icon: BarChart },
      { id: 'profile', label: 'Profile', icon: User }
    ];

    switch (role) {
      case 'admin':
        return [
          ...commonTabs,
          { id: 'users', label: 'Users', icon: Users },
          { id: 'courses', label: 'Courses', icon: BookOpen },
          { id: 'assignments', label: 'Assignments', icon: Play },
          { id: 'quizzes', label: 'Quizzes', icon: Award },
          { id: 'certificates', label: 'Certificates', icon: Award },
          { id: 'settings', label: 'Settings', icon: Settings }
        ];
      case 'instructor':
        return [
          ...commonTabs,
          { id: 'courses', label: 'My Courses', icon: BookOpen },
          { id: 'students', label: 'My Students', icon: Users },
          { id: 'create-assignment', label: 'Create Assignment', icon: Play },
          { id: 'create-quiz', label: 'Create Quiz', icon: Award },
          { id: 'discussion', label: 'Discussion', icon: MessageSquare }
        ];
      case 'student':
        return [
          ...commonTabs,
          { id: 'courses', label: 'My Courses', icon: BookOpen },
          { id: 'certificates', label: 'Certificates', icon: Award },
          { id: 'discussion', label: 'Discussion', icon: MessageSquare }
        ];
      default:
        return commonTabs;
    }
  };

  const AppContent = () => {
    if (!currentUser) {
      return <LoginScreen />;
    }

    return (
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        {currentUser.role === 'admin' && activeTab === 'dashboard' && <AdminDashboard />}
        {currentUser.role === 'admin' && activeTab === 'users' && <AdminManagement activeSection="users" />}
        {currentUser.role === 'admin' && activeTab === 'courses' && <AdminManagement activeSection="courses" />}
        {currentUser.role === 'admin' && activeTab === 'assignments' && <AssignmentSupervision />}
        {currentUser.role === 'admin' && activeTab === 'quizzes' && <QuizSupervision />}
        {currentUser.role === 'admin' && activeTab === 'certificates' && <AdminCertificateManagement />}
        {currentUser.role === 'admin' && activeTab === 'settings' && <AdminUserOverview />}

        {currentUser.role === 'instructor' && activeTab === 'dashboard' && <InstructorDashboard instructorId={currentUser.id} />}
        {currentUser.role === 'instructor' && activeTab === 'courses' && <InstructorCoursesView instructorId={currentUser.id} />}
        {currentUser.role === 'instructor' && activeTab === 'students' && <InstructorStudentsView instructorId={currentUser.id} currentUser={currentUser} />}
        {currentUser.role === 'instructor' && activeTab === 'create-assignment' && <CreateAssignment instructorId={currentUser.id} />}
        {currentUser.role === 'instructor' && activeTab === 'create-quiz' && <CreateQuiz instructorId={currentUser.id} />}
        {currentUser.role === 'instructor' && activeTab === 'discussion' && <DiscussionChat currentUser={currentUser} />}
        {currentUser.role === 'student' && activeTab === 'discussion' && <DiscussionChat currentUser={currentUser} />}
        {currentUser.role === 'instructor' && activeTab === 'profile' && <InstructorProfileManagement currentUser={currentUser} onUpdateUser={() => {}} />}

        {currentUser.role === 'student' && activeTab === 'dashboard' && <StudentDashboard />}
        {currentUser.role === 'student' && activeTab === 'courses' && <StudentCourseDiscovery currentUser={currentUser} onEnrollToggle={handleEnrollmentToggle} />}
        {currentUser.role === 'student' && activeTab === 'certificates' && <StudentCertificates currentUser={currentUser} />}
        {currentUser.role === 'student' && activeTab === 'discussion' && <DiscussionChat currentUser={currentUser} />}
        {currentUser.role === 'student' && activeTab === 'profile' && (
          <Box
            sx={{
              background: 'white',
              padding: '30px',
              borderRadius: '12px',
              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '15px',
            }}
          >
            <User size={48} color={theme.palette.primary.main} />
            <Typography variant="h3" sx={{ fontSize: '20px', color: 'text.primary' }}>{currentUser.name}</Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary' }}>{currentUser.email}</Typography>
            <Typography variant="body2" sx={{
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              color: 'white',
              padding: '8px 16px',
              borderRadius: '20px',
              fontSize: '12px',
              fontWeight: 600,
              textTransform: 'uppercase',
            }}>{currentUser.role}</Typography>
          </Box>
        )}

        {/* Fallback for unknown roles or tabs */}
        {![ 'admin', 'instructor', 'student'].includes(currentUser.role) && <LoginScreen />}
        {currentUser.role === 'admin' && !['dashboard', 'users', 'courses', 'assignments', 'quizzes', 'certificates', 'settings'].includes(activeTab) && (
          <Box sx={{ textAlign: 'center', padding: '60px 20px', color: 'text.secondary' }}>
            <Typography variant="h2" sx={{ marginBottom: '10px', color: 'text.primary' }}>{getNavTabs(currentUser.role).find(tab => tab.id === activeTab)?.label}</Typography>
            <Typography>This section is coming soon!</Typography>
          </Box>
        )}
        {currentUser.role === 'instructor' && !['dashboard', 'courses', 'students', 'create-assignment', 'create-quiz', 'discussion', 'profile'].includes(activeTab) && (
          <Box sx={{ textAlign: 'center', padding: '60px 20px', color: 'text.secondary' }}>
            <Typography variant="h2" sx={{ marginBottom: '10px', color: 'text.primary' }}>{getNavTabs(currentUser.role).find(tab => tab.id === activeTab)?.label}</Typography>
            <Typography>This section is coming soon!</Typography>
          </Box>
        )}
        {currentUser.role === 'student' && !['dashboard', 'courses', 'certificates', 'discussion', 'profile'].includes(activeTab) && (
          <Box sx={{ textAlign: 'center', padding: '60px 20px', color: 'text.secondary' }}>
            <Typography variant="h2" sx={{ marginBottom: '10px', color: 'text.primary' }}>{getNavTabs(currentUser.role).find(tab => tab.id === activeTab)?.label}</Typography>
            <Typography>This section is coming soon!</Typography>
          </Box>
        )}
      </Box>
    );
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box className="app" sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <OfflineIndicator />
        {showPWAPrompt && <PWAPrompt onClose={() => setShowPWAPrompt(false)} />}
        {currentUser && (
          <AppBar position="static" color="primary">
            <Toolbar>
              <IconButton
                size="large"
                edge="start"
                color="inherit"
                aria-label="menu"
                sx={{ mr: 2 }}
                onClick={() => setDrawerOpen(true)} // Correctly opens the drawer
              >
                <MenuIcon />
              </IconButton>
              <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                ELearn
              </Typography>
              <Box sx={{ flexGrow: 0 }}>
                <Tooltip title="Open settings">
                  <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                    <Avatar alt={currentUser.name} src="/static/images/avatar/2.jpg" />
                  </IconButton>
                </Tooltip>
                <Menu
                  sx={{ mt: '45px' }}
                  id="menu-appbar"
                  anchorOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                  }}
                  keepMounted
                  transformOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                  }}
                  open={Boolean(anchorElUser)} // Control menu open state
                  onClose={handleCloseUserMenu} // Close menu handler
                >
                  <MenuItem onClick={handleLogout}>
                    <Typography textAlign="center">Logout</Typography>
                  </MenuItem>
                </Menu>
              </Box>
            </Toolbar>
          </AppBar>
        )}
        <Drawer
          anchor="left"
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
        >
          <Box
            sx={{ width: 250 }}
            role="presentation"
            onClick={() => setDrawerOpen(false)}
            onKeyDown={() => setDrawerOpen(false)}
          >
            <List>
              {currentUser && getNavTabs(currentUser.role).map((tab) => (
                <ListItemButton key={tab.id} onClick={() => {
                  setActiveTab(tab.id);
                  setDrawerOpen(false);
                }} selected={activeTab === tab.id}>
                  <ListItemIcon>
                    <tab.icon />
                  </ListItemIcon>
                  <ListItemText primary={tab.label} />
                </ListItemButton>
              ))}
            </List>
          </Box>
        </Drawer>
        <Container sx={{ flexGrow: 1, py: 3 }}>
          <AppContent />
        </Container>
      </Box>
    </ThemeProvider>
  );
}
