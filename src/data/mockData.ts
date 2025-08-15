import { User, Course, Assignment, Quiz, Submission, Grade, DiscussionTopic, ChatMessage, Announcement, DirectMessage, CertificateTemplate } from '../types';

export let mockAnnouncements: Announcement[] = [];
export let mockDirectMessages: DirectMessage[] = [];
export let mockCertificateTemplates: CertificateTemplate[] = [
  {
    id: 'T1',
    name: 'Modern Certificate',
    backgroundImage: 'url(/path/to/modern-bg.png)',
    logo: 'url(/path/to/logo.png)',
    signature: 'url(/path/to/signature.png)',
    body: 'This is to certify that [Student Name] has successfully completed the course [Course Name] on [Completion Date].'
  },
  {
    id: 'T2',
    name: 'Classic Certificate',
    backgroundImage: 'url(/path/to/classic-bg.png)',
    logo: 'url(/path/to/logo.png)',
    signature: 'url(/path/to/signature.png)',
    body: 'This certifies that [Student Name] has honorably completed the course [Course Name] on [Completion Date].'
  }
];

export const addAnnouncement = (announcement: Announcement) => {
  mockAnnouncements.push(announcement);
};

export const getAnnouncementsByCourse = (courseId: string) => {
  return mockAnnouncements.filter(a => a.courseId === courseId);
};

export const addDirectMessage = (message: DirectMessage) => {
  mockDirectMessages.push(message);
};

export const getDirectMessages = (userId1: string, userId2: string) => {
  return mockDirectMessages.filter(
    m => (m.senderId === userId1 && m.recipientId === userId2) || (m.senderId === userId2 && m.recipientId === userId1)
  ).sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
};

export let mockUsers: User[] = [
  { 
    id: '1', 
    name: 'John Admin', 
    role: 'admin', 
    email: 'admin@elearn.com', 
    password: 'admin123',
    joinDate: '2024-01-15',
    status: 'active',
    activity: [
      { type: 'login', timestamp: '2024-07-22T10:00:00Z', description: 'Logged in to the admin panel' },
      { type: 'user_management', timestamp: '2024-07-22T10:15:00Z', description: 'Added new student: Jane Doe' },
      { type: 'course_management', timestamp: '2024-07-22T10:30:00Z', description: 'Updated course: React Fundamentals' },
    ]
  },
  { 
    id: '2', 
    name: 'Sarah Teacher', 
    role: 'instructor', 
    email: 'sarah@elearn.com', 
    password: 'teacher123',
    joinDate: '2024-02-10',
    status: 'active',
    activity: [
      { type: 'login', timestamp: '2024-07-22T09:00:00Z', description: 'Logged in to instructor dashboard' },
      { type: 'course_update', timestamp: '2024-07-22T09:45:00Z', description: 'Uploaded new lecture for JavaScript Basics' },
      { type: 'grade_submission', timestamp: '2024-07-22T11:00:00Z', description: 'Submitted grades for React Fundamentals' },
    ]
  },
  { 
    id: '3', 
    name: 'Mike Student', 
    role: 'student', 
    email: 'mike@elearn.com', 
    password: 'student123',
    joinDate: '2024-03-05',
    status: 'active',
    activity: [
      { type: 'login', timestamp: '2024-07-22T08:30:00Z', description: 'Logged in to student portal' },
      { type: 'course_progress', timestamp: '2024-07-22T09:10:00Z', description: 'Completed 2 modules in React Fundamentals' },
      { type: 'quiz_attempt', timestamp: '2024-07-22T10:00:00Z', description: 'Attempted quiz for JavaScript Basics (Score: 85%)' },
    ],
    enrolledCourses: [{ courseId: '1', enrollmentDate: '2024-03-05' }],
  },
  { 
    id: '4', 
    name: 'Emma Wilson', 
    role: 'instructor', 
    email: 'emma@elearn.com', 
    password: 'instructor123',
    joinDate: '2024-02-20',
    status: 'active',
    activity: [
      { type: 'login', timestamp: '2024-07-21T14:00:00Z', description: 'Logged in to instructor dashboard' },
      { type: 'course_creation', timestamp: '2024-07-21T15:30:00Z', description: 'Created new course: Advanced Web Security' },
    ]
  },
  { 
    id: '5', 
    name: 'David Brown', 
    role: 'student', 
    email: 'david@elearn.com', 
    password: 'student123',
    joinDate: '2024-03-12',
    status: 'active',
    activity: [
      { type: 'login', timestamp: '2024-07-21T11:00:00Z', description: 'Logged in to student portal' },
      { type: 'course_enrollment', timestamp: '2024-07-21T11:15:00Z', description: 'Enrolled in Web Design Principles' },
    ],
    enrolledCourses: [{ courseId: '3', enrollmentDate: '2024-03-12' }],
  },
];

