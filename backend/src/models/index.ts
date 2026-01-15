import { Quiz } from './Quiz';
import { Question } from './Question';

Quiz.hasMany(Question, { onDelete: 'CASCADE' });
Question.belongsTo(Quiz);