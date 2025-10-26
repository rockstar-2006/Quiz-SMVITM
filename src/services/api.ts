import axios from 'axios';
import { Quiz, Student, QuizShare } from '@/types';

// Backend stub URL (update this when backend is deployed)
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Quiz API
export const quizAPI = {
  save: async (quiz: Quiz): Promise<{ success: boolean; quizId: string }> => {
    try {
      const response = await api.post('/quiz/save', quiz);
      return response.data;
    } catch (error) {
      console.error('API Error - Quiz Save:', error);
      // Fallback to localStorage if backend is not available
      const savedQuizzes = JSON.parse(localStorage.getItem('savedQuizzes') || '[]');
      savedQuizzes.push(quiz);
      localStorage.setItem('savedQuizzes', JSON.stringify(savedQuizzes));
      return { success: true, quizId: quiz.id };
    }
  },

  share: async (shareData: QuizShare): Promise<{ success: boolean; message: string; links: QuizShare['links'] }> => {
    try {
      const response = await api.post('/quiz/share', shareData);
      return response.data;
    } catch (error) {
      console.error('API Error - Quiz Share:', error);
      // Fallback: generate mock links
      const links = shareData.studentEmails.map((email) => ({
        email,
        link: `https://smartquizai.app/attempt/${shareData.quizId}?token=${btoa(email + Date.now())}`,
        token: btoa(email + Date.now()),
      }));
      return {
        success: true,
        message: 'Links generated (backend not connected)',
        links,
      };
    }
  },

  getAll: async (): Promise<Quiz[]> => {
    try {
      const response = await api.get('/quiz/all');
      return response.data;
    } catch (error) {
      console.error('API Error - Get Quizzes:', error);
      // Fallback to localStorage
      return JSON.parse(localStorage.getItem('savedQuizzes') || '[]');
    }
  },
};

// Students API
export const studentsAPI = {
  upload: async (students: Student[]): Promise<{ success: boolean; count: number }> => {
    try {
      const response = await api.post('/students/upload', { students });
      return response.data;
    } catch (error) {
      console.error('API Error - Students Upload:', error);
      // Fallback to localStorage
      localStorage.setItem('students', JSON.stringify(students));
      return { success: true, count: students.length };
    }
  },

  getAll: async (): Promise<Student[]> => {
    try {
      const response = await api.get('/students/all');
      return response.data;
    } catch (error) {
      console.error('API Error - Get Students:', error);
      // Fallback to localStorage
      return JSON.parse(localStorage.getItem('students') || '[]');
    }
  },
};

export default api;
