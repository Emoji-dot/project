import React from 'react';
import { User as UserType, Course, StudentCourseProgress } from '../types';
import { getAssignmentById, getQuizById } from '../data/mockData';
import { Box, Typography, IconButton, LinearProgress, List, ListItem, ListItemText } from '@mui/material';
import { XCircle } from 'lucide-react';

interface InstructorStudentProgressViewProps {
  student: UserType;
  course: Course;
  studentProgress: StudentCourseProgress;
  onClose: () => void;
}

const InstructorStudentProgressView: React.FC<InstructorStudentProgressViewProps> = ({
  student,
  course,
  studentProgress,
  onClose,
}) => {
  const calculateOverallProgress = () => {
    if (!studentProgress.totalModules) return 0;
    return (((studentProgress.completedModules?.length || 0) / (studentProgress.totalModules || 1)) * 100);
  };

  return (
    <Box sx={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0, 0, 0, 0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px' }}>
      <Box sx={{ background: 'white', borderRadius: '16px', maxWidth: '600px', width: '100%', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 25px', borderBottom: '1px solid #e1e5e9' }}>
          <Typography variant="h3" sx={{ fontSize: '20px', color: 'text.primary' }}>{student.name}'s Progress in {course.title}</Typography>
          <IconButton onClick={onClose} sx={{ background: 'none', border: 'none', cursor: 'pointer', color: 'text.secondary', padding: '5px', borderRadius: '50%', transition: 'background-color 0.3s ease', '&:hover': { background: '#f0f0f0' } }}>
            <XCircle size={20} />
          </IconButton>
        </Box>
        <Box sx={{ padding: '25px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <Typography variant="body1"><strong>Overall Course Progress:</strong> {calculateOverallProgress().toFixed(2)}%</Typography>
            <LinearProgress variant="determinate" value={calculateOverallProgress()} sx={{ height: '10px', borderRadius: '5px' }} />
            <Typography variant="body2"><strong>Modules Completed:</strong> {studentProgress.completedModules} / {studentProgress.totalModules}</Typography>
          </Box>

          <Typography variant="h4" sx={{ fontSize: '18px', color: 'text.primary' }}>Assignment Scores</Typography>
          {studentProgress.assignmentScores && studentProgress.assignmentScores.length > 0 ? (
            <List>
              {studentProgress.assignmentScores.map((item: { assignmentId: string; score: number | null }, index: number) => {
                const assignment = getAssignmentById(item.assignmentId);
                return (
                  <ListItem key={index} sx={{ border: '1px solid #e0e0e0', borderRadius: '8px', marginBottom: '10px' }}>
                    <ListItemText
                      primary={<Typography variant="body1"><strong>{assignment?.title || 'Unknown Assignment'}:</strong> {item.score !== null ? `${item.score} / ${assignment?.maxScore || '--'}` : 'Not Graded'}</Typography>}
                    />
                  </ListItem>
                );
              })}
            </List>
          ) : (
            <Typography>No assignment scores recorded.</Typography>
          )}

          <Typography variant="h4" sx={{ fontSize: '18px', color: 'text.primary' }}>Quiz Scores</Typography>
          {studentProgress.quizScores && studentProgress.quizScores.length > 0 ? (
            <List>
              {studentProgress.quizScores.map((item: { quizId: string; score: number | null }, index: number) => {
                const quiz = getQuizById(item.quizId);
                return (
                  <ListItem key={index} sx={{ border: '1px solid #e0e0e0', borderRadius: '8px', marginBottom: '10px' }}>
                    <ListItemText
                      primary={<Typography variant="body1"><strong>{quiz?.title || 'Unknown Quiz'}:</strong> {item.score !== null ? `${item.score} / ${quiz?.maxScore || '--'}` : 'Not Graded'}</Typography>}
                    />
                  </ListItem>
                );
              })}
            </List>
          ) : (
            <Typography>No quiz scores recorded.</Typography>
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default InstructorStudentProgressView;
