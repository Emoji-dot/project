import React, { useState } from 'react';
import { Plus, Trash2, Edit, Search, X, Save, Eye, KeyRound } from 'lucide-react';
import { User as UserType, Course, UserRole, Module } from '../types';
import { mockUsers, mockCourses, addUser, removeUser, updateUser, addCourse, removeCourse, updateCourse, getInstructors, addInstructor, resetPassword, assignInstructorToCourse } from '../data/mockData';
import UserDetailView from './UserDetailView';
import Dashboard from './Dashboard';
import { Box, Typography, Button, TextField, Select, InputLabel, FormControl, MenuItem, useTheme, IconButton, SelectChangeEvent } from '@mui/material';


// import { DataGrid } from '@mui/x-data-grid';



interface AdminManagementProps {
  activeSection: string;
}

export const CourseBuilder: React.FC<{ course?: Course; onSave: (course: Course) => void; onCancel: () => void; instructors: UserType[] }> = ({ course, onSave, onCancel, instructors }) => {
  const [title, setTitle] = useState(course?.title || '');
  const [description, setDescription] = useState(course?.description || '');
  const [modules, setModules] = useState<Module[]>(course?.modules || []);
  const [instructorId, setInstructorId] = useState(course?.instructorId || '');
  const [level, setLevel] = useState(course?.level || 'Beginner');
  const [category, setCategory] = useState(course?.category || '');
  const [duration, setDuration] = useState(course?.duration || '');

  const theme = useTheme();

  const handleAddModule = () => {
    setModules([...modules, { id: `M${Date.now()}`, title: '', description: '', content: '' }]);
  };

  const handleModuleChange = (index: number, field: keyof Module, value: string) => {
    const newModules = [...modules];
    newModules[index] = { ...newModules[index], [field]: value };
    setModules(newModules);
  };

  const handleRemoveModule = (index: number) => {
    const newModules = [...modules];
    newModules.splice(index, 1);
    setModules(newModules);
  };

  const handleSave = () => {
    const selectedInstructor = instructors.find(inst => inst.id === instructorId);
    const newCourse: Course = {
      id: course?.id || `C${Date.now()}`,
      title,
      description,
      instructor: selectedInstructor?.name || '',
      instructorId,
      students: course?.students || 0,
      progress: course?.progress || 0,
      duration,
      level,
      category,
      createdDate: course?.createdDate || new Date().toISOString().split('T')[0],
      status: course?.status || 'active',
      modules,
    };
    onSave(newCourse);
  };

  return (
    <Box sx={{ padding: '20px', background: 'white', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <Typography variant="h2" sx={{ fontSize: '24px', color: 'text.primary' }}>{course ? 'Edit Course' : 'Create Course'}</Typography>
      <TextField
        fullWidth
        label="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <TextField
        fullWidth
        label="Description"
        multiline
        rows={4}
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <FormControl fullWidth>
        <InputLabel>Instructor</InputLabel>
        <Select
          value={instructorId}
          onChange={(e: SelectChangeEvent<string>) => setInstructorId(e.target.value)}
          label="Instructor"
        >
          <MenuItem value="">Select Instructor</MenuItem>
          {instructors.map(inst => (
            <MenuItem key={inst.id} value={inst.id}>{inst.name}</MenuItem>
          ))}
        </Select>
      </FormControl>
      <FormControl fullWidth>
        <InputLabel>Level</InputLabel>
        <Select
          value={level}
          onChange={(e: SelectChangeEvent<'Beginner' | 'Intermediate' | 'Advanced'>) => setLevel(e.target.value as 'Beginner' | 'Intermediate' | 'Advanced')}
          label="Level"
        >
          <MenuItem value="Beginner">Beginner</MenuItem>
          <MenuItem value="Intermediate">Intermediate</MenuItem>
          <MenuItem value="Advanced">Advanced</MenuItem>
        </Select>
      </FormControl>
      <TextField
        fullWidth
        label="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />
      <TextField
        fullWidth
        label="Duration"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
      />
      <Typography variant="h3" sx={{ fontSize: '20px', color: 'text.primary', marginTop: '20px' }}>Modules</Typography>
      {modules.map((module, index) => (
        <Box key={module.id} sx={{ padding: '15px', border: '1px solid #e0e0e0', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <TextField
            fullWidth
            placeholder="Module Title"
            value={module.title}
            onChange={(e) => handleModuleChange(index, 'title', e.target.value)}
          />
          <TextField
            fullWidth
            multiline
            rows={3}
            placeholder="Module Description"
            value={module.description}
            onChange={(e) => handleModuleChange(index, 'description', e.target.value)}
          />
          <TextField
            fullWidth
            multiline
            rows={5}
            placeholder="Module Content"
            value={module.content}
            onChange={(e) => handleModuleChange(index, 'content', e.target.value)}
          />
          <FormControl fullWidth>
            <InputLabel>Content Type</InputLabel>
            <Select
              value={module.contentType || 'text'}
              onChange={(e: SelectChangeEvent<'text' | 'image' | 'video' | 'pdf' | 'document'>) => handleModuleChange(index, 'contentType', e.target.value as 'text' | 'image' | 'video' | 'pdf' | 'document')}
              label="Content Type"
            >
              <MenuItem value="text">Text</MenuItem>
              <MenuItem value="image">Image</MenuItem>
              <MenuItem value="video">Video</MenuItem>
              <MenuItem value="pdf">PDF</MenuItem>
              <MenuItem value="document">Document</MenuItem>
            </Select>
          </FormControl>
          {(module.contentType === 'image' || module.contentType === 'video' || module.contentType === 'pdf' || module.contentType === 'document') && (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <Typography variant="body2" sx={{ fontWeight: 'bold' }}>Upload File or Enter URL</Typography>
              <Button variant="outlined" component="label">
                Upload File
                <input
                  type="file"
                  hidden
                  onChange={async (e) => {
                    if (e.target.files && e.target.files[0]) {
                      const file = e.target.files[0];
                      const formData = new FormData();
                      formData.append('file', file);

                      try {
                        const response = await fetch('http://localhost:3001/upload', {
                          method: 'POST',
                          body: formData,
                        });
                        const data = await response.json();
                        if (response.ok) {
                          handleModuleChange(index, 'contentUrl', `http://localhost:3001${data.filePath}`);
                        } else {
                          console.error('Upload failed:', data.message);
                          alert(`File upload failed: ${data.message}`);
                        }
                      } catch (error) {
                        console.error('Error uploading file:', error);
                        alert('Error uploading file. Is the backend server running?');
                      }
                    }
                  }}
                />
              </Button>
              <TextField
                fullWidth
                placeholder="Or enter URL directly"
                value={module.contentUrl || ''}
                onChange={(e) => handleModuleChange(index, 'contentUrl', e.target.value)}
              />
            </Box>
          )}
          <Button variant="outlined" color="error" onClick={() => handleRemoveModule(index)}>
            Remove Module
          </Button>
        </Box>
      ))}
      <Button variant="contained" onClick={handleAddModule} sx={{ background: theme.palette.secondary.main, '&:hover': { background: theme.palette.secondary.dark } }}>
        Add Module
      </Button>
      <Box sx={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '20px' }}>
        <Button variant="outlined" onClick={onCancel} sx={{ color: 'text.secondary', borderColor: 'grey.300' }}>
          Cancel
        </Button>
        <Button variant="contained" onClick={handleSave} sx={{ background: theme.palette.primary.main, '&:hover': { background: theme.palette.primary.dark } }}>
          Save Course
        </Button>
      </Box>
    </Box>
  );
};

const AdminManagement: React.FC<AdminManagementProps> = ({ activeSection }) => {
  const theme = useTheme();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState<UserRole | 'all'>('all');
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  // const [showCourseBuilder, setShowCourseBuilder] = useState(false);
  const [showAssignInstructorModal, setShowAssignInstructorModal] = useState(false);
  const [editingItem, setEditingItem] = useState<UserType | Course | null>(null);
  const [selectedUser, setSelectedUser] = useState<UserType | null>(null);
  const [formData, setFormData] = useState<{
    name: string;
    email: string;
    password?: string;
    role: UserRole;
    instructorId?: string;
  }>({ name: '', email: '', password: '', role: 'student' });

  React.useEffect(() => {
    resetForm();
  }, [activeSection]);

  const resetForm = () => {
    setFormData({ name: '', email: '', password: '', role: 'student' });
    setEditingItem(null);
    setShowAddUserModal(false);
    setSelectedUser(null);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement> | SelectChangeEvent<string>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // User Management Functions
  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    const newUser: UserType = {
      id: (mockUsers.length + 1).toString(),
      name: formData.name,
      email: formData.email,
      password: formData.password || 'defaultpass123',
      role: formData.role,
      joinDate: new Date().toISOString().split('T')[0],
      status: 'active'
    };
    if (newUser.role === 'instructor') {
      addInstructor(newUser);
    } else {
      addUser(newUser);
    }
    resetForm();
  };

  const handleEditUser = (user: UserType) => {
    setEditingItem(user);
    setFormData(user);
  };

  const handleUpdateUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingItem) {
      updateUser(editingItem.id, formData);
      resetForm();
    }
  };

  const handleDeleteUser = (userId: string) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      removeUser(userId);
    }
  };

  const handleResetPassword = (userId: string) => {
    if (window.confirm('Are you sure you want to reset the password for this user?')) {
      const newPassword = resetPassword(userId);
      if (newPassword) {
        alert(`Password has been reset. The new password is: ${newPassword}`);
      }
    }
  };

  // Course Management Functions
  // const handleAddCourse = (e: React.FormEvent) => {
  //   e.preventDefault();
  //   const instructor = mockUsers.find(u => u.id === formData.instructorId);
  //   const newCourse: Course = {
  //     id: (mockCourses.length + 1).toString(),
  //     title: formData.title,
  //     description: formData.description,
  //     instructor: instructor?.name || '',
  //     instructorId: formData.instructorId,
  //     students: 0,
  //     progress: 0,
  //     duration: formData.duration,
  //     level: formData.level,
  //     category: formData.category,
  //     createdDate: new Date().toISOString().split('T')[0],
  //     status: 'active'
  //   };
  //   addCourse(newCourse);
  //   resetForm();
  // };

  // const handleEditCourse = (course: Course) => {
  //   setEditingItem(course);
  //   setFormData(course);
  // };

  // const handleUpdateCourse = (e: React.FormEvent) => {
  //   e.preventDefault();
  //   if (editingItem) {
  //     const instructor = mockUsers.find(u => u.id === formData.instructorId);
  //     const updatedData = {
  //       ...formData,
  //       instructor: instructor?.name || formData.instructor
  //     };
  //     updateCourse(editingItem.id, updatedData);
  //     resetForm();
  //   }
  // };

  const handleDeleteCourse = (courseId: string) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      removeCourse(courseId);
    }
  };

  // Filter functions
  const filteredUsers = mockUsers.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === 'all' || user.role === filterRole;
    return matchesSearch && matchesRole;
  });

  const filteredCourses = mockCourses.filter(course => {
    return course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
           course.instructor.toLowerCase().includes(searchTerm.toLowerCase()) ||
           course.category.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const instructors = getInstructors();

  /*
  const userBoxSx: SxProps<Theme> = {
    background: 'white',
    padding: '20px',
    borderRadius: '12px',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    border: '1px solid',
    borderColor: 'grey.300',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 5px 20px rgba(0, 0, 0, 0.1)',
    },
    flexDirection: { xs: 'column', sm: 'row' },
    alignItems: { xs: 'flex-start', sm: 'center' },
    gap: { xs: '15px', sm: '0' },
  };
  */

  if (activeSection === 'dashboard') {
    return <Dashboard />;
  }

  if (activeSection === 'users') {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <Typography variant="h2" sx={{ color: 'text.primary', fontSize: '24px' }}>User Management</Typography>
          <Button
            variant="contained"
            startIcon={<Plus size={20} />}
            onClick={() => setShowAddUserModal(true)}
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              padding: '12px 20px',
              borderRadius: '8px',
              fontWeight: 600,
              '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow: '0 5px 15px rgba(102, 126, 234, 0.3)',
              },
            }}
          >
            Add User
          </Button>
        </Box>

        <Box sx={{ display: 'flex', gap: '15px', marginBottom: '20px', flexDirection: { xs: 'column', sm: 'row' } }}>
          <TextField
            fullWidth
            label="Search users..."
            variant="outlined"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <Search size={20} color={theme.palette.primary.main} style={{ marginRight: '10px' }} />
              ),
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '8px',
              },
            }}
          />
          <FormControl fullWidth variant="outlined" sx={{ borderRadius: '8px' }}>
            <InputLabel>Filter by Role</InputLabel>
            <Select
              value={filterRole}
              onChange={(e: SelectChangeEvent<UserRole | 'all'>) => setFilterRole(e.target.value as UserRole | 'all')}
              label="Filter by Role"
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '8px',
                },
              }}
            >
              <MenuItem value="all">All Roles</MenuItem>
              <MenuItem value="admin">Admin</MenuItem>
              <MenuItem value="instructor">Instructor</MenuItem>
              <MenuItem value="student">Student</MenuItem>
            </Select>
          </FormControl>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {filteredUsers.map((user) => (
            <Box key={user.id}
              // sx={userBoxSx}
            >
              <Box sx={{ flex: 1 }}>
                <Box>
                  <Typography variant="h4" sx={{ fontSize: '18px', color: 'text.primary', marginBottom: '5px' }}>{user.name}</Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '14px', marginBottom: '10px' }}>{user.email}</Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: '15px', alignItems: 'center', flexWrap: 'wrap' }}>
                  <Typography
                    variant="caption"
                    sx={{
                      padding: '4px 12px',
                      borderRadius: '20px',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      fontSize: '10px !important',
                      background: user.role === 'admin' ? '#ff6b6b' : user.role === 'instructor' ? '#4ecdc4' : '#45b7d1',
                      color: 'white',
                    }}
                  >{user.role}</Typography>
                  <Typography variant="caption" sx={{ fontSize: '12px', color: 'text.secondary' }}>Joined: {user.joinDate}</Typography>
                </Box>
              </Box>
              <Box sx={{ display: 'flex', gap: '10px' }}>
                <IconButton onClick={() => handleEditUser(user)} sx={{ background: '#e3f2fd', color: '#1976d2', padding: '8px', borderRadius: '6px', '&:hover': { background: '#bbdefb' } }}>
                  <Edit size={16} />
                </IconButton>
                <IconButton onClick={() => handleDeleteUser(user.id)} sx={{ background: '#ffebee', color: '#d32f2f', padding: '8px', borderRadius: '6px', '&:hover': { background: '#ffcdd2' } }}>
                  <Trash2 size={16} />
                </IconButton>
                <IconButton onClick={() => handleResetPassword(user.id)} sx={{ background: '#e0f2f1', color: '#00796b', padding: '8px', borderRadius: '6px', '&:hover': { background: '#b2dfdb' } }}>
                  <KeyRound size={16} />
                </IconButton>
                <IconButton onClick={() => setSelectedUser(user)} sx={{ background: '#fff3e0', color: '#e65100', padding: '8px', borderRadius: '6px', '&:hover': { background: '#ffe0b2' } }}>
                  <Eye size={16} />
                </IconButton>
              </Box>
            </Box>
          ))}
        </Box>

        {/* Add/Edit User Modal */}
        {(showAddUserModal || (editingItem && 'role' in editingItem)) && (
          <Box sx={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0, 0, 0, 0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px' }}>
            <Box sx={{ background: 'white', borderRadius: '16px', maxWidth: '500px', width: '100%', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 25px', borderBottom: '1px solid #e1e5e9' }}>
                <Typography variant="h3" sx={{ fontSize: '20px', color: 'text.primary' }}>{editingItem ? 'Edit User' : 'Add New User'}</Typography>
                <IconButton onClick={resetForm} sx={{ background: 'none', border: 'none', cursor: 'pointer', color: 'text.secondary', padding: '5px', borderRadius: '50%', transition: 'background-color 0.3s ease', '&:hover': { background: '#f0f0f0' } }}>
                  <X size={20} />
                </IconButton>
              </Box>
              <form onSubmit={editingItem ? handleUpdateUser : handleAddUser}>
                <Box sx={{ padding: '25px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <TextField
                    fullWidth
                    label="Full Name"
                    name="name"
                    value={formData.name || ''}
                    onChange={handleInputChange}
                    required
                  />
                  <TextField
                    fullWidth
                    label="Email"
                    name="email"
                    type="email"
                    value={formData.email || ''}
                    onChange={handleInputChange}
                    required
                  />
                  {!editingItem && (
                    <TextField
                      fullWidth
                      label="Password"
                      name="password"
                      type="password"
                      value={formData.password || ''}
                      onChange={handleInputChange}
                      placeholder="Leave empty for default password"
                    />
                  )}
                  <FormControl fullWidth>
                    <InputLabel>Role</InputLabel>
                    <Select
                      name="role"
                      value={formData.role || 'student'}
                      onChange={(e: SelectChangeEvent<UserRole>) => handleInputChange(e)}
                      required
                      label="Role"
                    >
                      <MenuItem value="student">Student</MenuItem>
                      <MenuItem value="instructor">Instructor</MenuItem>
                      <MenuItem value="admin">Admin</MenuItem>
                    </Select>
                  </FormControl>
                </Box>
                <Box sx={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', paddingTop: '20px', borderTop: '1px solid #e1e5e9', padding: '25px' }}>
                  <Button variant="outlined" onClick={resetForm} sx={{ padding: '12px 20px', borderRadius: '8px', fontWeight: 600, color: 'text.secondary', borderColor: 'grey.300', '&:hover': { background: '#f8f9fa' } }}>
                    Cancel
                  </Button>
                  <Button type="submit" variant="contained" startIcon={<Save size={16} />}
                    sx={{
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      color: 'white',
                      padding: '12px 20px',
                      borderRadius: '8px',
                      fontWeight: 600,
                      '&:hover': {
                        transform: 'translateY(-2px)',
                        boxShadow: '0 5px 15px rgba(102, 126, 234, 0.3)',
                      },
                    }}
                  >
                    {editingItem ? 'Update' : 'Add'} User
                  </Button>
                </Box>
              </form>
            </Box>
          </Box>
        )}

        {selectedUser && (
          <UserDetailView user={selectedUser} onClose={() => setSelectedUser(null)} />
        )}
      </Box>
    );
  }

  /*
  const courseBoxSx: SxProps<Theme> = {
    background: 'white',
    padding: '20px',
    borderRadius: '12px',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    border: '1px solid',
    borderColor: 'grey.300',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 5px 20px rgba(0, 0, 0, 0.1)',
    },
    flexDirection: { xs: 'column', sm: 'row' },
    alignItems: { xs: 'flex-start', sm: 'center' },
    gap: { xs: '15px', sm: '0' },
  };
  */

  if (activeSection === 'courses') {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <Typography variant="h2" sx={{ color: 'text.primary', fontSize: '24px' }}>Course Management</Typography>
          <Button
            variant="contained"
            startIcon={<Plus size={20} />}
            onClick={() => setEditingItem({
              id: '',
              title: '',
              description: '',
              instructor: '',
              instructorId: '',
              students: 0,
              progress: 0,
              duration: '',
              level: 'Beginner',
              category: '',
              createdDate: new Date().toISOString().split('T')[0],
              status: 'active',
              modules: [],
              resources: [],
            } as Course)}
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              padding: '12px 20px',
              borderRadius: '8px',
              fontWeight: 600,
              '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow: '0 5px 15px rgba(102, 126, 234, 0.3)',
              },
            }}
          >
            Add Course
          </Button>
        </Box>

        <Box sx={{ display: 'flex', gap: '15px', marginBottom: '20px', flexDirection: { xs: 'column', sm: 'row' } }}>
          <TextField
            fullWidth
            label="Search courses..."
            variant="outlined"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <Search size={20} color={theme.palette.primary.main} style={{ marginRight: '10px' }} />
              ),
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '8px',
              },
            }}
          />
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {filteredCourses.map((course) => (
            <Box key={course.id}
              // sx={courseBoxSx}
            >
              <Box sx={{ flex: 1 }}>
                <Box>
                  <Typography variant="h4" sx={{ fontSize: '18px', color: 'text.primary', marginBottom: '5px' }}>{course.title}</Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '14px', marginBottom: '10px' }}>{course.description}</Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: '15px', alignItems: 'center', flexWrap: 'wrap' }}>
                  <Typography variant="caption" sx={{ fontSize: '12px', color: 'text.secondary' }}>Instructor: {course.instructor}</Typography>
                  <Typography variant="caption" sx={{ fontSize: '12px', color: 'text.secondary' }}>{course.students} students</Typography>
                  <Typography
                    variant="caption"
                    sx={{
                      padding: '4px 12px',
                      borderRadius: '20px',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      fontSize: '10px !important',
                      background: course.level === 'Beginner' ? '#51cf66' : course.level === 'Intermediate' ? '#ffd43b' : '#ff6b6b',
                      color: course.level === 'Intermediate' ? '#333' : 'white',
                    }}
                  >{course.level}</Typography>
                </Box>
              </Box>
              <Box sx={{ display: 'flex', gap: '10px' }}>
                <IconButton onClick={() => { setEditingItem(course); }} sx={{ background: '#e3f2fd', color: '#1976d2', padding: '8px', borderRadius: '6px', '&:hover': { background: '#bbdefb' } }}>
                  <Edit size={16} />
                </IconButton>
                <IconButton onClick={() => handleDeleteCourse(course.id)} sx={{ background: '#ffebee', color: '#d32f2f', padding: '8px', borderRadius: '6px', '&:hover': { background: '#ffcdd2' } }}>
                  <Trash2 size={16} />
                </IconButton>
                <Button
                  variant="outlined"
                  startIcon={<Plus size={16} />}
                  onClick={() => {
                    setEditingItem(course);
                    setShowAssignInstructorModal(true);
                  }}
                  sx={{
                    borderColor: 'primary.main',
                    color: 'primary.main',
                    padding: '8px 12px',
                    borderRadius: '6px',
                    fontSize: '12px',
                    textTransform: 'none',
                    '&:hover': {
                      background: '#e3f2fd',
                    },
                  }}
                >
                  Assign Instructor
                </Button>
              </Box>
            </Box>
          ))}
        </Box>

        {editingItem && (
          <CourseBuilder
            course={editingItem as Course | undefined}
            onSave={(course) => {
              if (editingItem.id) {
                updateCourse(course.id, course);
              } else {
                addCourse(course);
              }
              setEditingItem(null);
            }}
            onCancel={() => {
              setEditingItem(null);
            }}
            instructors={instructors}
          />
        )}

        {showAssignInstructorModal && editingItem && 'category' in editingItem && (
          <Box sx={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0, 0, 0, 0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px' }}>
            <Box sx={{ background: 'white', borderRadius: '16px', maxWidth: '500px', width: '100%', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 25px', borderBottom: '1px solid #e1e5e9' }}>
                <Typography variant="h3" sx={{ fontSize: '20px', color: 'text.primary' }}>Assign Instructor to {editingItem.title}</Typography>
                <IconButton onClick={resetForm} sx={{ background: 'none', border: 'none', cursor: 'pointer', color: 'text.secondary', padding: '5px', borderRadius: '50%', transition: 'background-color 0.3s ease', '&:hover': { background: '#f0f0f0' } }}>
                  <X size={20} />
                </IconButton>
              </Box>
              <form onSubmit={(e) => {
                e.preventDefault();
                if (formData.instructorId) {
                  assignInstructorToCourse(editingItem.id, formData.instructorId);
                }
                resetForm();
              }}>
                <Box sx={{ padding: '25px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <FormControl fullWidth>
                    <InputLabel>Instructor</InputLabel>
                    <Select
                      name="instructorId"
                      value={formData.instructorId || ''}
                      onChange={handleInputChange}
                      required
                      label="Instructor"
                    >
                      <MenuItem value="">Select Instructor</MenuItem>
                      {instructors.map((instructor) => (
                        <MenuItem key={instructor.id} value={instructor.id}>
                          {instructor.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Box>
                <Box sx={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', paddingTop: '20px', borderTop: '1px solid #e1e5e9', padding: '25px' }}>
                  <Button variant="outlined" onClick={resetForm} sx={{ padding: '12px 20px', borderRadius: '8px', fontWeight: 600, color: 'text.secondary', borderColor: 'grey.300', '&:hover': { background: '#f8f9fa' } }}>
                    Cancel
                  </Button>
                  <Button type="submit" variant="contained" startIcon={<Save size={16} />}
                    sx={{
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      color: 'white',
                      padding: '12px 20px',
                      borderRadius: '8px',
                      fontWeight: 600,
                      '&:hover': {
                        transform: 'translateY(-2px)',
                        boxShadow: '0 5px 15px rgba(102, 126, 234, 0.3)',
                      },
                    }}
                  >
                    Assign Instructor
                  </Button>
                </Box>
              </form>
            </Box>
          </Box>
        )}
      </Box>
    );
  }

  return null;
};

export default AdminManagement;