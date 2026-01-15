import { Quiz } from '../models/Quiz';
import { Question } from '../models/Question';

export const createQuiz = async (data: any) => {
  const { title, questions } = data;

  const quiz = await Quiz.create({ title });

  if (questions?.length) {
    await Question.bulkCreate(
      questions.map((q: any) => ({
        ...q,
        quizId: quiz.id,
      }))
    );
  }

  return quiz;
};

export const getAllQuizzes = async () => {
  const quizzes = await Quiz.findAll({ include: [Question] });

  return quizzes.map(q => ({
    id: q.id,
    title: q.title,
    questionCount: q.questions?.length || 0,
  }));
};

export const getQuizById = async (id: number) => {
  return Quiz.findByPk(id, { include: [Question] });
};

export const deleteQuiz = async (id: number) => {
  return Quiz.destroy({ where: { id } });
};
