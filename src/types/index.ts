export interface User {
  id: string;
  email: string;
  name: string;
  role: 'student' | 'admin';
  createdAt: string;
}

export interface CaseReport {
  id: string;
  studentId: string;
  studentName: string;
  title: string;
  description: string;
  category: 'cyberbullying' | 'harassment' | 'stalking' | 'identity_theft' | 'other';
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'pending' | 'investigating' | 'resolved' | 'closed';
  attachments?: string[];
  reportedAt: string;
  resolvedAt?: string;
  adminNotes?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface UserProgress {
  userId: string;
  completedLessons: string[];
  quizScores: { [lessonId: string]: number };
  lastActivity: string;
}

export interface Lesson {
  id: string;
  title: string;
  content: string;
  keyPoints: string[];
  quiz: QuizQuestion[];
}