export let mockCourses: Course[] = [
  { 
    id: '1', 
    title: 'React Fundamentals', 
    description: 'Learn the basics of React including components, props, and state management.',
    instructor: 'Sarah Teacher', 
    instructorId: '2',
    students: 25, 
    progress: 75,
    duration: '8 weeks',
    level: 'Beginner',
    category: 'Web Development',
    createdDate: '2024-01-20',
    status: 'active',
    modules: [
      { id: 'M1-1', title: 'Introduction to React', description: 'What is React and why use it?', content: 'React is a JavaScript library for building user interfaces.', daysAfterEnrollment: 0 },
      { id: 'M1-2', title: 'Components and Props', description: 'Building with components.', content: 'Components are the building blocks of React applications.', daysAfterEnrollment: 1 },
      { id: 'M1-3', title: 'State and Lifecycle', description: 'Managing component state.', content: 'State allows components to manage their own data.', daysAfterEnrollment: 2 },
      { id: 'M1-4', title: 'Handling Events', description: 'Making components interactive.', content: 'You can handle events in React using camelCase event handlers.', daysAfterEnrollment: 3 },
      { id: 'M1-5', title: 'Conditional Rendering', description: 'Showing and hiding components.', content: 'You can use conditional rendering to show or hide components based on certain conditions.', daysAfterEnrollment: 4 },
      { id: 'M1-6', title: 'Lists and Keys', description: 'Rendering lists of data.', content: 'You can render lists of data in React using the map() method.', daysAfterEnrollment: 5 },
      { id: 'M1-7', title: 'Forms', description: 'Handling user input.', content: 'You can handle user input in React using controlled components.', daysAfterEnrollment: 6 },
      { id: 'M1-8', title: 'Lifting State Up', description: 'Sharing state between components.', content: 'You can lift state up to a common ancestor to share state between components.', daysAfterEnrollment: 7 },
    ],
    studentProgress: [
      { studentId: '3', completedModules: ['M1-1', 'M1-2', 'M1-3', 'M1-4', 'M1-5'], totalModules: 8, assignmentScores: [{ assignmentId: 'A1', score: 85 }], quizScores: [{ quizId: 'Q1', score: 40 }] },
      { studentId: '5', completedModules: ['M1-1', 'M1-2', 'M1-3'], totalModules: 8, assignmentScores: [{ assignmentId: 'A1', score: null }], quizScores: [] },
    ]
  },
  { 
    id: '2', 
    title: 'JavaScript Basics', 
    description: 'Master JavaScript fundamentals including ES6+ features and async programming.',
    instructor: 'Sarah Teacher', 
    instructorId: '2',
    students: 18, 
    progress: 60,
    duration: '6 weeks',
    level: 'Beginner',
    category: 'Programming',
    createdDate: '2024-02-01',
    status: 'active',
    modules: [
        { id: 'M2-1', title: 'Variables and Data Types', description: 'let, const, var and different data types.', content: 'Content for Variables and Data Types', daysAfterEnrollment: 0 },
        { id: 'M2-2', title: 'Operators', description: 'Arithmetic, assignment, comparison, etc.', content: 'Content for Operators', daysAfterEnrollment: 1 },
        { id: 'M2-3', title: 'Control Flow', description: 'if/else, switch, loops.', content: 'Content for Control Flow', daysAfterEnrollment: 2 },
        { id: 'M2-4', title: 'Functions', description: 'Defining and calling functions.', content: 'Content for Functions', daysAfterEnrollment: 3 },
        { id: 'M2-5', title: 'Objects and Arrays', description: 'Working with complex data structures.', content: 'Content for Objects and Arrays', daysAfterEnrollment: 4 },
        { id: 'M2-6', title: 'ES6+ Features', description: 'Arrow functions, destructuring, etc.', content: 'Content for ES6+ Features', daysAfterEnrollment: 5 },
    ],
    studentProgress: [
      { studentId: '3', completedModules: ['M2-1', 'M2-2', 'M2-3', 'M2-4'], totalModules: 6, assignmentScores: [], quizScores: [{ quizId: 'Q2', score: 35 }] },
    ]
  },
  { 
    id: '3', 
    title: 'Web Design Principles', 
    description: 'Learn modern web design principles, UI/UX best practices, and responsive design.',
    instructor: 'Emma Wilson', 
    instructorId: '4',
    students: 32, 
    progress: 90,
    duration: '10 weeks',
    level: 'Intermediate',
    category: 'Design',
    createdDate: '2024-01-25',
    status: 'active',
    modules: [
        { id: 'M3-1', title: 'Introduction to UI/UX', description: 'Understanding user needs.', content: 'Content for Introduction to UI/UX', daysAfterEnrollment: 0 },
        { id: 'M3-2', title: 'Color Theory', description: 'Choosing effective color palettes.', content: 'Content for Color Theory', daysAfterEnrollment: 1 },
        { id: 'M3-3', title: 'Typography', description: 'The art of readable text.', content: 'Content for Typography', daysAfterEnrollment: 2 },
        { id: 'M3-4', title: 'Layout and Composition', description: 'Arranging elements on a page.', content: 'Content for Layout and Composition', daysAfterEnrollment: 3 },
        { id: 'M3-5', title: 'Responsive Design', description: 'Adapting to different screen sizes.', content: 'Content for Responsive Design', daysAfterEnrollment: 4 },
        { id: 'M3-6', title: 'Wireframing and Prototyping', description: 'Planning your design.', content: 'Content for Wireframing and Prototyping', daysAfterEnrollment: 5 },
        { id: 'M3-7', title: 'Usability Testing', description: 'Getting feedback on your design.', content: 'Content for Usability Testing', daysAfterEnrollment: 6 },
        { id: 'M3-8', title: 'Design Systems', description: 'Creating a consistent look and feel.', content: 'Content for Design Systems', daysAfterEnrollment: 7 },
        { id: 'M3-9', title: 'Accessibility', description: 'Designing for everyone.', content: 'Content for Accessibility', daysAfterEnrollment: 8 },
        { id: 'M3-10', title: 'Design Tools', description: 'Using Figma, Sketch, etc.', content: 'Content for Design Tools', daysAfterEnrollment: 9 },
    ],
    studentProgress: [
      { studentId: '5', completedModules: ['M3-1', 'M3-2', 'M3-3', 'M3-4', 'M3-5', 'M3-6', 'M3-7'], totalModules: 10, assignmentScores: [], quizScores: [] },
    ]
  },
  { 
    id: '4', 
    title: 'Advanced TypeScript', 
    description: 'Deep dive into TypeScript advanced features and patterns.',
    instructor: 'Emma Wilson', 
    instructorId: '4',
    students: 15, 
    progress: 45,
    duration: '12 weeks',
    level: 'Advanced',
    category: 'Programming',
    createdDate: '2024-02-15',
    status: 'active',
    modules: [
        { id: 'M4-1', title: 'Generics', description: 'Creating reusable components.', content: 'Content for Generics', daysAfterEnrollment: 0 },
        { id: 'M4-2', title: 'Advanced Types', description: 'Mapped, conditional, and intersection types.', content: 'Content for Advanced Types', daysAfterEnrollment: 1 },
        { id: 'M4-3', title: 'Decorators', description: 'Modifying classes and methods.', content: 'Content for Decorators', daysAfterEnrollment: 2 },
        { id: 'M4-4', title: 'Modules and Namespaces', description: 'Organizing your code.', content: 'Content for Modules and Namespaces', daysAfterEnrollment: 3 },
        { id: 'M4-5', title: 'Type-level Programming', description: 'Writing types that compute.', content: 'Content for Type-level Programming', daysAfterEnrollment: 4 },
    ],
    studentProgress: []
  },
];

