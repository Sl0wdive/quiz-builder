import { Router } from 'express';
import {
  createQuiz,
  getAllQuizzes,
  getQuizById,
  deleteQuiz,
} from '../controllers/quiz.controller';
import { createQuizValidation } from '../validations/quiz.validation';
import { validate } from '../middlewares/validate';

const router = Router();

router.post('/', createQuizValidation, validate, createQuiz);
router.get('/', getAllQuizzes);
router.get('/:id', getQuizById);
router.delete('/:id', deleteQuiz);

export default router;
