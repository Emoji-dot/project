import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, Send, XCircle, HelpCircle } from 'lucide-react';
import { DiscussionTopic, ChatMessage, User as UserType } from '../types';
import { mockDiscussionTopics, addMessageToTopic, mockUsers, mockCourses } from '../data/mockData';
import DirectMessage from './DirectMessage';
import { Box, Typography, Button, TextField, IconButton, List, ListItem, ListItemText, ListItemIcon, useTheme } from '@mui/material';

interface DiscussionChatProps {
  currentUser: UserType;
  courseId?: string; // Optional: if chat is course-specific
}

const DiscussionChat: React.FC<DiscussionChatProps> = ({ currentUser, courseId }) => {
  const [selectedTopic, setSelectedTopic] = useState<DiscussionTopic | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [showDirectMessage, setShowDirectMessage] = useState(false);
  const [filteredTopics, setFilteredTopics] = useState<DiscussionTopic[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const theme = useTheme();

  const course = courseId ? mockCourses.find(c => c.id === courseId) : null;
  const instructor = course ? mockUsers.find(u => u.id === course.instructorId) : null;

  useEffect(() => {
    const topics = courseId
      ? mockDiscussionTopics.filter(topic => topic.courseId === courseId)
      : mockDiscussionTopics;
    setFilteredTopics(topics);
  }, [courseId]);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [selectedTopic]);

  const handleSendMessage = () => {
    if (newMessage.trim() === '' || !selectedTopic) return;

    const message: ChatMessage = {
      id: `M${Date.now()}`,
      senderId: currentUser.id,
      senderName: currentUser.name,
      timestamp: new Date().toISOString(),
      message: newMessage.trim(),
    };

    addMessageToTopic(selectedTopic.id, message);
    setNewMessage('');
    setSelectedTopic({ ...selectedTopic, messages: [...selectedTopic.messages, message] }); // Update state to re-render
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, height: '100%', gap: '20px' }}>
      {!selectedTopic ? (
        <Box sx={{ flex: 1, background: 'white', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)', padding: '20px' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <Typography variant="h3" sx={{ fontSize: '20px', color: 'text.primary' }}>Discussion Topics {courseId && `for Course ${courseId}`}</Typography>
            {instructor && (
              <Button
                variant="outlined"
                startIcon={<HelpCircle size={16} />}
                onClick={() => setShowDirectMessage(true)}
                sx={{
                  borderColor: 'primary.main',
                  color: 'primary.main',
                  textTransform: 'none',
                }}
              >
                Ask Instructor
              </Button>
            )}
          </Box>
          <List>
            {filteredTopics.length > 0 ? (
              filteredTopics.map(topic => (
                <ListItem component="button" key={topic.id} onClick={() => setSelectedTopic(topic)} sx={{ marginBottom: '10px', borderRadius: '8px', border: '1px solid', borderColor: 'grey.300', '&:hover': { borderColor: 'primary.main', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' } }}>
                  <ListItemIcon>
                    <MessageSquare size={20} color={theme.palette.primary.main} />
                  </ListItemIcon>
                  <ListItemText
                    primary={<Typography variant="h6" sx={{ fontSize: '16px', color: 'text.primary' }}>{topic.title}</Typography>}
                    secondary={<Typography variant="body2" sx={{ color: 'text.secondary' }}>{topic.messages.length} messages</Typography>}
                  />
                </ListItem>
              ))
            ) : (
              <Typography sx={{ padding: '10px', color: 'text.secondary' }}>No discussion topics available.</Typography>
            )}
          </List>
        </Box>
      ) : (
        <Box sx={{ flex: 2, background: 'white', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)', display: 'flex', flexDirection: 'column' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 20px', borderBottom: '1px solid #e0e0e0' }}>
            <Typography variant="h3" sx={{ fontSize: '20px', color: 'text.primary' }}>{selectedTopic.title}</Typography>
            <IconButton onClick={() => setSelectedTopic(null)} sx={{ color: 'text.secondary' }}>
              <XCircle size={20} />
            </IconButton>
          </Box>
          <Box sx={{ flexGrow: 1, padding: '20px', overflowY: 'auto' }}>
            {selectedTopic.messages.map(message => {
              const sender = mockUsers.find(u => u.id === message.senderId);
              const isCurrentUser = message.senderId === currentUser.id;
              return (
                <Box key={message.id} sx={{ display: 'flex', justifyContent: isCurrentUser ? 'flex-end' : 'flex-start', marginBottom: '10px' }}>
                  <Box sx={{ background: isCurrentUser ? theme.palette.primary.light : '#f0f0f0', color: 'text.primary', padding: '10px 15px', borderRadius: '15px', maxWidth: '70%' }}>
                    <Typography variant="body2" sx={{ fontWeight: 'bold', color: isCurrentUser ? theme.palette.primary.contrastText : 'text.primary' }}>{isCurrentUser ? 'You' : sender?.name || 'Unknown'}</Typography>
                    <Typography variant="body1" sx={{ color: isCurrentUser ? theme.palette.primary.contrastText : 'text.primary' }}>{message.message}</Typography>
                    <Typography variant="caption" sx={{ fontSize: '10px', color: isCurrentUser ? theme.palette.primary.contrastText : 'text.secondary', display: 'block', textAlign: isCurrentUser ? 'right' : 'left', marginTop: '5px' }}>{new Date(message.timestamp).toLocaleTimeString()}</Typography>
                  </Box>
                </Box>
              );
            })}
            <div ref={messagesEndRef} />
          </Box>
          <Box sx={{ display: 'flex', padding: '15px 20px', borderTop: '1px solid #e0e0e0', gap: '10px' }}>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Type your message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') handleSendMessage();
              }}
            />
            <Button variant="contained" onClick={handleSendMessage} endIcon={<Send size={20} />}>
              Send
            </Button>
          </Box>
        </Box>
      )}
      {showDirectMessage && instructor && (
        <DirectMessage 
          currentUser={currentUser} 
          recipient={instructor} 
          onClose={() => setShowDirectMessage(false)} 
        />
      )}
    </Box>
  );
};

export default DiscussionChat;
