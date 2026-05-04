import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import connectDB from './server/db.ts';
import { seedDatabase } from './server/seed.ts';
import authRoutes from './server/routes/auth.ts';
import itemRoutes from './server/routes/items.ts';
import aiRoutes from './server/routes/ai.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware
  app.use(cors());
  app.use(express.json({ limit: '10mb' }));

  // Request logger
  app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
  });

  // API Routes
  app.use('/api/auth', authRoutes);
  app.use('/api/items', itemRoutes);
  app.use('/api/ai', aiRoutes);

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  // Explicitly handle missing API routes to avoid returning HTML
  app.all(['/api', '/api/*'], (req, res) => {
    res.status(404).json({ 
      error: 'Not Found',
      message: `API route not found: ${req.method} ${req.originalUrl}`,
      tip: 'Ensure your frontend is calling the correct endpoint and the server is running.'
    });
  });

  // Global Error Handler for API
  app.use('/api', (err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error('API Error:', err);
    res.status(err.status || 500).json({
      error: 'Internal Server Error',
      message: err.message || 'An unexpected error occurred on the server.'
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));

    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
    
    // Connect to Database in the background
    connectDB().then(() => {
      seedDatabase();
    }).catch(err => {
      console.error('Initial DB connection failed:', err);
    });
  });
}

startServer();
