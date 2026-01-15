import 'dotenv/config';
import { app } from './app';
import { sequelize } from './db';
import './models';

const PORT = process.env.PORT ? parseInt(process.env.PORT) : 4444;

sequelize.sync().then(() => {
  app.listen(PORT, () =>
    console.log(`Server running on port ${PORT}`)
  );
});
