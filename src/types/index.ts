export interface Activity {
  type: string;
  timestamp: string;
  description: string;
}

export interface User {
  id: string;
  name: string;
  role: 'admin' | 'instructor' | 'student';
  email: string;
  password: string;
  joinDate?: string;
  status: 'active' | 'inactive' | 'draft' | 'archived';
  activity?: Activity[];
  enrolledCourses?: { courseId: string; enrollmentDate: string }[];
}

export interface StudentCourseProgress {
  studentId: string;
  completedModules: string[]; // Array of completed module IDs
  totalModules: number;
  assignmentScores: { assignmentId: string; score: number | null }[];
  quizScores: { quizId: string; score: number | null }[];
}

export interface Announcement {
  id: string;
  courseId: string;
  title: string;
  content: string;
  date: string;
}

export interface DirectMessage {
  id: string;
  senderId: string;
  recipientId: string;
  text: string;
  timestamp: string;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  content?: string; // Make optional for other content types
  contentType?: 'text' | 'image' | 'video' | 'pdf' | 'document'; // New field for content type
  contentUrl?: string; // New field for URL-based content
  daysAfterEnrollment?: number;
}

export interface Resource {
  id: string;
  title: string;
  type: 'video' | 'pdf' | 'link' | 'image' | 'document';
  url: string;
  file?: File;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  instructorId: string;
  students: number;
  progress: number;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  category: string;
  createdDate: string;
  status: 'active' | 'inactive' | 'draft' | 'archived';
  studentProgress?: StudentCourseProgress[];
  modules?: Module[];
  resources?: Resource[];
  schedule?: { startDate: string; endDate: string };
  certificateTemplateId?: string;
  quizzes?: Quiz[];
  assignments?: Assignment[];
}

export interface CertificateTemplate {
  id: string;
  name: string;
  backgroundImage: string;
  logo: string;
  signature: string;
  body: string; // Using a simple string with placeholders for now
}

export interface Assignment {
  id: string;
  title: string;
  description: string;
  courseId: string;
  dueDate: string;
  maxScore: number;
  status: 'draft' | 'published' | 'archived';
}

export interface Question {
  id: string;
  text: string;
  type: 'multiple-choice' | 'true-false' | 'short-answer';
  options?: string[]; // For multiple-choice
  correctAnswer: string | string[];
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  courseId: string;
  maxScore: number;
  duration: number; // in minutes
  status: 'draft' | 'published' | 'archived';
  questions: Question[];
}

export interface Submission {
  id: string;
  assignmentId?: string;
  quizId?: string;
  studentId: string;
  submissionDate: string;
  answer: string | string[];
  score: number | null;
  status: 'submitted' | 'graded';
  feedback?: string;
}

export interface Grade {
  id: string;
  submissionId: string;
  graderId: string;
  score: number;
  feedback: string;
  gradeDate: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  timestamp: string;
  message: string;
}

export interface DiscussionTopic {
  id: string;
  courseId: string;
  title: string;
  messages: ChatMessage[];
}

export type UserRole = 'admin' | 'instructor' | 'student';
export type AuthMode = 'login' | 'signin' | 'signup';

// Add a new interface for the course schedule
export interface CourseSchedule {
  id: string;
  courseId: string;
  title: string;
  start: Date;
  end: Date;
}
