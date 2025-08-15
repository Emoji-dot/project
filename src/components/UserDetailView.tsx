import React from 'react';
import { User as UserType, Activity } from '../types';
import { Box, Typography, IconButton, List, ListItem, ListItemText } from '@mui/material';
import { X } from 'lucide-react';

interface UserDetailViewProps {
  user: UserType;
  onClose: () => void;
}

const UserDetailView: React.FC<UserDetailViewProps> = ({ user, onClose }) => {
  return (
    <Box sx={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0, 0, 0, 0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px' }}>
      <Box sx={{ background: 'white', borderRadius: '16px', maxWidth: '500px', width: '100%', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 25px', borderBottom: '1px solid #e1e5e9' }}>
          <Typography variant="h3" sx={{ fontSize: '20px', color: 'text.primary' }}>User Profile: {user.name}</Typography>
          <IconButton onClick={onClose} sx={{ background: 'none', border: 'none', cursor: 'pointer', color: 'text.secondary', padding: '5px', borderRadius: '50%', transition: 'background-color 0.3s ease', '&:hover': { background: '#f0f0f0' } }}>
            <X size={20} />
          </IconButton>
        </Box>
        <Box sx={{ padding: '25px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <Typography variant="body1"><strong>Name:</strong> {user.name}</Typography>
            <Typography variant="body1"><strong>Email:</strong> {user.email}</Typography>
            <Typography variant="body1"><strong>Role:</strong> {user.role}</Typography>
            <Typography variant="body1"><strong>Join Date:</strong> {user.joinDate}</Typography>
            <Typography variant="body1"><strong>Status:</strong> {user.status}</Typography>
          </Box>

          <Typography variant="h4" sx={{ fontSize: '18px', color: 'text.primary' }}>Activity Log</Typography>
          {user.activity && user.activity.length > 0 ? (
            <List>
              {user.activity.map((activity: Activity, index: number) => (
                <ListItem key={index} sx={{ border: '1px solid #e0e0e0', borderRadius: '8px', marginBottom: '10px' }}>
                  <ListItemText
                    primary={<Typography variant="body2"><strong>{new Date(activity.timestamp).toLocaleString()}:</strong> {activity.description}</Typography>}
                  />
                </ListItem>
              ))}
            </List>
          ) : (
            <Typography>No activity recorded for this user.</Typography>
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default UserDetailView;