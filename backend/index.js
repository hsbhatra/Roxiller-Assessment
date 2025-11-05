import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { sequelize } from './src/models/index.js';
import { errorHandler } from './src/middlewares/errorHandler.js';
import routes from './src/routes/routes.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Mount all routes under /api
app.use('/api', routes);

// Health check
app.get('/', (req, res) => res.json({ message: 'Backend running' }));

// Global error handler
app.use(errorHandler);

const PORT = process.env.PORT || 4000;
(async () => {
  try {
    await sequelize.sync({ alter: true });
    app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
})();