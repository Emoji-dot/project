import React, { useState } from 'react';
import { User as UserType, UserRole } from '../types';
import { mockUsers } from '../data/mockData';
import UserDetailView from './UserDetailView';
import { Box, Typography, TextField, Button, FormControl, InputLabel, Select, MenuItem, useTheme } from '@mui/material';
import { SelectChangeEvent } from '@mui/material';
import { Search, Eye } from 'lucide-react';

const AdminUserOverview: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState<UserRole | 'all'>('all');
  const [selectedUser, setSelectedUser] = useState<UserType | null>(null);
  const theme = useTheme();

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleFilterChange = (e: SelectChangeEvent<UserRole | 'all'>) => {
    setFilterRole(e.target.value as UserRole | 'all');
  };

  const filteredUsers = mockUsers.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === 'all' || user.role === filterRole;
    return matchesSearch && (user.role === 'student' || user.role === 'instructor') && matchesRole;
  });

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <Typography variant="h2" sx={{ fontSize: '24px', color: 'text.primary' }}>Student & Instructor Overview</Typography>

      <Box sx={{ display: 'flex', gap: '15px', marginBottom: '20px', flexDirection: { xs: 'column', sm: 'row' } }}>
        <TextField
          fullWidth
          label="Search users..."
          variant="outlined"
          value={searchTerm}
          onChange={handleSearchChange}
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
            onChange={handleFilterChange}
            label="Filter by Role"
            startAdornment={
              <Search size={20} color={theme.palette.primary.main} style={{ marginRight: '10px' }} />
            }
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '8px',
              },
            }}
          >
            <MenuItem value="all">All</MenuItem>
            <MenuItem value="student">Student</MenuItem>
            <MenuItem value="instructor">Instructor</MenuItem>
          </Select>
        </FormControl>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {filteredUsers.length > 0 ? (
          filteredUsers.map(user => (
            <Box key={user.id}
              sx={{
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
                // flexDirection: { xs: 'column', sm: 'row' },
                // alignItems: { xs: 'flex-start', sm: 'center' },
                gap: { xs: '15px', sm: '0' },
              }}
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
                <Button
                  variant="outlined"
                  startIcon={<Eye size={16} />}
                  onClick={() => setSelectedUser(user)}
                  sx={{
                    borderColor: 'primary.main',
                    color: 'primary.main',
                    textTransform: 'none',
                  }}
                >
                  View Details
                </Button>
              </Box>
            </Box>
          ))
        ) : (
          <Typography sx={{ padding: '10px', color: 'text.secondary' }}>No students or instructors found matching your criteria.</Typography>
        )}
      </Box>

      {selectedUser && (
        <UserDetailView user={selectedUser} onClose={() => setSelectedUser(null)} />
      )}
    </Box>
  );
};

export default AdminUserOverview;