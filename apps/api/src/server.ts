import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';
import socialRoutes from './routes/socialRoutes.js';
import mediaRoutes from './routes/mediaRoutes.js';
import postRoutes from './routes/postRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';

dotenv.config();

export function createServer(): Express {
  const app = express();

  const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
  app.use(
    cors({
      origin: [frontendUrl, 'http://localhost:3000'],
      credentials: true,
    })
  );

  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true }));
  app.use(cookieParser());

  // Health check
  app.get('/health', (req: Request, res: Response) => {
    res.json({ status: 'ok', service: 'AutoPost API Server', timestamp: new Date().toISOString() });
  });

  // API v1 router mount
  const apiRouter = express.Router();
  apiRouter.use('/auth', authRoutes);
  apiRouter.use(socialRoutes);
  apiRouter.use(mediaRoutes);
  apiRouter.use(postRoutes);
  apiRouter.use(dashboardRoutes);

  app.use('/api/v1', apiRouter);

  // Global Error Handler
  app.use(errorHandler);

  return app;
}
