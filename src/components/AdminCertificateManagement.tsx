import React, { useState } from 'react';
import { CertificateTemplate } from '../types';
import { mockCertificateTemplates } from '../data/mockData';
import { Box, Typography, TextField, Button, Card, CardContent, CardActions, IconButton, useTheme } from '@mui/material';
import { PlusCircle, Edit, Trash2, Save, X } from 'lucide-react';

const AdminCertificateManagement: React.FC = () => {
  const [templates, setTemplates] = useState<CertificateTemplate[]>(mockCertificateTemplates);
  const [newTemplate, setNewTemplate] = useState<Partial<CertificateTemplate>>({
    name: '',
    backgroundImage: '',
    logo: '',
    signature: '',
    body: '',
  });
  const [editingTemplate, setEditingTemplate] = useState<CertificateTemplate | null>(null);
  const theme = useTheme();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setNewTemplate({ ...newTemplate, [e.target.name]: e.target.value });
  };

  const handleAddTemplate = () => {
    if (newTemplate.name && newTemplate.body) {
      const template: CertificateTemplate = {
        id: `T${Date.now()}`,
        ...newTemplate,
        backgroundImage: newTemplate.backgroundImage || '',
        logo: newTemplate.logo || '',
        signature: newTemplate.signature || '',
        body: newTemplate.body,
      } as CertificateTemplate;
      setTemplates([...templates, template]);
      mockCertificateTemplates.push(template); // Update mock data
      setNewTemplate({ name: '', backgroundImage: '', logo: '', signature: '', body: '' });
    }
  };

  const handleEditClick = (template: CertificateTemplate) => {
    setEditingTemplate(template);
    setNewTemplate(template); // Populate form with existing data
  };

  const handleUpdateTemplate = () => {
    if (editingTemplate && newTemplate.name && newTemplate.body) {
      setTemplates(templates.map(t => t.id === editingTemplate.id ? { ...editingTemplate, ...newTemplate } as CertificateTemplate : t));
      // Update mock data
      const index = mockCertificateTemplates.findIndex(t => t.id === editingTemplate.id);
      if (index !== -1) {
        mockCertificateTemplates[index] = { ...editingTemplate, ...newTemplate } as CertificateTemplate;
      }
      setEditingTemplate(null);
      setNewTemplate({ name: '', backgroundImage: '', logo: '', signature: '', body: '' });
    }
  };

  const handleDeleteTemplate = (id: string) => {
    setTemplates(templates.filter(t => t.id !== id));
    // Update mock data
    const index = mockCertificateTemplates.findIndex(t => t.id === id);
    if (index !== -1) {
      mockCertificateTemplates.splice(index, 1);
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <Typography variant="h2" sx={{ fontSize: '24px', color: 'text.primary' }}>Certificate Template Management</Typography>

      <Box sx={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <Typography variant="h3" sx={{ fontSize: '20px', color: 'text.primary' }}>{editingTemplate ? 'Edit Template' : 'Create New Template'}</Typography>
        <TextField
          fullWidth
          label="Template Name"
          name="name"
          value={newTemplate.name}
          onChange={handleInputChange}
        />
        <TextField
          fullWidth
          label="Background Image URL (optional)"
          name="backgroundImage"
          value={newTemplate.backgroundImage}
          onChange={handleInputChange}
        />
        <TextField
          fullWidth
          label="Logo URL (optional)"
          name="logo"
          value={newTemplate.logo}
          onChange={handleInputChange}
        />
        <TextField
          fullWidth
          label="Signature URL (optional)"
          name="signature"
          value={newTemplate.signature}
          onChange={handleInputChange}
        />
        <TextField
          fullWidth
          label="Certificate Body (use [Student Name], [Course Name], [Completion Date])"
          name="body"
          multiline
          rows={4}
          value={newTemplate.body}
          onChange={handleInputChange}
        />
        <Box sx={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
          {editingTemplate ? (
            <Button variant="contained" onClick={handleUpdateTemplate} startIcon={<Save size={16} />} sx={{ background: theme.palette.primary.main, '&:hover': { background: theme.palette.primary.dark } }}>Update Template</Button>
          ) : (
            <Button variant="contained" onClick={handleAddTemplate} startIcon={<PlusCircle size={16} />} sx={{ background: theme.palette.primary.main, '&:hover': { background: theme.palette.primary.dark } }}>Add Template</Button>
          )}
          {editingTemplate && (
            <Button variant="outlined" onClick={() => { setEditingTemplate(null); setNewTemplate({ name: '', backgroundImage: '', logo: '', signature: '', body: '' }); }} startIcon={<X size={16} />} sx={{ color: 'text.secondary', borderColor: 'grey.300' }}>Cancel Edit</Button>
          )}
        </Box>
      </Box>

      <Box sx={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)' }}>
        <Typography variant="h3" sx={{ fontSize: '20px', color: 'text.primary', marginBottom: '20px' }}>Existing Templates</Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {templates.length > 0 ? (
            templates.map(template => (
              <Card key={template.id} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px', boxShadow: 'none', border: '1px solid #e0e0e0' }}>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h4" sx={{ fontSize: '16px', color: 'text.primary' }}>{template.name}</Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>{template.body}</Typography>
                </CardContent>
                <CardActions sx={{ display: 'flex', gap: '10px' }}>
                  <IconButton onClick={() => handleEditClick(template)} sx={{ background: '#e3f2fd', color: '#1976d2', padding: '8px', borderRadius: '6px', '&:hover': { background: '#bbdefb' } }}>
                    <Edit size={16} />
                  </IconButton>
                  <IconButton onClick={() => handleDeleteTemplate(template.id)} sx={{ background: '#ffebee', color: '#d32f2f', padding: '8px', borderRadius: '6px', '&:hover': { background: '#ffcdd2' } }}>
                    <Trash2 size={16} />
                  </IconButton>
                </CardActions>
              </Card>
            ))
          ) : (
            <Typography sx={{ padding: '10px', color: 'text.secondary' }}>No certificate templates created yet.</Typography>
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default AdminCertificateManagement;