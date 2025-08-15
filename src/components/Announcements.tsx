import React, { useState, useEffect } from 'react';
import { Announcement, Course } from '../types';
import { addAnnouncement, getAnnouncementsByCourse } from '../data/mockData';
import { Box, Typography, Button, TextField } from '@mui/material';

interface AnnouncementsProps {
  course: Course;
}

const Announcements: React.FC<AnnouncementsProps> = ({ course }) => {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [newAnnouncement, setNewAnnouncement] = useState({ title: '', content: '' });

  useEffect(() => {
    const fetchAnnouncements = async () => {
      const fetchedAnnouncements = getAnnouncementsByCourse(course.id);
      setAnnouncements(fetchedAnnouncements);
    };

    fetchAnnouncements();
  }, [course.id]);

  const handleAddAnnouncement = () => {
    if (newAnnouncement.title && newAnnouncement.content) {
      const announcement: Announcement = {
        id: `A${Date.now()}`,
        courseId: course.id,
        ...newAnnouncement,
        date: new Date().toISOString(),
      };
      addAnnouncement(announcement);
      setAnnouncements([...announcements, announcement]);
      setNewAnnouncement({ title: '', content: '' });
    }
  };

  return (
    <Box sx={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <Typography variant="h4" sx={{ fontSize: '20px', color: 'text.primary' }}>Announcements for {course.title}</Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <TextField
          fullWidth
          label="Title"
          value={newAnnouncement.title}
          onChange={e => setNewAnnouncement({ ...newAnnouncement, title: e.target.value })}
        />
        <TextField
          fullWidth
          label="Content"
          multiline
          rows={3}
          value={newAnnouncement.content}
          onChange={e => setNewAnnouncement({ ...newAnnouncement, content: e.target.value })}
        />
        <Button variant="contained" onClick={handleAddAnnouncement} sx={{ alignSelf: 'flex-end' }}>Add Announcement</Button>
      </Box>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {announcements.map(announcement => (
          <Box key={announcement.id} sx={{ padding: '15px', border: '1px solid #e0e0e0', borderRadius: '8px', background: '#f9f9f9' }}>
            <Typography variant="h6" sx={{ fontSize: '16px', color: 'text.primary' }}>{announcement.title}</Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', marginBottom: '5px' }}>{announcement.content}</Typography>
            <Typography variant="caption" sx={{ fontSize: '10px', color: 'text.disabled' }}>{new Date(announcement.date).toLocaleString()}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default Announcements;