import React, { useEffect, useState } from 'react';
import { Home, CheckCircle, XCircle } from 'lucide-react';
import { quizService } from '../services/quizService';
import { Quiz } from '../types';

interface Props {
  quizId: number;
  onNavigate: (page: 'list' | 'create' | 'detail') => void;
}

const QuizDetail: React.FC<Props> = ({ quizId, onNavigate }) => {
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [userAnswers, setUserAnswers] = useState<Record<number, any>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const fetchQuiz = async () => {
      setLoading(true);
      setError('');
      try {
        const data = await quizService.getQuizById(quizId);
        setQuiz(data);
      } catch {
        setError('Failed to load quiz');
      } finally {
        setLoading(false);
      }
    };

    fetchQuiz();
  }, [quizId]);

  const handleAnswerChange = (questionIndex: number, value: any) => {
    setUserAnswers(prev => ({
      ...prev,
      [questionIndex]: value,
    }));
  };

  const handleCheckboxChange = (questionIndex: number, option: string | number) => {
    const current = userAnswers[questionIndex] || [];
    const updated = Array.isArray(current) ? current : [];
    const newAnswers = updated.includes(option)
      ? updated.filter((a: any) => a !== option)
      : [...updated, option];
    handleAnswerChange(questionIndex, newAnswers);
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const calculateScore = () => {
    if (!quiz) return { correct: 0, total: 0 };
    
    let correct = 0;
    quiz.questions.forEach((q, index) => {
      const userAnswer = userAnswers[index];
      const correctAnswer = q.answer;

      if (Array.isArray(correctAnswer) && Array.isArray(userAnswer)) {
        if (JSON.stringify(userAnswer.sort()) === JSON.stringify(correctAnswer.sort())) {
          correct++;
        }
      } else if (userAnswer === correctAnswer) {
        correct++;
      }
    });

    return { correct, total: quiz.questions.length };
  };

  const isAnswered = (questionIndex: number) => {
    const answer = userAnswers[questionIndex];
    if (Array.isArray(answer)) return answer.length > 0;
    return answer !== undefined && answer !== null && answer !== '';
  };

  if (loading) return <div className="text-center py-12 text-gray-500">Loading quiz...</div>;
  if (error || !quiz)
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 mb-4">{error || 'Quiz not found'}</div>
        <button onClick={() => onNavigate('list')} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Back to List
        </button>
      </div>
    );

  const { correct, total } = calculateScore();
  const allAnswered = quiz.questions.every((_, i) => isAnswered(i));

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-800">{quiz.title}</h1>
        <button onClick={() => onNavigate('list')} className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800">
          <Home size={20} /> Back to List
        </button>
      </div>

      <div className="space-y-6">
        {quiz.questions.map((q, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Question {index + 1}</h3>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">{q.type}</span>
                {submitted && (
                  (isAnswered(index) && userAnswers[index] === q.answer) || 
                  (Array.isArray(q.answer) && Array.isArray(userAnswers[index]) && 
                   JSON.stringify(userAnswers[index].sort()) === JSON.stringify(q.answer.sort()))
                    ? <CheckCircle size={20} className="text-green-500" />
                    : <XCircle size={20} className="text-red-500" />
                )}
              </div>
            </div>

            <p className="text-gray-700 mb-4 text-lg">{q.text}</p>

            {q.type === 'input' && (
              <input
                type="text"
                value={userAnswers[index] || ''}
                onChange={(e) => handleAnswerChange(index, e.target.value)}
                placeholder="Type your answer"
                disabled={submitted}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
              />
            )}

            {q.type === 'radio' && q.options && (
              <div className="space-y-2">
                {q.options.map((opt, oIndex) => (
                  <label key={oIndex} className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name={`q${index}`}
                      value={opt}
                      checked={userAnswers[index] === opt}
                      onChange={(e) => handleAnswerChange(index, e.target.value)}
                      disabled={submitted}
                      className="w-4 h-4"
                    />
                    <span className="text-gray-700">{opt}</span>
                  </label>
                ))}
              </div>
            )}

            {q.type === 'checkbox' && q.options && (
              <div className="space-y-2">
                {q.options.map((opt, oIndex) => (
                  <label key={oIndex} className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={(userAnswers[index] || []).includes(opt)}
                      onChange={() => handleCheckboxChange(index, opt)}
                      disabled={submitted}
                      className="w-4 h-4"
                    />
                    <span className="text-gray-700">{opt}</span>
                  </label>
                ))}
              </div>
            )}

            {q.type === 'select' && q.options && (
              <select
                value={userAnswers[index] || ''}
                onChange={(e) => handleAnswerChange(index, e.target.value)}
                disabled={submitted}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
              >
                <option value="">Select an answer</option>
                {q.options.map((opt, oIndex) => (
                  <option key={oIndex} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            )}

            {submitted && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-sm font-medium text-gray-600 mb-1">
                  {(isAnswered(index) && userAnswers[index] === q.answer) ||
                  (Array.isArray(q.answer) && Array.isArray(userAnswers[index]) &&
                   JSON.stringify(userAnswers[index].sort()) === JSON.stringify(q.answer.sort()))
                    ? '✓ Correct!' : '✗ Incorrect'}
                </p>
                <p className="text-sm text-gray-600">
                  Correct answer: <span className="font-semibold text-green-700">
                    {Array.isArray(q.answer) ? q.answer.join(', ') : q.answer}
                  </span>
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-8 space-y-4">
        {submitted && (
          <div className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Your Score</h2>
            <p className="text-4xl font-bold text-blue-600 mb-2">
              {correct} / {total}
            </p>
            <p className="text-gray-700">
              {((correct / total) * 100).toFixed(1)}% Correct
            </p>
          </div>
        )}

        {!submitted && (
          <button
            onClick={handleSubmit}
            disabled={!allAnswered}
            className="w-full px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {allAnswered ? 'Submit Quiz' : 'Answer all questions to submit'}
          </button>
        )}

        {submitted && (
          <button
            onClick={() => {
              setSubmitted(false);
              setUserAnswers({});
            }}
            className="w-full px-6 py-3 bg-gray-600 text-white font-semibold rounded-lg hover:bg-gray-700"
          >
            Retake Quiz
          </button>
        )}
      </div>
    </div>
  );
};

export default QuizDetail;