export const addUser = (user: User) => {
  mockUsers.push(user);
};

export const removeUser = (userId: string) => {
  mockUsers = mockUsers.filter(user => user.id !== userId);
};

export const updateUser = (userId: string, updates: Partial<User>) => {
  const index = mockUsers.findIndex(user => user.id === userId);
  if (index !== -1) {
    mockUsers[index] = { ...mockUsers[index], ...updates };
  }
};

export const resetPassword = (userId: string) => {
  const user = mockUsers.find(u => u.id === userId);
  if (user) {
    const newPassword = Math.random().toString(36).slice(-8);
    user.password = newPassword;
    return newPassword;
  }
  return null;
};

export const addCourse = (course: Course) => {
  mockCourses.push(course);
};

export const removeCourse = (courseId: string) => {
  mockCourses = mockCourses.filter(course => course.id !== courseId);
};

export const updateCourse = (courseId: string, updates: Partial<Course>) => {
  const index = mockCourses.findIndex(course => course.id === courseId);
  if (index !== -1) {
    mockCourses[index] = { ...mockCourses[index], ...updates };
  }
};

export const assignInstructorToCourse = (courseId: string, instructorId: string) => {
  const course = mockCourses.find(c => c.id === courseId);
  const instructor = mockUsers.find(u => u.id === instructorId && u.role === 'instructor');
  if (course && instructor) {
    course.instructor = instructor.name;
    course.instructorId = instructor.id;
  }
};

