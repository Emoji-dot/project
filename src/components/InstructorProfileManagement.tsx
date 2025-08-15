import React, { useState } from 'react';
import { User as UserType } from '../types';
import { updateUser } from '../data/mockData';
import { Box, Typography, TextField, Button, Card, useTheme } from '@mui/material';
import { User } from 'lucide-react';

interface InstructorProfileManagementProps {
  currentUser: UserType;
  onUpdateUser: (updatedUser: UserType) => void;
}

const InstructorProfileManagement: React.FC<InstructorProfileManagementProps> = ({ currentUser, onUpdateUser }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: currentUser.name,
    email: currentUser.email,
    password: '',
  });
  const theme = useTheme();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedUser: UserType = {
      ...currentUser,
      name: formData.name,
      email: formData.email,
      ...(formData.password && { password: formData.password }), // Only update password if provided
    };
    updateUser(updatedUser.id, updatedUser);
    onUpdateUser(updatedUser);
    setIsEditing(false);
    alert('Profile updated successfully!');
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <Typography variant="h2" sx={{ fontSize: '24px', color: 'text.primary' }}>My Profile</Typography>
      <Card sx={{ padding: '30px', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px' }}>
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
        }}>{currentUser.role.toUpperCase()}</Typography>

        {!isEditing ? (
          <Button variant="contained" onClick={() => setIsEditing(true)} sx={{ marginTop: '20px', background: theme.palette.primary.main, '&:hover': { background: theme.palette.primary.dark } }}>
            Edit Profile
          </Button>
        ) : (
          <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%', marginTop: '20px' }}>
            <TextField
              fullWidth
              label="Full Name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
            <TextField
              fullWidth
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
            <TextField
              fullWidth
              label="New Password (leave blank to keep current)"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
            />
            <Box sx={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', paddingTop: '20px', borderTop: '1px solid #e1e5e9' }}>
              <Button variant="outlined" onClick={() => setIsEditing(false)} sx={{ color: 'text.secondary', borderColor: 'grey.300' }}>Cancel</Button>
              <Button type="submit" variant="contained" sx={{ background: theme.palette.primary.main, '&:hover': { background: theme.palette.primary.dark } }}>Save Changes</Button>
            </Box>
          </Box>
        )}
      </Card>
    </Box>
  );
};

export default InstructorProfileManagement;