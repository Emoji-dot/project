import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { mockUsers, mockCourses, mockAnnouncements } from '../data/mockData';

const Dashboard: React.FC = () => {
  const userStats = {
    total: mockUsers.length,
    admins: mockUsers.filter(u => u.role === 'admin').length,
    instructors: mockUsers.filter(u => u.role === 'instructor').length,
    students: mockUsers.filter(u => u.role === 'student').length,
  };

  const courseStats = {
    total: mockCourses.length,
    active: mockCourses.filter(c => c.status === 'active').length,
    inactive: mockCourses.filter(c => c.status !== 'active').length,
  };

  const userRoleData = [
    { name: 'Admins', value: userStats.admins },
    { name: 'Instructors', value: userStats.instructors },
    { name: 'Students', value: userStats.students },
  ];

  const courseStatusData = [
    { name: 'Active', value: courseStats.active },
    { name: 'Inactive', value: courseStats.inactive },
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  

  return (
    <div className="dashboard">
      <h2>Reporting & Analytics</h2>
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Users</h3>
          <p>{userStats.total}</p>
        </div>
        <div className="stat-card">
          <h3>Total Courses</h3>
          <p>{courseStats.total}</p>
        </div>
      </div>
      <div className="charts-grid">
        <div className="chart-container">
          <h3>User Roles</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={userRoleData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} fill="#8884d8" label>
                {userRoleData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="chart-container">
          <h3>Course Status</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={courseStatusData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="announcements-section">
        <h3>Announcements</h3>
        <div className="announcement-list">
          {mockAnnouncements.map(announcement => (
            <div key={announcement.id} className="announcement-item">
              <h5>{announcement.title}</h5>
              <p>{announcement.content}</p>
              <span>{new Date(announcement.date).toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>
      
    </div>
  );
};

export default Dashboard;