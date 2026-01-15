import { Sequelize } from 'sequelize';

export const sequelize = new Sequelize({
  dialect: process.env.DB_DIALECT as any || 'sqlite',
  storage: process.env.DB_STORAGE || 'database.sqlite',
  logging: false,
});
