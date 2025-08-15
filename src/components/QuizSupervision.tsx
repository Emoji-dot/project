import React, { useState } from 'react';
import { Search, Eye, CheckCircle, X } from 'lucide-react';
import { mockQuizzes, mockSubmissions, getSubmissionsByQuiz, getStudentById, getGradeBySubmissionId, getQuizById, mockUsers, gradeSubmission } from '../data/mockData';
import { Quiz, Submission, Question } from '../types';
import { Box, Typography, TextField, Button, IconButton, Dialog, DialogTitle, DialogContent, useTheme } from '@mui/material';

interface QuizSupervisionProps {}

const QuizSupervision: React.FC<QuizSupervisionProps> = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedQuiz, setSelectedQuiz] = useState<Quiz | null>(null);
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  const [gradeForm, setGradeForm] = useState({ score: '', feedback: '' });
  const theme = useTheme();

  const filteredQuizzes = mockQuizzes.filter(quiz =>
    quiz.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const submissionsForSelectedQuiz = selectedQuiz ? getSubmissionsByQuiz(selectedQuiz.id) : [];

  

  const handleSubmitGrade = (submission: Submission) => {
    const score = parseInt(gradeForm.score);
    if (isNaN(score) || score < 0 || score > (selectedQuiz?.maxScore || 100)) {
      alert(`Please enter a valid score between 0 and ${selectedQuiz?.maxScore || 100}`);
      return;
    }

    gradeSubmission(submission.id, score, gradeForm.feedback, '2'); // Assuming grader ID is 2 (Sarah Teacher)

    const submissionIndex = mockSubmissions.findIndex(s => s.id === submission.id);
    if (submissionIndex !== -1) {
      mockSubmissions[submissionIndex].score = score;
      mockSubmissions[submissionIndex].status = 'graded';
    }

    alert('Submission graded successfully!');
    setSelectedSubmission(null);
    setGradeForm({ score: '', feedback: '' });
  };

  function SubmissionDetailModal() {
    if (!selectedSubmission) return null;

    const student = getStudentById(selectedSubmission.studentId);
    const quiz = getQuizById(selectedSubmission.quizId || '');
    const currentGrade = getGradeBySubmissionId(selectedSubmission.id);

    return (
      <Dialog open={Boolean(selectedSubmission)} onClose={() => setSelectedSubmission(null)} maxWidth="md" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h3" sx={{ fontSize: '20px', color: 'text.primary' }}>Submission Details for {quiz?.title}</Typography>
            <IconButton onClick={() => setSelectedSubmission(null)}>
              <X />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent dividers>
          <Typography variant="body1"><strong>Student:</strong> {student?.name} ({student?.email})</Typography>
          <Typography variant="body1"><strong>Submitted On:</strong> {new Date(selectedSubmission.submissionDate).toLocaleString()}</Typography>
          <Typography variant="body1"><strong>Status:</strong> {selectedSubmission.status}</Typography>
          <Typography variant="body1"><strong>Max Score:</strong> {quiz?.maxScore}</Typography>

          <Typography variant="h4" sx={{ fontSize: '18px', color: 'text.primary', marginTop: '20px' }}>Student's Answers:</Typography>
          <Box sx={{ border: '1px solid #e0e0e0', borderRadius: '8px', padding: '15px', background: '#f9f9f9', marginTop: '10px' }}>
            {quiz?.questions.map((question: Question, index: number) => (
              <Box key={question.id} sx={{ marginBottom: '10px' }}>
                <Typography variant="body2"><strong>Q{index + 1}:</strong> {question.text}</Typography>
                <Typography variant="body2"><strong>Your Answer:</strong> 
                  {Array.isArray(selectedSubmission.answer) ? 
                    selectedSubmission.answer[index] : 
                    selectedSubmission.answer
                  }
                </Typography>
                <Typography variant="body2"><strong>Correct Answer:</strong> 
                  {Array.isArray(question.correctAnswer) ? 
                    question.correctAnswer.join(', ') : 
                    question.correctAnswer
                  }
                </Typography>
              </Box>
            ))}
          </Box>

          {selectedSubmission.status === 'graded' && currentGrade ? (
            <Box sx={{ marginTop: '20px' }}>
              <Typography variant="h4" sx={{ fontSize: '18px', color: 'text.primary' }}>Grade: {currentGrade.score} / {quiz?.maxScore}</Typography>
              <Typography variant="body1"><strong>Feedback:</strong> {currentGrade.feedback}</Typography>
              <Typography variant="body1"><strong>Graded By:</strong> {mockUsers.find(u => u.id === currentGrade.graderId)?.name}</Typography>
              <Typography variant="body1"><strong>Graded On:</strong> {new Date(currentGrade.gradeDate).toLocaleString()}</Typography>
            </Box>
          ) : (
            <Box sx={{ marginTop: '20px' }}>
              <Typography variant="h4" sx={{ fontSize: '18px', color: 'text.primary' }}>Enter Grade:</Typography>
              <TextField
                fullWidth
                label={`Score (out of ${selectedQuiz?.maxScore})`}
                type="number"
                name="score"
                value={gradeForm.score}
                onChange={(e) => setGradeForm({ ...gradeForm, score: e.target.value })}
                inputProps={{ min: 0, max: selectedQuiz?.maxScore }}
                sx={{ marginTop: '10px' }}
                required
              />
              <TextField
                fullWidth
                label="Feedback"
                name="feedback"
                value={gradeForm.feedback}
                onChange={(e) => setGradeForm({ ...gradeForm, feedback: e.target.value })}
                multiline
                rows={4}
                sx={{ marginTop: '15px' }}
              />
              <Button
                variant="contained"
                startIcon={<CheckCircle size={16} />}
                onClick={() => handleSubmitGrade(selectedSubmission)}
                sx={{ marginTop: '20px', background: theme.palette.success.main, '&:hover': { background: theme.palette.success.dark } }}
              >
                Submit Grade
              </Button>
            </Box>
          )}
        </DialogContent>
      </Dialog>
    );
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <Typography variant="h2" sx={{ fontSize: '24px', color: 'text.primary' }}>Quiz Supervision</Typography>

      <Box sx={{ display: 'flex', gap: '15px', marginBottom: '20px', flexDirection: { xs: 'column', sm: 'row' } }}>
        <TextField
          fullWidth
          label="Search quizzes..."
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
        {filteredQuizzes.length > 0 ? (
          filteredQuizzes.map((quiz) => {
            const submissions = getSubmissionsByQuiz(quiz.id);
            const gradedSubmissions = submissions.filter(s => s.status === 'graded').length;
            const pendingSubmissions = submissions.filter(s => s.status === 'submitted').length;

            return (
              <Box key={quiz.id}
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
                  flexDirection: { xs: 'column', sm: 'row' },
                  alignItem: { xs: 'flex-start', sm: 'center' },
                  gap: { xs: '15px', sm: '0' },
                }}
              >
                <Box sx={{ flex: 1 }}>
                  <Box>
                    <Typography variant="h4" sx={{ fontSize: '16px', color: 'text.primary', marginBottom: '5px' }}>{quiz.title}</Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>Course: {mockQuizzes.find(q => q.id === quiz.id)?.title}</Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>Duration: {quiz.duration} mins</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', gap: '15px', alignItems: 'center', flexWrap: 'wrap' }}>
                    <Typography variant="caption" sx={{ fontSize: '12px', color: 'text.secondary' }}>Max Score: {quiz.maxScore}</Typography>
                    <Typography variant="caption" sx={{ fontSize: '12px', color: 'text.secondary' }}>Submissions: {submissions.length}</Typography>
                    <Typography variant="caption" sx={{ background: theme.palette.success.light, color: theme.palette.success.contrastText, padding: '4px 8px', borderRadius: '4px' }}>Graded: {gradedSubmissions}</Typography>
                    <Typography variant="caption" sx={{ background: theme.palette.warning.light, color: theme.palette.warning.contrastText, padding: '4px 8px', borderRadius: '4px' }}>Pending: {pendingSubmissions}</Typography>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', gap: '10px' }}>
                  <Button
                    variant="outlined"
                    startIcon={<Eye size={16} />}
                    onClick={() => setSelectedQuiz(quiz)}
                    sx={{
                      borderColor: 'primary.main',
                      color: 'primary.main',
                      textTransform: 'none',
                    }}
                  >
                    View Submissions
                  </Button>
                </Box>
              </Box>
            );
          })
        ) : (
          <Typography sx={{ padding: '10px', color: 'text.secondary' }}>No quizzes found.</Typography>
        )}
      </Box>

      <Dialog open={Boolean(selectedQuiz && !selectedSubmission)} onClose={() => setSelectedQuiz(null)} maxWidth="md" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h3" sx={{ fontSize: '20px', color: 'text.primary' }}>Submissions for: {selectedQuiz?.title}</Typography>
            <IconButton onClick={() => setSelectedQuiz(null)}>
              <X />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent dividers>
          {submissionsForSelectedQuiz.length > 0 ? (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {submissionsForSelectedQuiz.map(submission => {
                const student = getStudentById(submission.studentId);
                const grade = getGradeBySubmissionId(submission.id);
                return (
                  <Box key={submission.id} sx={{ border: '1px solid #e0e0e0', borderRadius: '8px', padding: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexDirection: { xs: 'column', sm: 'row' }, align: { xs: 'flex-start', sm: 'center' }, gap: { xs: '10px', sm: '0' } }}>
                    <Box>
                      <Typography variant="h4" sx={{ fontSize: '16px', color: 'text.primary' }}>{student?.name}</Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary' }}>Submitted: {new Date(submission.submissionDate).toLocaleString()}</Typography>
                      <Typography variant="caption" sx={{ background: submission.status === 'graded' ? theme.palette.success.light : theme.palette.info.light, color: submission.status === 'graded' ? theme.palette.success.contrastText : theme.palette.info.contrastText, padding: '4px 8px', borderRadius: '4px' }}>{submission.status}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                      {submission.status === 'graded' && grade && (
                        <Typography variant="body1" sx={{ fontWeight: 'bold' }}>Score: {grade.score}/{selectedQuiz?.maxScore}</Typography>
                      )}
                      <Button
                        variant="outlined"
                        startIcon={<Eye size={16} />}
                        onClick={() => setSelectedSubmission(submission)}
                        sx={{
                          borderColor: 'primary.main',
                          color: 'primary.main',
                          textTransform: 'none',
                        }}
                      >
                        View Details
                      </Button>
                    </Box>
                  </Box>
                );
              })}
            </Box>
          ) : (
            <Typography>No submissions for this quiz yet.</Typography>
          )}
        </DialogContent>
      </Dialog>

      <SubmissionDetailModal />
    </Box>
  );
};

export default QuizSupervision;