export const getInstructors = () => {
  return mockUsers.filter(user => user.role === 'instructor');
};

export const getStudents = () => {
  return mockUsers.filter(user => user.role === 'student');
};

export const addInstructor = (instructor: User) => {
  if (instructor.role !== 'instructor') {
    throw new Error('User must have the role of instructor');
  }
  mockUsers.push(instructor);
};

export let mockAssignments: Assignment[] = [
  {
    id: 'A1',
    title: 'React Component Design',
    description: 'Design and implement a reusable React component.',
    courseId: '1',
    dueDate: '2024-08-01',
    maxScore: 100,
    status: 'published',
  },
  {
    id: 'A2',
    title: 'JavaScript Async Programming',
    description: 'Implement a solution using Promises and Async/Await.',
    courseId: '2',
    dueDate: '2024-08-10',
    maxScore: 80,
    status: 'published',
  },
];

export const addAssignment = (assignment: Assignment) => {
  mockAssignments.push(assignment);
};

export const removeAssignment = (assignmentId: string) => {
  mockAssignments = mockAssignments.filter(assignment => assignment.id !== assignmentId);
};

export const updateAssignment = (assignmentId: string, updates: Partial<Assignment>) => {
  const index = mockAssignments.findIndex(assignment => assignment.id === assignmentId);
  if (index !== -1) {
    mockAssignments[index] = { ...mockAssignments[index], ...updates };
  }
};

export let mockQuizzes: Quiz[] = [
  {
    id: 'Q1',
    title: 'React Basics Quiz',
    description: 'A short quiz on fundamental React concepts.',
    courseId: '1',
    maxScore: 50,
    duration: 30,
    status: 'published',
    questions: [
      {
        id: 'Q1-1',
        text: 'What is JSX?',
        type: 'multiple-choice',
        options: ['JavaScript XML', 'JavaScript Extension', 'JSON XML'],
        correctAnswer: 'JavaScript XML',
      },
      {
        id: 'Q1-2',
        text: 'React is a framework. (True/False)',
        type: 'true-false',
        correctAnswer: 'False',
      },
    ],
  },
  {
    id: 'Q2',
    title: 'JS ES6 Features',
    description: 'Quiz on modern JavaScript features.',
    courseId: '2',
    maxScore: 40,
    duration: 20,
    status: 'published',
    questions: [
      {
        id: 'Q2-1',
        text: 'Which keyword is used to declare a constant variable in ES6?',
        type: 'short-answer',
        correctAnswer: 'const',
      },
    ],
  },
];

export const addQuiz = (quiz: Quiz) => {
  mockQuizzes.push(quiz);
};

export const removeQuiz = (quizId: string) => {
  mockQuizzes = mockQuizzes.filter(quiz => quiz.id !== quizId);
};

export const updateQuiz = (quizId: string, updates: Partial<Quiz>) => {
  const index = mockQuizzes.findIndex(quiz => quiz.id === quizId);
  if (index !== -1) {
    mockQuizzes[index] = { ...mockQuizzes[index], ...updates };
  }
};

