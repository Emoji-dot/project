import React, { useState } from 'react';
import { Course, User, Quiz } from '../types';
import { BookOpen, CheckSquare, FileText, Percent, Bookmark, Award } from 'lucide-react';
import DirectMessage from './DirectMessage';
import { mockUsers, mockSubmissions, mockGrades } from '../data/mockData';
import { Box, Typography, Button, Tabs, Tab, LinearProgress, TextField, useTheme } from '@mui/material';

interface StudentCourseConsumptionProps {
  course: Course;
  currentUser: User;
  onBack: () => void;
}

const StudentCourseConsumption: React.FC<StudentCourseConsumptionProps> = ({ course, currentUser, onBack }) => {
  const [activeTab, setActiveTab] = useState(0); // Use index for Material-UI Tabs
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [showDirectMessage, setShowDirectMessage] = useState(false);
  const theme = useTheme();

  const studentProgress = course.studentProgress?.find(p => p.studentId === currentUser.id);
  const progressPercentage = studentProgress
    ? (studentProgress.completedModules.length / studentProgress.totalModules) * 100
    : 0;

  const instructor = mockUsers.find(u => u.id === course.instructorId);

  const handleNoteChange = (moduleId: string, text: string) => {
    setNotes(prev => ({ ...prev, [moduleId]: text }));
  };

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  const renderMaterials = () => {
    const enrollment = currentUser.enrolledCourses?.find(c => c.courseId === course.id);
    if (!enrollment) {
      return <Typography>You are not enrolled in this course.</Typography>;
    }

    const enrollmentDate = new Date(enrollment.enrollmentDate);

    const handleMarkAsComplete = (moduleId: string) => {
      const studentProgress = course.studentProgress?.find(p => p.studentId === currentUser.id);
      if (studentProgress && !studentProgress.completedModules.includes(moduleId)) {
        studentProgress.completedModules.push(moduleId);
        // In a real app, you would save this change to the backend
        setNotes(prev => ({ ...prev })); // Trigger re-render
      }
    };

    let lastModuleCompleted = true;

    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {course.modules?.map((module, _) => {
          const releaseDate = new Date(enrollmentDate);
          releaseDate.setDate(releaseDate.getDate() + (module.daysAfterEnrollment || 0));
          const isAvailableByDate = new Date() >= releaseDate;
          const isCompleted = studentProgress?.completedModules.includes(module.id);
          const isUnlocked = lastModuleCompleted && isAvailableByDate;
          if (!isCompleted) {
            lastModuleCompleted = false;
          }

          return (
            <Box key={module.id} sx={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)', opacity: isUnlocked ? 1 : 0.5 }}>
              <Typography variant="h4" sx={{ fontSize: '18px', color: 'text.primary', marginBottom: '10px' }}>{module.title}</Typography>
              {!isUnlocked && (
                <Typography variant="body2" color="error" sx={{ marginBottom: '10px' }}>This module is locked.</Typography>
              )}
              {isUnlocked && (
                <>
                  {module.contentType === 'image' && module.contentUrl && (
                    <Box component="a" href={module.contentUrl} target="_blank" rel="noopener noreferrer" sx={{ display: 'block', marginBottom: '15px' }}>
                      <img src={module.contentUrl} alt={module.title} style={{ maxWidth: '100%', height: 'auto' }} />
                    </Box>
                  )}
                  {module.contentType === 'video' && module.contentUrl && (
                    <Box component="a" href={module.contentUrl} target="_blank" rel="noopener noreferrer" sx={{ display: 'block', marginBottom: '15px' }}>
                      <video controls style={{ maxWidth: '100%', height: 'auto' }}>
                        <source src={module.contentUrl} type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
                    </Box>
                  )}
                  {(module.contentType === 'pdf' || module.contentType === 'document') && module.contentUrl && (
                    <Button variant="outlined" startIcon={<FileText size={16} />} component="a" href={module.contentUrl} target="_blank" rel="noopener noreferrer" sx={{ marginBottom: '15px' }}>
                      {module.contentType === 'pdf' ? 'View PDF' : 'Download Document'}
                    </Button>
                  )}
                  {(!module.contentType || module.contentType === 'text') && module.content && (
                    <Typography variant="body1" sx={{ marginBottom: '15px' }}>{module.content}</Typography>
                  )}
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: '10px', background: '#f8f9fa', padding: '15px', borderRadius: '8px' }}>
                    <Bookmark size={16} color={theme.palette.primary.main} />
                    <TextField
                      fullWidth
                      multiline
                      rows={3}
                      placeholder="Your notes for this module..."
                      value={notes[module.id] || ''}
                      onChange={(e) => handleNoteChange(module.id, e.target.value)}
                      variant="standard"
                      sx={{ '& .MuiInputBase-root': { padding: 0 } }}
                    />
                  </Box>
                  {!isCompleted && (
                    <Button variant="contained" onClick={() => handleMarkAsComplete(module.id)} sx={{ marginTop: '15px', background: theme.palette.success.main, '&:hover': { background: theme.palette.success.dark } }}>
                      Mark as Complete
                    </Button>
                  )}
                  {isCompleted && (
                    <Typography variant="body2" color="success" sx={{ marginTop: '15px' }}>
                      <CheckSquare size={16} style={{ verticalAlign: 'middle', marginRight: '5px' }} /> Module Completed!
                    </Typography>
                  )}
                </>
              )}
            </Box>
          );
        })}
      </Box>
    );
  };

  const renderQuizzes = () => (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
      {(course.quizzes || [])?.map(quiz => (
        <Box key={quiz.id} sx={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h4" sx={{ fontSize: '18px', color: 'text.primary' }}>{quiz.title}</Typography>
          <Button variant="contained" sx={{ background: theme.palette.primary.main, '&:hover': { background: theme.palette.primary.dark } }}>Take Quiz</Button>
        </Box>
      ))}
    </Box>
  );

  const renderAssignments = () => (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
      {(course.assignments || [])?.map(assignment => (
        <Box key={assignment.id} sx={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <Typography variant="h4" sx={{ fontSize: '18px', color: 'text.primary' }}>{assignment.title}</Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>Due: {new Date(assignment.dueDate).toLocaleDateString()}</Typography>
          </Box>
          <Button variant="contained" sx={{ background: theme.palette.primary.main, '&:hover': { background: theme.palette.primary.dark } }}>Submit Assignment</Button>
        </Box>
      ))}
    </Box>
  );

  const renderGrades = () => {
    const submissions = mockSubmissions.filter(s => s.studentId === currentUser.id && (course.assignments?.some(a => a.id === s.assignmentId) || course.quizzes?.some(q => q.id === s.quizId)));
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {submissions.map(submission => {
          const grade = mockGrades.find(g => g.submissionId === submission.id);
          const itemTitle = submission.assignmentId 
            ? `Assignment: ${course.assignments?.find(a=>a.id === submission.assignmentId)?.title}` 
            : `Quiz: ${course.quizzes?.find((q: Quiz)=>q.id === submission.quizId)?.title}`;
          return (
            <Box key={submission.id} sx={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)' }}>
              <Typography variant="h4" sx={{ fontSize: '18px', color: 'text.primary' }}>{itemTitle}</Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>Status: {submission.status}</Typography>
              {grade ? (
                <Typography variant="body1" sx={{ fontWeight: 'bold', color: theme.palette.success.main }}>Score: {grade.score}</Typography>
              ) : (
                <Typography variant="body1" sx={{ color: theme.palette.warning.main }}>Not yet graded</Typography>
              )}
            </Box>
          );
        })}
      </Box>
    );
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <Typography variant="h2" sx={{ fontSize: '24px', color: 'text.primary' }}>{course.title}</Typography>
        <Button variant="outlined" onClick={onBack} sx={{ textTransform: 'none', borderColor: 'primary.main', color: 'primary.main' }}>
          Back to Courses
        </Button>
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'white', padding: '15px', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)' }}>
        <Percent size={20} color={theme.palette.primary.main} />
        <Typography variant="body1" sx={{ color: 'text.primary' }}>Progress: {progressPercentage.toFixed(0)}%</Typography>
        <LinearProgress variant="determinate" value={progressPercentage} sx={{ flexGrow: 1, height: '8px', borderRadius: '4px' }} />
      </Box>

      <Tabs value={activeTab} onChange={handleTabChange} aria-label="course consumption tabs" sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tab label="Materials" icon={<BookOpen size={16} />} iconPosition="start" />
        <Tab label="Quizzes" icon={<CheckSquare size={16} />} iconPosition="start" />
        <Tab label="Assignments" icon={<FileText size={16} />} iconPosition="start" />
        <Tab label="Grades" icon={<Award size={16} />} iconPosition="start" />
      </Tabs>

      <Box sx={{ padding: '20px 0' }}>
        {activeTab === 0 && renderMaterials()}
        {activeTab === 1 && renderQuizzes()}
        {activeTab === 2 && renderAssignments()}
        {activeTab === 3 && renderGrades()}
      </Box>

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

export default StudentCourseConsumption;
