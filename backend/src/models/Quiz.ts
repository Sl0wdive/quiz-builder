import {
  DataTypes,
  Model,
  InferAttributes,
  InferCreationAttributes,
  CreationOptional,
  HasManyGetAssociationsMixin,
} from 'sequelize';
import { sequelize } from '../db';
import { Question } from './Question';

export class Quiz extends Model<
  InferAttributes<Quiz>,
  InferCreationAttributes<Quiz>
> {
  declare id: CreationOptional<number>;
  declare title: string;

  declare questions?: Question[];

  declare getQuestions: HasManyGetAssociationsMixin<Question>;
}

Quiz.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: 'quiz',
  }
);
