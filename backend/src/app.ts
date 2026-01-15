import express from 'express';
import quizRoutes from './routes/quiz.routes';
import cors from 'cors';

export const app = express();

app.use(express.json());
app.use(cors());

app.use('/quizzes', quizRoutes);