import React, { useState } from 'react';
import QuizCreation from './components/QuizCreation';
import QuizDetail from './components/QuizDetail';
import QuizList from './components/QuizList';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'list' | 'create' | 'detail'>('list');
  const [selectedQuizId, setSelectedQuizId] = useState<number | null>(null);

  const handleNavigate = (page: string, id?: number) => {
    setCurrentPage(page as any);
    if (id) setSelectedQuizId(id);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {currentPage === 'list' && <QuizList onNavigate={handleNavigate} />}
      {currentPage === 'create' && <QuizCreation onNavigate={handleNavigate} />}
      {currentPage === 'detail' && selectedQuizId && (
        <QuizDetail quizId={selectedQuizId} onNavigate={handleNavigate} />
      )}
    </div>
  );
}
