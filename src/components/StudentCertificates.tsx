import React from 'react';
import { Award } from 'lucide-react';
import { User } from '../types';
import { mockCourses, mockCertificateTemplates } from '../data/mockData';
import { Box, Typography, Button, Card, CardContent, CardActions, useTheme } from '@mui/material';

interface StudentCertificatesProps {
  currentUser: User;
}

const StudentCertificates: React.FC<StudentCertificatesProps> = ({ currentUser }) => {
  const theme = useTheme();
  const completedCourses = currentUser.enrolledCourses?.filter(enrolled => {
    const course = mockCourses.find(c => c.id === enrolled.courseId);
    // For simplicity, consider a course completed if studentProgress shows 100% or a high percentage
    // In a real app, this would be based on actual completion criteria (e.g., final grade, all modules done)
    const studentProgress = course?.studentProgress?.find(sp => sp.studentId === currentUser.id);
    return studentProgress && typeof studentProgress.completedModules === 'number' && typeof studentProgress.totalModules === 'number' && (studentProgress.completedModules / studentProgress.totalModules) >= 1;
  }) || [];

  const generatedCertificates = completedCourses.map(enrolledCourse => {
    const course = mockCourses.find(c => c.id === enrolledCourse.courseId);
    const template = course?.certificateTemplateId ? mockCertificateTemplates.find(t => t.id === course.certificateTemplateId) : null;

    if (course && template) {
      let certificateBody = template.body;
      certificateBody = certificateBody.replace('[Student Name]', currentUser.name);
      certificateBody = certificateBody.replace('[Course Name]', course.title);
      certificateBody = certificateBody.replace('[Completion Date]', new Date(enrolledCourse.enrollmentDate).toLocaleDateString());

      return {
        id: `cert-${course.id}`,
        courseName: course.title,
        date: enrolledCourse.enrollmentDate,
        body: certificateBody,
        template: template,
      };
    }
    return null;
  }).filter(Boolean);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <Typography variant="h2" sx={{ fontSize: '24px', color: 'text.primary' }}>My Certificates</Typography>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' }, gap: '20px' }}>
        <>
          {generatedCertificates.length > 0 ? (
            generatedCertificates.map(certificate => {
              if (!certificate) return null;
              return (
                <Card key={certificate.id} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '20px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
                  <Award size={48} color={theme.palette.primary.main} sx={{ marginBottom: '15px' }} />
                  <CardContent sx={{ textAlign: 'center', flexGrow: 1 }}>
                    <Typography variant="h5" sx={{ fontSize: '18px', color: 'text.primary', marginBottom: '10px' }}>{certificate.courseName}</Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', marginBottom: '10px' }}>{certificate.body}</Typography>
                    <Typography variant="caption" sx={{ color: 'text.disabled' }}>Awarded to {currentUser.name} on {new Date(certificate.date).toLocaleDateString()}</Typography>
                  </CardContent>
                  <CardActions>
                    <Button variant="contained" sx={{ background: theme.palette.primary.main, '&:hover': { background: theme.palette.primary.dark } }}>Download</Button>
                  </CardActions>
                </Card>
              );
            })) : (
              <Typography sx={{ padding: '10px', color: 'text.secondary' }}>You have not earned any certificates yet.</Typography>
            )}
        </>
      </Box>
    </Box>
  );
};

export default StudentCertificates;