export let mockSubmissions: Submission[] = [
  {
    id: 'S1',
    assignmentId: 'A1',
    studentId: '3', // Mike Student
    submissionDate: '2024-07-30',
    answer: 'My React component code...',
    score: null,
    status: 'submitted',
  },
  {
    id: 'S2',
    quizId: 'Q1',
    studentId: '3', // Mike Student
    submissionDate: '2024-07-28',
    answer: ['JavaScript XML', 'False'],
    score: 40,
    status: 'graded',
  },
  {
    id: 'S3',
    assignmentId: 'A1',
    studentId: '5', // David Brown
    submissionDate: '2024-07-31',
    answer: 'Another React component...',
    score: null,
    status: 'submitted',
  },
];

export let mockGrades: Grade[] = [
  {
    id: 'G1',
    submissionId: 'S2',
    graderId: '2', // Sarah Teacher
    score: 40,
    feedback: 'Good attempt, review JSX syntax.',
    gradeDate: '2024-07-29',
  },
];

export const gradeSubmission = (submissionId: string, score: number, feedback: string, graderId: string) => {
  const submission = mockSubmissions.find(s => s.id === submissionId);
  if (submission) {
    submission.score = score;
    submission.status = 'graded';
    const newGrade: Grade = {
      id: `G${mockGrades.length + 1}`,
      submissionId,
      graderId,
      score,
      feedback,
      gradeDate: new Date().toISOString(),
    };
    mockGrades.push(newGrade);
  }
};

// Helper functions for new data types (optional, but good practice)
export const getAssignmentById = (id: string) => mockAssignments.find(a => a.id === id);
export const getQuizById = (id: string) => mockQuizzes.find(q => q.id === id);
export const getSubmissionsByAssignment = (assignmentId: string) => mockSubmissions.filter(s => s.assignmentId === assignmentId);
export const getSubmissionsByQuiz = (quizId: string) => mockSubmissions.filter(s => s.quizId === quizId);
export const getGradeBySubmissionId = (submissionId: string) => mockGrades.find(g => g.submissionId === submissionId);
export const getStudentById = (id: string) => mockUsers.find(user => user.id === id && user.role === 'student');
export const getCourseById = (id: string) => mockCourses.find(course => course.id === id);

export const getCoursesByInstructor = (instructorId: string) => {
  return mockCourses.filter(course => course.instructorId === instructorId);
};

export let mockDiscussionTopics: DiscussionTopic[] = [
  {
    id: 'D1',
    courseId: '1', // React Fundamentals
    title: 'React State Management Best Practices',
    messages: [
      {
        id: 'M1',
        senderId: '3', // Mike Student
        senderName: 'Mike Student',
        timestamp: '2024-07-22T14:00:00Z',
        message: 'What are the best practices for managing state in large React applications?',
      },
      {
        id: 'M2',
        senderId: '2', // Sarah Teacher
        senderName: 'Sarah Teacher',
        timestamp: '2024-07-22T14:15:00Z',
        message: 'For large apps, consider using Context API with useReducer, or external libraries like Redux/Zustand.',
      },
      {
        id: 'M3',
        senderId: '5', // David Brown
        senderName: 'David Brown',
        timestamp: '2024-07-22T14:30:00Z',
        message: 'I find Zustand much simpler to set up than Redux.',
      },
    ],
  },
  {
    id: 'D2',
    courseId: '2', // JavaScript Basics
    title: 'Understanding Asynchronous JavaScript',
    messages: [
      {
        id: 'M4',
        senderId: '3', // Mike Student
        senderName: 'Mike Student',
        timestamp: '2024-07-21T10:00:00Z',
        message: 'Can someone explain the event loop in simple terms?',
      },
      {
        id: 'M5',
        senderId: '2', // Sarah Teacher
        senderName: 'Sarah Teacher',
        timestamp: '2024-07-21T10:20:00Z',
        message: 'The event loop is what allows Node.js to perform non-blocking I/O operations despite being single-threaded.',
      },
    ],
  },
];

export const getDiscussionTopicsByCourse = (courseId: string) => {
  return mockDiscussionTopics.filter(topic => topic.courseId === courseId);
};

export const getDiscussionTopicById = (topicId: string) => {
  return mockDiscussionTopics.find(topic => topic.id === topicId);
};

export const addMessageToTopic = (topicId: string, message: ChatMessage) => {
  const topic = mockDiscussionTopics.find(t => t.id === topicId);
  if (topic) {
    topic.messages.push(message);
  }
};

