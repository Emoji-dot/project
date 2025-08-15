import React, { useState, useEffect } from 'react';
import { Course, User } from '../types';
import { mockCourses, mockUsers, updateCourse } from '../data/mockData';
import { Search, BookOpen, CheckCircle, XCircle } from 'lucide-react';
import StudentCourseConsumption from './StudentCourseConsumption';
import { Box, Typography, TextField, Button, useTheme } from '@mui/material';

interface StudentCourseDiscoveryProps {
  currentUser: User;
  onEnrollToggle: (courseId: string, isEnrolling: boolean) => void;
}

const StudentCourseDiscovery: React.FC<StudentCourseDiscoveryProps> = ({ currentUser, onEnrollToggle }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const theme = useTheme();

  useEffect(() => {
    const lowerCaseSearchTerm = searchTerm.toLowerCase();
    const courses = mockCourses.filter(course =>
      course.title.toLowerCase().includes(lowerCaseSearchTerm) ||
      course.description.toLowerCase().includes(lowerCaseSearchTerm) ||
      course.instructor.toLowerCase().includes(lowerCaseSearchTerm) ||
      course.category.toLowerCase().includes(lowerCaseSearchTerm)
    );
    setFilteredCourses(courses);
  }, [searchTerm]);

  const isEnrolled = (courseId: string) => {
    const userCourse = mockUsers.find(u => u.id === currentUser.id)?.enrolledCourses?.find(c => c.courseId === courseId);
    return !!userCourse;
  };

  const handleEnrollToggle = (course: Course) => {
    const user = mockUsers.find(u => u.id === currentUser.id);
    if (!user) return;

    const currentlyEnrolled = isEnrolled(course.id);
    let updatedStudentProgress = course.studentProgress || [];

    if (currentlyEnrolled) {
      // Unenroll
      user.enrolledCourses = user.enrolledCourses?.filter(c => c.courseId !== course.id);
      updatedStudentProgress = updatedStudentProgress.filter(sp => sp.studentId !== currentUser.id);
      alert(`Successfully unenrolled from ${course.title}`);
    } else {
      // Enroll
      if (!user.enrolledCourses) {
        user.enrolledCourses = [];
      }
      user.enrolledCourses.push({ courseId: course.id, enrollmentDate: new Date().toISOString() });
      updatedStudentProgress.push({
        studentId: currentUser.id,
        completedModules: [],
        totalModules: course.modules?.length || 0,
        assignmentScores: [],
        quizScores: [],
      });
      alert(`Successfully enrolled in ${course.title}`);
    }

    // Update the course in mockData to reflect student progress changes
    updateCourse(course.id, { studentProgress: updatedStudentProgress });
    onEnrollToggle(course.id, !currentlyEnrolled); // Notify parent component of change
  };

  if (selectedCourse) {
    return <StudentCourseConsumption course={selectedCourse} currentUser={currentUser} onBack={() => setSelectedCourse(null)} />;
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <Typography variant="h2" sx={{ fontSize: '24px', color: 'text.primary' }}>Browse Courses</Typography>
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
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <Box key={course.id}
              sx={{
                background: 'white',
                padding: '20px',
                borderRadius: '12px',
                boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
                display: 'flex',
                justifyContent: 'space-between',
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
              }}
            >
              <Box sx={{ flex: 1 }}>
                <Box>
                  <Typography variant="h4" sx={{ fontSize: '18px', color: 'text.primary', marginBottom: '5px' }}>{course.title}</Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '14px', marginBottom: '10px' }}>{course.description}</Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: '15px', alignItems: 'center', flexWrap: 'wrap' }}>
                  <Typography variant="caption" sx={{ fontSize: '12px', color: 'text.secondary' }}>Instructor: {course.instructor}</Typography>
                  <Typography variant="caption" sx={{ fontSize: '12px', color: 'text.secondary' }}>Level: {course.level}</Typography>
                  <Typography variant="caption" sx={{ fontSize: '12px', color: 'text.secondary' }}>Category: {course.category}</Typography>
                </Box>
              </Box>
              <Box sx={{ display: 'flex', gap: '10px' }}>
                {isEnrolled(course.id) ? (
                  <Button
                    variant="outlined"
                    startIcon={<BookOpen size={16} />}
                    onClick={() => setSelectedCourse(course)}
                    sx={{
                      borderColor: 'primary.main',
                      color: 'primary.main',
                      textTransform: 'none',
                    }}
                  >
                    View Course
                  </Button>
                ) : (
                  <Button
                    variant="contained"
                    startIcon={<CheckCircle size={16} />}
                    onClick={() => handleEnrollToggle(course)}
                    sx={{
                      background: theme.palette.success.main,
                      '&:hover': {
                        background: theme.palette.success.dark,
                      },
                      textTransform: 'none',
                    }}
                  >
                    Enroll
                  </Button>
                )}
                <Button
                  variant="outlined"
                  color="error"
                  startIcon={<XCircle size={16} />}
                  onClick={() => handleEnrollToggle(course)}
                  sx={{
                    textTransform: 'none',
                    display: isEnrolled(course.id) ? 'flex' : 'none', // Only show unenroll if enrolled
                  }}
                >
                  Unenroll
                </Button>
              </Box>
            </Box>
          ))
        ) : (
          <Typography sx={{ padding: '10px', color: 'text.secondary' }}>No courses found.</Typography>
        )}
      </Box>
    </Box>
  );
};

export default StudentCourseDiscovery;
