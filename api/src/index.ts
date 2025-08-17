import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';

// Import routes
import authRoutes from './routes/auth.js';
import meRoutes from './routes/me.js';
import statusRoutes from './routes/status.js';
import statusesRoutes from './routes/statuses.js';

// Import middleware
import { authMiddleware } from './middleware/auth.js';

const app = express();

// Middleware
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true,
}));

// Health check route
app.get('/health', (req, res) => {
  res.json({ ok: true });
});

// Public routes
app.use('/auth', authRoutes);

// Protected routes
app.use('/me', authMiddleware, meRoutes);
app.use('/status', authMiddleware, statusRoutes);
app.use('/statuses', authMiddleware, statusesRoutes);

// Error handling middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

if (process.env.NODE_ENV !== 'test') {
  const port = Number(process.env.PORT ?? 4000);
  app.listen(port, () => console.log(`[api] listening on http://localhost:${port}`));
}

export default app; 