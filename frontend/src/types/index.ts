export type QuestionType = 'input' | 'radio' | 'checkbox' | 'select';

export interface Question {
  type: QuestionType;
  text: string;
  options?: (string | number)[];
  answer: string | number | (string | number)[];
}

export interface Quiz {
  id?: number;
  title: string;
  questions: Question[];
}

export interface QuizListItem {
  id: number;
  title: string;
  questionCount: number;
}
