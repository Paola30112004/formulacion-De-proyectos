import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.routes.js';
import exerciseRoutes from './routes/exercise.routes.js';
import { errorHandler } from './middlewares/error.middleware.js';

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/exercises', exerciseRoutes);

// Error Handling
app.use(errorHandler);

export default app;
