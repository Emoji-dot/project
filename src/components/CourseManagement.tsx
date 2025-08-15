import React, { useState } from 'react';
import { Course } from '../types';
import { updateCourse, removeCourse, mockCertificateTemplates } from '../data/mockData';
import { CourseBuilder } from './AdminManagement'; // Import CourseBuilder from AdminManagement
import { Box, Typography, Button, TextField, Select, MenuItem, FormControl, InputLabel, IconButton } from '@mui/material';
import { Edit, Trash2, Save, X } from 'lucide-react';

interface CourseManagementProps {
  courses: Course[];
  instructorId: string;
  onCourseUpdated: () => void;
}

import { getInstructors } from '../data/mockData';
const CourseManagement: React.FC<CourseManagementProps> = ({ courses, onCourseUpdated }) => {
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [buildingCourse, setBuildingCourse] = useState<Course | null>(null);
  const instructors = getInstructors();

  const handleUpdateCourse = () => {
    if (editingCourse) {
      updateCourse(editingCourse.id, editingCourse);
      onCourseUpdated();
      setEditingCourse(null);
    }
  };

  const handleDeleteCourse = (courseId: string) => {
    removeCourse(courseId);
    onCourseUpdated();
  };

  if (buildingCourse) {
    return (
      <CourseBuilder
        course={buildingCourse}
        onSave={(updatedCourse) => {
          updateCourse(updatedCourse.id, updatedCourse);
          onCourseUpdated();
          setBuildingCourse(null);
        }}
        onCancel={() => setBuildingCourse(null)}
        instructors={instructors}
      />
    );
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <Typography variant="h3" sx={{ fontSize: '24px', color: 'text.primary' }}>My Courses</Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {courses.map(course => (
          <Box key={course.id}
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
              
            }}
          >
            {editingCourse && editingCourse.id === course.id ? (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: '15px', width: '100%' }}>
                <TextField
                  fullWidth
                  label="Course Title"
                  value={editingCourse.title}
                  onChange={(e) => setEditingCourse({ ...editingCourse, title: e.target.value })}
                />
                <TextField
                  fullWidth
                  label="Course Description"
                  multiline
                  rows={3}
                  value={editingCourse.description}
                  onChange={(e) => setEditingCourse({ ...editingCourse, description: e.target.value })}
                />
                <FormControl fullWidth>
                  <InputLabel>Certificate Template</InputLabel>
                  <Select
                    value={editingCourse.certificateTemplateId || ''}
                    onChange={(e) => setEditingCourse({ ...editingCourse, certificateTemplateId: e.target.value })}
                    label="Certificate Template"
                  >
                    <MenuItem value="">No Certificate</MenuItem>
                    {mockCertificateTemplates.map(template => (
                      <MenuItem key={template.id} value={template.id}>{template.name}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <Box sx={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                  <Button variant="contained" onClick={handleUpdateCourse} startIcon={<Save />}>Save</Button>
                  <Button variant="outlined" onClick={() => setEditingCourse(null)} startIcon={<X />}>Cancel</Button>
                </Box>
              </Box>
            ) : (
              <Box sx={{ flex: 1 }}>
                <Typography variant="h4" sx={{ fontSize: '18px', color: 'text.primary', marginBottom: '5px' }}>{course.title}</Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '14px', marginBottom: '10px' }}>{course.description}</Typography>
                <Box sx={{ display: 'flex', gap: '10px' }}>
                  <IconButton onClick={() => setEditingCourse(course)} sx={{ background: '#e3f2fd', color: '#1976d2', padding: '8px', borderRadius: '6px', '&:hover': { background: '#bbdefb' } }}>
                    <Edit size={16} />
                  </IconButton>
                  <IconButton onClick={() => handleDeleteCourse(course.id)} sx={{ background: '#ffebee', color: '#d32f2f', padding: '8px', borderRadius: '6px', '&:hover': { background: '#ffcdd2' } }}>
                    <Trash2 size={16} />
                  </IconButton>
                  <Button variant="outlined" onClick={() => setBuildingCourse(course)} sx={{ textTransform: 'none', borderColor: 'primary.main', color: 'primary.main' }}>
                    Build
                  </Button>
                </Box>
              </Box>
            )}
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default CourseManagement;
