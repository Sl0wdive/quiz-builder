import { Request, Response } from 'express';
import { Quiz } from '../models/Quiz';
import { Question } from '../models/Question';

export const createQuiz = async (req: Request, res: Response) => {
  try {
    const { title, questions } = req.body;

    const quiz = await Quiz.create({ title });

    if (questions?.length) {
      await Question.bulkCreate(
        questions.map((q: any) => ({
          ...q,
          quizId: quiz.id,
        }))
      );
    }

    res.json(quiz);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const getAllQuizzes = async (req: Request, res: Response) => {
  try {
    const quizzes = await Quiz.findAll({ include: [Question] });

    res.json(
      quizzes.map(q => ({
        id: q.id,
        title: q.title,
        questionCount: q.questions?.length || 0,
      }))
    );
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const getQuizById = async (req: Request, res: Response) => {
  try {
    const quiz = await Quiz.findByPk(Number(req.params.id), { include: [Question] });
    res.json(quiz);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const deleteQuiz = async (req: Request, res: Response) => {
  try {
    await Quiz.destroy({ where: { id: Number(req.params.id) } });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};