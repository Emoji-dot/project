import React, { useState } from 'react';
import { Assignment, Submission } from '../types';
import { addAssignment, getCoursesByInstructor, mockAssignments, getSubmissionsByAssignment, gradeSubmission, mockUsers } from '../data/mockData';
import { Box, Typography, TextField, Button, FormControl, InputLabel, Select, MenuItem, IconButton, Dialog, DialogTitle, DialogContent, useTheme } from '@mui/material';
import { SelectChangeEvent } from '@mui/material';
import { Save, Eye, CheckCircle, X } from 'lucide-react';

interface CreateAssignmentProps {
  instructorId: string;
}

const CreateAssignment: React.FC<CreateAssignmentProps> = ({ instructorId }) => {
  const instructorCourses = getCoursesByInstructor(instructorId);
  const [formData, setFormData] = useState<Partial<Assignment>>({
    title: '',
    description: '',
    courseId: '',
    dueDate: '',
    maxScore: 100,
    status: 'draft',
  });
  const [selectedAssignmentForGrading, setSelectedAssignmentForGrading] = useState<Assignment | null>(null);
  const [selectedSubmissionForGrading, setSelectedSubmissionForGrading] = useState<Submission | null>(null);
  const [gradeForm, setGradeForm] = useState({ score: '', feedback: '' });
  const theme = useTheme();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | SelectChangeEvent<string>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.description || !formData.courseId || !formData.dueDate) {
      alert('Please fill in all required fields.');
      return;
    }

    const newAssignment: Assignment = {
      id: `A${Date.now()}`,
      title: formData.title,
      description: formData.description,
      courseId: formData.courseId,
      dueDate: formData.dueDate,
      maxScore: formData.maxScore || 100,
      status: formData.status || 'draft',
    };

    addAssignment(newAssignment);
    alert('Assignment created successfully!');
    setFormData({
      title: '',
      description: '',
      courseId: '',
      dueDate: '',
      maxScore: 100,
      status: 'draft',
    });
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <Typography variant="h2" sx={{ fontSize: '24px', color: 'text.primary' }}>Create New Assignment</Typography>
      <Box component="form" onSubmit={handleSubmit} sx={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <TextField
          fullWidth
          label="Assignment Title"
          name="title"
          value={formData.title || ''}
          onChange={handleInputChange}
          required
        />
        <TextField
          fullWidth
          label="Description"
          name="description"
          value={formData.description || ''}
          onChange={handleInputChange}
          multiline
          rows={4}
          required
        />
        <FormControl fullWidth required>
          <InputLabel>Course</InputLabel>
          <Select
            name="courseId"
            value={formData.courseId || ''}
            onChange={handleInputChange}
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
            label="Due Date"
            type="date"
            name="dueDate"
            value={formData.dueDate || ''}
            onChange={handleInputChange}
            InputLabelProps={{
              shrink: true,
            }}
            required
          />
          <TextField
            fullWidth
            label="Max Score"
            type="number"
            name="maxScore"
            value={formData.maxScore || 100}
            onChange={handleInputChange}
            inputProps={{ min: 1 }}
            required
          />
        </Box>
        <FormControl fullWidth required>
          <InputLabel>Status</InputLabel>
          <Select
            name="status"
            value={formData.status || 'draft'}
            onChange={handleInputChange}
            label="Status"
          >
            <MenuItem value="draft">Draft</MenuItem>
            <MenuItem value="published">Published</MenuItem>
            <MenuItem value="archived">Archived</MenuItem>
          </Select>
        </FormControl>
        <Button type="submit" variant="contained" startIcon={<Save size={16} />} sx={{ alignSelf: 'flex-end', background: theme.palette.primary.main, '&:hover': { background: theme.palette.primary.dark } }}>
          Create Assignment
        </Button>
      </Box>

      <Box sx={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)' }}>
        <Typography variant="h3" sx={{ fontSize: '20px', color: 'text.primary', marginBottom: '20px' }}>My Assignments</Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {mockAssignments.length > 0 ? (
            mockAssignments.map(assignment => {
              const submissions = getSubmissionsByAssignment(assignment.id);
              const pending = submissions.filter(s => s.status === 'submitted').length;
              return (
                <Box key={assignment.id}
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
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="h4" sx={{ fontSize: '16px', color: 'text.primary' }}>{assignment.title}</Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>Course: {instructorCourses.find(c => c.id === assignment.courseId)?.title}</Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>Due: {assignment.dueDate}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <Typography variant="caption" sx={{ fontSize: '12px', color: 'text.secondary' }}>Status: {assignment.status}</Typography>
                    {pending > 0 && (
                      <Typography variant="caption" sx={{ background: theme.palette.warning.light, color: theme.palette.warning.contrastText, padding: '4px 8px', borderRadius: '4px' }}>
                        Pending Grades: {pending}
                      </Typography>
                    )}
                    <Button
                      variant="outlined"
                      startIcon={<Eye size={16} />}
                      onClick={() => setSelectedAssignmentForGrading(assignment)}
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
            <Typography sx={{ padding: '10px', color: 'text.secondary' }}>No assignments created yet.</Typography>
          )}
        </Box>
      </Box>

      <Dialog open={Boolean(selectedAssignmentForGrading && !selectedSubmissionForGrading)} onClose={() => setSelectedAssignmentForGrading(null)} maxWidth="md" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h3" sx={{ fontSize: '20px', color: 'text.primary' }}>Submissions for: {selectedAssignmentForGrading?.title}</Typography>
            <IconButton onClick={() => setSelectedAssignmentForGrading(null)}>
              <X />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent dividers>
          {getSubmissionsByAssignment(selectedAssignmentForGrading?.id || '').length > 0 ? (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {getSubmissionsByAssignment(selectedAssignmentForGrading?.id || '').map(submission => {
                const student = mockUsers.find(u => u.id === submission.studentId);
                const assignmentMaxScore = mockAssignments.find(a => a.id === submission.assignmentId)?.maxScore;
                return (
                  <Box key={submission.id} sx={{ border: '1px solid #e0e0e0', borderRadius: '8px', padding: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: { xs: '10px', sm: '0' } }}>
                    <Box>
                      <Typography variant="h4" sx={{ fontSize: '16px', color: 'text.primary' }}>{student?.name}</Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary' }}>Submitted: {new Date(submission.submissionDate).toLocaleString()}</Typography>
                      <Typography variant="caption" sx={{ background: submission.status === 'graded' ? theme.palette.success.light : theme.palette.info.light, color: submission.status === 'graded' ? theme.palette.success.contrastText : theme.palette.info.contrastText, padding: '4px 8px', borderRadius: '4px' }}>{submission.status}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                      {submission.status === 'graded' && assignmentMaxScore && (
                        <Typography variant="body1" sx={{ fontWeight: 'bold' }}>Score: {submission.score}/{assignmentMaxScore}</Typography>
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
            <Typography>No submissions for this assignment yet.</Typography>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(selectedSubmissionForGrading)} onClose={() => setSelectedSubmissionForGrading(null)} maxWidth="md" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h3" sx={{ fontSize: '20px', color: 'text.primary' }}>Grade Submission: {mockUsers.find(u => u.id === selectedSubmissionForGrading?.studentId)?.name} - {selectedAssignmentForGrading?.title}</Typography>
            <IconButton onClick={() => setSelectedSubmissionForGrading(null)}>
              <X />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent dividers>
          <Typography variant="body1"><strong>Student:</strong> {mockUsers.find(u => u.id === selectedSubmissionForGrading?.studentId)?.name} ({mockUsers.find(u => u.id === selectedSubmissionForGrading?.studentId)?.email})</Typography>
          <Typography variant="body1"><strong>Submitted On:</strong> {new Date(selectedSubmissionForGrading?.submissionDate || '').toLocaleString()}</Typography>
          <Typography variant="body1"><strong>Max Score:</strong> {selectedAssignmentForGrading?.maxScore}</Typography>

          <Typography variant="h4" sx={{ fontSize: '18px', color: 'text.primary' }}>Student's Answer:</Typography>
          <Box sx={{ border: '1px solid #e0e0e0', borderRadius: '8px', padding: '15px', background: '#f9f9f9', marginTop: '10px' }}>
            <Typography>{selectedSubmissionForGrading?.answer as string}</Typography>
          </Box>

          {selectedSubmissionForGrading?.status === 'graded' ? (
            <Box sx={{ marginTop: '20px' }}>
              <Typography variant="h4" sx={{ fontSize: '18px', color: 'text.primary' }}>Grade: {selectedSubmissionForGrading.score} / {selectedAssignmentForGrading?.maxScore}</Typography>
              <Typography variant="body1"><strong>Feedback:</strong> {selectedSubmissionForGrading.feedback}</Typography>
            </Box>
          ) : (
            <Box sx={{ marginTop: '20px' }}>
              <Typography variant="h4" sx={{ fontSize: '18px', color: 'text.primary' }}>Enter Grade:</Typography>
              <TextField
                fullWidth
                label={`Score (out of ${selectedAssignmentForGrading?.maxScore})`}
                type="number"
                name="score"
                value={gradeForm.score}
                onChange={(e) => setGradeForm({ ...gradeForm, score: e.target.value })}
                inputProps={{ min: 0, max: selectedAssignmentForGrading?.maxScore }}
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
                  if (selectedSubmissionForGrading && selectedAssignmentForGrading) {
                    gradeSubmission(selectedSubmissionForGrading.id, parseInt(gradeForm.score), gradeForm.feedback, instructorId);
                    setSelectedSubmissionForGrading(null);
                    setSelectedAssignmentForGrading(null);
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

export default CreateAssignment;