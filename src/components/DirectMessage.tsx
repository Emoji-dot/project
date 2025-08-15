import React, { useState } from 'react';
import { DirectMessage as DirectMessageType, User } from '../types';
import { addDirectMessage, getDirectMessages } from '../data/mockData';
import { Box, Typography, Button, TextField, IconButton } from '@mui/material';
import { Send, X } from 'lucide-react';

interface DirectMessageProps {
  currentUser: User;
  recipient: User;
  onClose: () => void;
}

const DirectMessage: React.FC<DirectMessageProps> = ({ currentUser, recipient, onClose }) => {
  const [messages, setMessages] = useState<DirectMessageType[]>(getDirectMessages(currentUser.id, recipient.id));
  const [newMessage, setNewMessage] = useState('');

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const message: DirectMessageType = {
        id: `DM${Date.now()}`,
        senderId: currentUser.id,
        recipientId: recipient.id,
        text: newMessage,
        timestamp: new Date().toISOString(),
      };
      addDirectMessage(message);
      setMessages(getDirectMessages(currentUser.id, recipient.id));
      setNewMessage('');
    }
  };

  return (
    <Box sx={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0, 0, 0, 0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px' }}>
      <Box sx={{ background: 'white', borderRadius: '16px', maxWidth: '500px', width: '100%', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)', display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 20px', borderBottom: '1px solid #e0e0e0' }}>
          <Typography variant="h6">Chat with {recipient.name}</Typography>
          <IconButton onClick={onClose}><X /></IconButton>
        </Box>
        <Box sx={{ flexGrow: 1, padding: '20px', overflowY: 'auto' }}>
          {messages.map(msg => (
            <Box key={msg.id} sx={{ display: 'flex', justifyContent: msg.senderId === currentUser.id ? 'flex-end' : 'flex-start', marginBottom: '10px' }}>
              <Box sx={{ background: msg.senderId === currentUser.id ? '#e3f2fd' : '#f0f0f0', color: 'text.primary', padding: '10px 15px', borderRadius: '15px', maxWidth: '70%' }}>
                <Typography variant="body1">{msg.text}</Typography>
                <Typography variant="caption" sx={{ fontSize: '10px', color: 'text.secondary', display: 'block', textAlign: msg.senderId === currentUser.id ? 'right' : 'left', marginTop: '5px' }}>{new Date(msg.timestamp).toLocaleTimeString()}</Typography>
              </Box>
            </Box>
          ))}
        </Box>
        <Box sx={{ display: 'flex', padding: '15px 20px', borderTop: '1px solid #e0e0e0', gap: '10px' }}>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Type a message..."
            value={newMessage}
            onChange={e => setNewMessage(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') handleSendMessage();
            }}
          />
          <Button variant="contained" onClick={handleSendMessage} endIcon={<Send />}>Send</Button>
        </Box>
      </Box>
    </Box>
  );
};

export default DirectMessage;