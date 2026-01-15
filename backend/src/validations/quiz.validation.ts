import { body } from 'express-validator';

export const createQuizValidation = [
  body('title')
    .notEmpty()
    .trim()
    .withMessage('Quiz title is required'),
  body('questions')
    .isArray()
    .withMessage('Questions must be an array'),
  body('questions.*.text')
    .notEmpty()
    .withMessage('Question text is required'),
  body('questions.*.answer')
    .notEmpty()
    .withMessage('Question answer is required'),
  body('questions.*.type')
    .isIn(['input', 'radio', 'checkbox', 'select'])
    .withMessage('Invalid question type'),
  body('questions.*.options')
    .optional()
    .isArray()
    .withMessage('Options must be an array'),
];
