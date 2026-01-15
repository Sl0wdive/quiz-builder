import { Quiz, QuizListItem } from '../types';

const API_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:4444/quizzes';

export const quizService = {
  async createQuiz(quiz: Quiz): Promise<Quiz> {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(quiz),
    });
    if (!res.ok) throw new Error('Failed to create quiz');
    return res.json();
  },

  async getAllQuizzes(): Promise<QuizListItem[]> {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error('Failed to fetch quizzes');
    return res.json();
  },

  async getQuizById(id: number): Promise<Quiz> {
    const res = await fetch(`${API_URL}/${id}`);
    if (!res.ok) throw new Error('Failed to fetch quiz');
    return res.json();
  },

  async deleteQuiz(id: number): Promise<void> {
    const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete quiz');
  },
};
