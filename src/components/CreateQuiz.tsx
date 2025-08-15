import React, { useState } from 'react';
import { Plus, Trash2, CheckCircle, Eye, X } from 'lucide-react';
import { addQuiz, getCoursesByInstructor, mockQuizzes, getSubmissionsByQuiz, gradeSubmission, mockUsers } from '../data/mockData';
import { Quiz, Question, Submission } from '../types';
import { Box, Typography, TextField, Button, FormControl, InputLabel, Select, MenuItem, IconButton, Dialog, DialogTitle, DialogContent, RadioGroup, FormControlLabel, Radio, useTheme } from '@mui/material';
import { SelectChangeEvent } from '@mui/material';

interface CreateQuizProps {
  instructorId: string;
}

const CreateQuiz: React.FC<CreateQuizProps> = ({ instructorId }) => {
  const instructorCourses = getCoursesByInstructor(instructorId);
  const [quizData, setQuizData] = useState<Partial<Quiz>>({
    title: '',
    description: '',
    courseId: '',
    maxScore: 50,
    duration: 30,
    status: 'draft',
    questions: [],
  });
  const [currentQuestion, setCurrentQuestion] = useState<Partial<Question>>({
    text: '',
    type: 'multiple-choice',
    options: ['', ''],
    correctAnswer: '',
  });
  const [selectedQuizForGrading, setSelectedQuizForGrading] = useState<Quiz | null>(null);
  const [selectedSubmissionForGrading, setSelectedSubmissionForGrading] = useState<Submission | null>(null);
  const [gradeForm, setGradeForm] = useState({ score: '', feedback: '', });
  const theme = useTheme();

  const myQuizzes = mockQuizzes.filter(quiz => instructorCourses.some(course => course.id === quiz.courseId));

  const handleQuizChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | SelectChangeEvent<string>) => {
    setQuizData({ ...quizData, [e.target.name]: e.target.value });
  };

  const handleQuestionChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | SelectChangeEvent<string>) => {
    setCurrentQuestion({ ...currentQuestion, [e.target.name]: e.target.value });
  };

  const handleOptionChange = (index: number, value: string) => {
    const newOptions = [...(currentQuestion.options || [])];
    newOptions[index] = value;
    setCurrentQuestion({ ...currentQuestion, options: newOptions });
  };

  const addOption = () => {
    setCurrentQuestion({ ...currentQuestion, options: [...(currentQuestion.options || []), ''] });
  };

  const removeOption = (index: number) => {
    const newOptions = (currentQuestion.options || []).filter((_, i) => i !== index);
    setCurrentQuestion({ ...currentQuestion, options: newOptions });
  };

  const addQuestion = () => {
    if (!currentQuestion.text || !currentQuestion.correctAnswer) {
      alert('Please fill in question text and correct answer.');
      return;
    }
    if (currentQuestion.type === 'multiple-choice' && (currentQuestion.options?.length || 0) < 2) {
      alert('Multiple-choice questions need at least two options.');
      return;
    }

    setQuizData({
      ...quizData,
      questions: [...(quizData.questions || []), { 
        ...currentQuestion, 
        id: `Q${Date.now()}`, 
        text: currentQuestion.text || '', 
        type: currentQuestion.type || 'multiple-choice',
        correctAnswer: currentQuestion.correctAnswer || '', // Ensure it's not undefined
      }],
    });
    setCurrentQuestion({ text: '', type: 'multiple-choice', options: ['', ''], correctAnswer: '', });
  };

  const removeQuestion = (index: number) => {
    const newQuestions = (quizData.questions || []).filter((_, i) => i !== index);
    setQuizData({ ...quizData, questions: newQuestions });
  };

  const handleSubmitQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quizData.title || !quizData.courseId || (quizData.questions || []).length === 0) {
      alert('Please fill in quiz title, select a course, and add at least one question.');
      return;
    }

    const newQuiz: Quiz = {
      id: `Q${Date.now()}`,
      title: quizData.title,
      description: quizData.description || '',
      courseId: quizData.courseId,
      maxScore: quizData.maxScore || 50,
      duration: quizData.duration || 30,
      status: quizData.status || 'draft',
      questions: quizData.questions || [],
    };

    addQuiz(newQuiz);
    alert('Quiz created successfully!');
    setQuizData({
      title: '',
      description: '',
      courseId: '',
      maxScore: 50,
      duration: 30,
      status: 'draft',
      questions: [],
    });
  };

  /*
  const handleGradeSubmission = () => {
    if (!selectedSubmissionForGrading || !selectedQuizForGrading) return;

    const score = parseInt(gradeForm.score);
    if (isNaN(score) || score < 0 || score > selectedQuizForGrading.maxScore) {
      alert(`Please enter a valid score between 0 and ${selectedQuizForGrading.maxScore}`);
      return;
    }

    gradeSubmission(selectedSubmissionForGrading.id, score, gradeForm.feedback, instructorId);
    alert('Submission graded successfully!');
    setSelectedSubmissionForGrading(null);
    setGradeForm({ score: '', feedback: '' });
  };
  */

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <Typography variant="h2" sx={{ fontSize: '24px', color: 'text.primary' }}>Create New Quiz</Typography>
      <Box component="form" onSubmit={handleSubmitQuiz} sx={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <TextField
          fullWidth
          label="Quiz Title"
          name="title"
          value={quizData.title || ''}
          onChange={handleQuizChange}
          required
        />
        <TextField
          fullWidth
          label="Description"
          name="description"
          value={quizData.description || ''}
          onChange={handleQuizChange}
          multiline
          rows={2}
        />
        <FormControl fullWidth required>
          <InputLabel>Course</InputLabel>
          <Select
            name="courseId"
            value={quizData.courseId || ''}
            onChange={handleQuizChange}
            label="Course"
          >
            <MenuItem value="">Select a Course</MenuItem>
            {instructorCourses.map(course => (
              <MenuItem key={course.id} value={course.id}>
                {course.title}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <Box sx={{ display: 'flex', gap: '20px', flexDirection: { xs: 'column', sm: 'row' } }}>
          <TextField
            fullWidth
            label="Max Score"
            type="number"
            name="maxScore"
            value={quizData.maxScore || 50}
            onChange={handleQuizChange}
            inputProps={{ min: 1 }}
            required
          />
          <TextField
            fullWidth
            label="Duration (minutes)"
            type="number"
            name="duration"
            value={quizData.duration || 30}
            onChange={handleQuizChange}
            inputProps={{ min: 1 }}
            required
          />
        </Box>
        <FormControl fullWidth required>
          <InputLabel>Status</InputLabel>
          <Select
            name="status"
            value={quizData.status || 'draft'}
            onChange={handleQuizChange}
            label="Status"
          >
            <MenuItem value="draft">Draft</MenuItem>
            <MenuItem value="published">Published</MenuItem>
            <MenuItem value="archived">Archived</MenuItem>
          </Select>
        </FormControl>

        <Typography variant="h3" sx={{ fontSize: '20px', color: 'text.primary', marginTop: '10px' }}>Questions</Typography>
        {(quizData.questions || []).map((q, index) => (
          <Box key={index} sx={{ border: '1px solid #e0e0e0', borderRadius: '8px', padding: '15px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="h5">Question {index + 1}: {q.text}</Typography>
              <IconButton onClick={() => removeQuestion(index)} color="error">
                <Trash2 size={20} />
              </IconButton>
            </Box>
            {q.type === 'multiple-choice' && (
              <Box>
                <Typography variant="subtitle1">Options:</Typography>
                {(q.options || []).map((opt, optIndex) => (
                  <Typography key={optIndex} variant="body2">- {opt}</Typography>
                ))}
              </Box>
            )}
            <Typography variant="subtitle1">Correct Answer: {Array.isArray(q.correctAnswer) ? q.correctAnswer.join(', ') : q.correctAnswer}</Typography>
          </Box>
        ))}

        <Box sx={{ border: '1px solid #e0e0e0', borderRadius: '8px', padding: '15px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <Typography variant="h4" sx={{ fontSize: '18px', color: 'text.primary' }}>Add New Question</Typography>
          <TextField
            fullWidth
            label="Question Text"
            name="text"
            value={currentQuestion.text || ''}
            onChange={handleQuestionChange}
            multiline
            rows={2}
            required
          />
          <FormControl fullWidth>
            <InputLabel>Question Type</InputLabel>
            <Select
              name="type"
              value={currentQuestion.type || 'multiple-choice'}
              onChange={handleQuestionChange}
              label="Question Type"
            >
              <MenuItem value="multiple-choice">Multiple Choice</MenuItem>
              <MenuItem value="true-false">True/False</MenuItem>
              <MenuItem value="short-answer">Short Answer</MenuItem>
            </Select>
          </FormControl>

          {currentQuestion.type === 'multiple-choice' && (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <Typography variant="subtitle1">Options:</Typography>
              {(currentQuestion.options || []).map((opt, optIndex) => (
                <Box key={optIndex} sx={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <TextField
                    fullWidth
                    size="small"
                    label={`Option ${optIndex + 1}`}
                    value={opt}
                    onChange={(e) => handleOptionChange(optIndex, e.target.value)}
                    required
                  />
                  {(currentQuestion.options || []).length > 2 && (
                    <IconButton onClick={() => removeOption(optIndex)} color="error">
                      <Trash2 size={16} />
                    </IconButton>
                  )}
                </Box>
              ))}
              <Button variant="outlined" onClick={addOption} startIcon={<Plus size={16} />}>
                Add Option
              </Button>
              <FormControl component="fieldset" sx={{ marginTop: '10px' }}>
                <Typography variant="subtitle1">Correct Answer:</Typography>
                <RadioGroup
                  name="correctAnswer"
                  value={currentQuestion.correctAnswer}
                  onChange={handleQuestionChange}
                >
                  {(currentQuestion.options || []).map((opt, optIndex) => (
                    <FormControlLabel key={optIndex} value={opt} control={<Radio />} label={opt} />
                  ))}
                </RadioGroup>
              </FormControl>
            </Box>
          )}

          {currentQuestion.type === 'true-false' && (
            <FormControl component="fieldset">
              <Typography variant="subtitle1">Correct Answer:</Typography>
              <RadioGroup
                name="correctAnswer"
                value={currentQuestion.correctAnswer}
                onChange={handleQuestionChange}
              >
                <FormControlLabel value="True" control={<Radio />} label="True" />
                <FormControlLabel value="False" control={<Radio />} label="False" />
              </RadioGroup>
            </FormControl>
          )}

          {currentQuestion.type === 'short-answer' && (
            <TextField
              fullWidth
              label="Correct Answer (Optional)"
              name="correctAnswer"
              value={currentQuestion.correctAnswer || ''}
              onChange={handleQuestionChange}
            />
          )}
          <Button variant="contained" onClick={addQuestion} startIcon={<Plus size={20} />} sx={{ alignSelf: 'flex-end' }}>
            Add Question to Quiz
          </Button>
        </Box>

        <Button type="submit" variant="contained" color="primary" sx={{ alignSelf: 'flex-end', padding: '10px 20px' }}>
          Create Quiz
        </Button>
      </Box>

      <Box sx={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)' }}>
        <Typography variant="h3" sx={{ fontSize: '20px', color: 'text.primary', marginBottom: '20px' }}>My Quizzes</Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {myQuizzes.length > 0 ? (
            myQuizzes.map(quiz => {
              const submissions = getSubmissionsByQuiz(quiz.id);
              const pending = submissions.filter(s => s.status === 'submitted').length;
              return (
                <Box key={quiz.id}
                  sx={{
                    background: '#f9f9f9',
                    padding: '15px',
                    borderRadius: '10px',
                    border: '1px solid',
                    borderColor: 'grey.300',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexDirection: { xs: 'column', sm: 'row' },
                    gap: { xs: '10px', sm: '0' },
                  }}
                >
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="h4" sx={{ fontSize: '16px', color: 'text.primary' }}>{quiz.title}</Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>Course: {instructorCourses.find(c => c.id === quiz.courseId)?.title}</Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>Duration: {quiz.duration} mins</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <Typography variant="caption" sx={{ fontSize: '12px', color: 'text.secondary' }}>Status: {quiz.status}</Typography>
                    {pending > 0 && (
                      <Typography variant="caption" sx={{ background: theme.palette.warning.light, color: theme.palette.warning.contrastText, padding: '4px 8px', borderRadius: '4px' }}>
                        Pending Grades: {pending}
                      </Typography>
                    )}
                    <Button
                      variant="outlined"
                      startIcon={<Eye size={16} />}
                      onClick={() => setSelectedQuizForGrading(quiz)}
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
            <Typography sx={{ padding: '10px', color: 'text.secondary' }}>No quizzes created yet.</Typography>
          )}
        </Box>
      </Box>

      <Dialog open={Boolean(selectedQuizForGrading && !selectedSubmissionForGrading)} onClose={() => setSelectedQuizForGrading(null)} maxWidth="md" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h3" sx={{ fontSize: '20px', color: 'text.primary' }}>Submissions for: {selectedQuizForGrading?.title}</Typography>
            <IconButton onClick={() => setSelectedQuizForGrading(null)}>
              <X />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent dividers>
          {getSubmissionsByQuiz(selectedQuizForGrading?.id || '').length > 0 ? (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {getSubmissionsByQuiz(selectedQuizForGrading?.id || '').map(submission => {
                const student = mockUsers.find(u => u.id === submission.studentId);
                return (
                 <Box key={submission.id} sx={{ border: '1px solid #e0e0e0', borderRadius: '8px', padding: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexDirection: { xs: 'column', sm: 'row' }, gap: { xs: '10px', sm: '0' } }}>
                   <Box>
                     <Typography variant="h4" sx={{ fontSize: '16px', color: 'text.primary' }}>{student?.name}</Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary' }}>Submitted: {new Date(submission.submissionDate).toLocaleString()}</Typography>
                      <Typography variant="caption" sx={{ background: submission.status === 'graded' ? theme.palette.success.light : theme.palette.info.light, color: submission.status === 'graded' ? theme.palette.success.contrastText : theme.palette.info.contrastText, padding: '4px 8px', borderRadius: '4px' }}>{submission.status}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                      {submission.score !== null && (
                        <Typography variant="body1" sx={{ fontWeight: 'bold' }}>Score: {submission.score}/{selectedQuizForGrading?.maxScore}</Typography>
                      )}
                      <Button
                        variant="outlined"
                        startIcon={<Eye size={16} />}
                        onClick={() => setSelectedSubmissionForGrading(submission)}
                        sx={{
                          borderColor: 'primary.main',
                          color: 'primary.main',
                          textTransform: 'none',
                        }}
                      >
                        {submission.status === 'graded' ? 'View Details' : 'Grade'}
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

      <Dialog open={Boolean(selectedSubmissionForGrading)} onClose={() => setSelectedSubmissionForGrading(null)} maxWidth="md" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h3" sx={{ fontSize: '20px', color: 'text.primary' }}>Grade Submission: {mockUsers.find(u => u.id === selectedSubmissionForGrading?.studentId)?.name} - {selectedQuizForGrading?.title}</Typography>
            <IconButton onClick={() => setSelectedSubmissionForGrading(null)}>
              <X />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent dividers>
          <Typography variant="body1"><strong>Student:</strong> {mockUsers.find(u => u.id === selectedSubmissionForGrading?.studentId)?.name} ({mockUsers.find(u => u.id === selectedSubmissionForGrading?.studentId)?.email})</Typography>
          <Typography variant="body1"><strong>Submitted On:</strong> {new Date(selectedSubmissionForGrading?.submissionDate || '').toLocaleString()}</Typography>
          <Typography variant="body1"><strong>Max Score:</strong> {selectedQuizForGrading?.maxScore}</Typography>

          <Typography variant="h4" sx={{ fontSize: '18px', color: 'text.primary', marginTop: '20px' }}>Student's Answers:</Typography>
          <Box sx={{ border: '1px solid #e0e0e0', borderRadius: '8px', padding: '15px', background: '#f9f9f9', marginTop: '10px' }}>
            {selectedQuizForGrading?.questions.map((question: Question, index: number) => (
              <Box key={question.id} sx={{ marginBottom: '10px' }}>
                <Typography variant="body2"><strong>Q{index + 1}:</strong> {question.text}</Typography>
                <Typography variant="body2"><strong>Your Answer:</strong> 
                  {Array.isArray(selectedSubmissionForGrading?.answer) ? 
                    selectedSubmissionForGrading?.answer[index] : 
                    selectedSubmissionForGrading?.answer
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

          {selectedSubmissionForGrading?.status === 'graded' ? (
            <Box sx={{ marginTop: '20px' }}>
              <Typography variant="h4" sx={{ fontSize: '18px', color: 'text.primary' }}>Grade: {selectedSubmissionForGrading.score} / {selectedQuizForGrading?.maxScore}</Typography>
              <Typography variant="body1"><strong>Feedback:</strong> {selectedSubmissionForGrading.feedback}</Typography>
            </Box>
          ) : (
            <Box sx={{ marginTop: '20px' }}>
              <Typography variant="h4" sx={{ fontSize: '18px', color: 'text.primary' }}>Enter Grade:</Typography>
              <TextField
                fullWidth
                label={`Score (out of ${selectedQuizForGrading?.maxScore})`}
                type="number"
                name="score"
                value={gradeForm.score}
                onChange={(e) => setGradeForm({ ...gradeForm, score: e.target.value })}
                inputProps={{ min: 0, max: selectedQuizForGrading?.maxScore }}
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
                onClick={() => {
                  if (selectedSubmissionForGrading && selectedQuizForGrading) {
                    gradeSubmission(selectedSubmissionForGrading.id, parseInt(gradeForm.score), gradeForm.feedback, instructorId);
                    setSelectedSubmissionForGrading(null);
                    setSelectedQuizForGrading(null);
                  }
                }}
                sx={{ marginTop: '20px', background: theme.palette.success.main, '&:hover': { background: theme.palette.success.dark } }}
              >
                Submit Grade
              </Button>
            </Box>
          )}
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default CreateQuiz;
