import React, { useState, useCallback } from 'react';
import { getCoursesByInstructor } from '../data/mockData';
import CourseManagement from './CourseManagement';
import Announcements from './Announcements';
import { Box, Typography, Tabs, Tab } from '@mui/material';

interface InstructorCoursesViewProps {
  instructorId: string;
}

const InstructorCoursesView: React.FC<InstructorCoursesViewProps> = ({ instructorId }) => {
  const [activeTab, setActiveTab] = useState(0); // Use index for Material-UI Tabs
  const [instructorCourses, setInstructorCourses] = useState(getCoursesByInstructor(instructorId));

  const handleCourseUpdated = useCallback(() => {
    setInstructorCourses(getCoursesByInstructor(instructorId));
  }, [instructorId]);

  const handleTabChange = (_: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <Tabs value={activeTab} onChange={handleTabChange} aria-label="instructor course view tabs">
        <Tab label="Courses" />
        <Tab label="Announcements" />
      </Tabs>

      {activeTab === 0 && (
        <CourseManagement 
          courses={instructorCourses}
          instructorId={instructorId}
          onCourseUpdated={handleCourseUpdated}
        />
      )}
      {activeTab === 1 && (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <Typography variant="h3" sx={{ fontSize: '20px', color: 'text.primary' }}>Select a course to manage announcements</Typography>
          {instructorCourses.map(course => (
            <Announcements key={course.id} course={course} />
          ))}
        </Box>
      )}
    </Box>
  );
};

export default InstructorCoursesView;