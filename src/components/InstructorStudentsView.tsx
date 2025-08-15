import React, { useState} from 'react';
import { User as UserType, Course, StudentCourseProgress } from '../types';
import { getCoursesByInstructor, mockUsers } from '../data/mockData';
import InstructorStudentProgressView from './InstructorStudentProgressView';
import DirectMessage from './DirectMessage';
import { Box, Typography, Button, useTheme } from '@mui/material';
import { Eye, MessageSquare } from 'lucide-react';

interface InstructorStudentsViewProps {
  instructorId: string;
  currentUser: UserType;
}

const InstructorStudentsView: React.FC<InstructorStudentsViewProps> = ({ instructorId, currentUser }) => {
  const [instructorCourses] = useState(getCoursesByInstructor(instructorId));
  const [selectedStudentProgress, setSelectedStudentProgress] = useState<{ student: UserType; course: Course; progress: StudentCourseProgress } | null>(null);
  const [messagingStudent, setMessagingStudent] = useState<UserType | null>(null);
  const theme = useTheme();

  

  const allStudentsInMyCourses = instructorCourses.flatMap(course => 
    course.studentProgress?.map(sp => ({ studentId: sp.studentId, courseId: course.id })) || []
  ).filter((value, index, self) => 
    self.findIndex(v => v.studentId === value.studentId) === index
  ).map(item => mockUsers.find(u => u.id === item.studentId) as UserType);

  const handleViewStudentProgress = (student: UserType, course: Course) => {
    const progress = course.studentProgress?.find(sp => sp.studentId === student.id);
    if (progress) {
      setSelectedStudentProgress({ student, course, progress });
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <Typography variant="h2" sx={{ fontSize: '24px', color: 'text.primary', marginBottom: '20px' }}>Students in My Courses</Typography>

      <Box sx={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)' }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {allStudentsInMyCourses.map(student => (
            <Box key={student.id}
              sx={{
                background: '#f9f9f9',
                padding: '15px',
                borderRadius: '10px',
                border: '1px solid',
                borderColor: 'grey.300',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                
                gap: { xs: '10px', sm: '0' },
              }}
            >
              <Box>
                <Typography variant="h4" sx={{ fontSize: '16px', color: 'text.primary' }}>{student.name}</Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>{student.email}</Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: '10px' }}>
                <Button
                  variant="outlined"
                  startIcon={<Eye size={16} />}
                  onClick={() => handleViewStudentProgress(student, instructorCourses.find(c => c.studentProgress?.some(sp => sp.studentId === student.id)) as Course)}
                  sx={{
                    borderColor: 'primary.main',
                    color: 'primary.main',
                    textTransform: 'none',
                  }}
                >
                  View Progress
                </Button>
                <Button
                  variant="contained"
                  startIcon={<MessageSquare size={16} />}
                  onClick={() => setMessagingStudent(student)}
                  sx={{
                    background: theme.palette.secondary.main,
                    '&:hover': {
                      background: theme.palette.secondary.dark,
                    },
                    textTransform: 'none',
                  }}
                >
                  Message
                </Button>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      {selectedStudentProgress && (
        <InstructorStudentProgressView
          student={selectedStudentProgress.student}
          course={selectedStudentProgress.course}
          studentProgress={selectedStudentProgress.progress}
          onClose={() => setSelectedStudentProgress(null)}
        />
      )}

      {messagingStudent && (
        <DirectMessage 
          currentUser={currentUser}
          recipient={messagingStudent}
          onClose={() => setMessagingStudent(null)}
        />
      )}
    </Box>
  );
};

export default InstructorStudentsView;