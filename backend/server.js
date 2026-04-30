import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import cors from 'cors';
import dotenv from 'dotenv';
import { createProxyMiddleware } from 'http-proxy-middleware';
import pool, { initDB } from './config/db.js';

// Load env vars
dotenv.config();

import authRoutes from './routes/authRoutes.js';
import reportRoutes from './routes/reportRoutes.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function startServer() {
  // Initialize Database
  console.log('Initializing In-Memory store...');
  await initDB();
  
  // Auto-seed for sandbox convenience
  try {
    const bcrypt = await import('bcryptjs');
    const hashedPassword = await bcrypt.default.hash('123456', 10);
    const { users: inMemUsers } = await import('./config/db.js');
    if (inMemUsers.length === 0) {
      inMemUsers.push({
        id: 1,
        username: 'Eco Admin',
        email: 'admin@eco.com',
        password_hash: hashedPassword,
        role: 'admin',
        eco_points: 5000,
        created_at: new Date()
      });
      inMemUsers.push({
        id: 2,
        username: 'Eco Warrior',
        email: 'user@eco.com',
        password_hash: hashedPassword,
        role: 'user',
        eco_points: 1250,
        created_at: new Date()
      });
      console.log('Sandbox users seeded automatically.');
    }
  } catch (seedErr) {
    console.error('Auto-seed failed:', seedErr);
  }
  
  const app = express();
  const PORT = 5000;

  app.use(cors({
    origin: '*', // Allow all for development simplicity in this environment
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
  }));
  app.use(express.json());

  // Proxy for AI Microservice (Python)
  app.use('/ai-api', createProxyMiddleware({ 
    target: 'http://localhost:8000', 
    changeOrigin: true,
    pathRewrite: { '^/ai-api': '/api' }
  }));

  // Request logging
  app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
  });

  app.get('/api/db-test', async (req, res) => {
    try {
      res.json({ status: 'connected', mode: 'in-memory', time: new Date() });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  app.get('/api/seed', async (req, res) => {
    try {
      const bcrypt = await import('bcryptjs');
      const hashedPassword = await bcrypt.default.hash('123456', 10);
      
      const { users: inMemUsers } = await import('./config/db.js');
      
      if (!inMemUsers.find(u => u.email === 'admin@eco.com')) {
        inMemUsers.push({
          id: inMemUsers.length + 1,
          username: 'Eco Admin',
          email: 'admin@eco.com',
          password_hash: hashedPassword,
          role: 'admin',
          eco_points: 5000,
          created_at: new Date()
        });
      }

      if (!inMemUsers.find(u => u.email === 'user@eco.com')) {
        inMemUsers.push({
          id: inMemUsers.length + 1,
          username: 'Eco Warrior',
          email: 'user@eco.com',
          password_hash: hashedPassword,
          role: 'user',
          eco_points: 1250,
          created_at: new Date()
        });
      }

      res.json({ message: 'Memory store seeded successfully!' });
    } catch (err) {
      console.error('Seeding Error:', err);
      res.status(500).json({ error: err.message });
    }
  });

  // Mount API Routes
  app.use('/api/auth', authRoutes);
  app.use('/api/reports', reportRoutes);

  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'EcoTrack API is running' });
  });

  // Root Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    
  } else {
    const distPath = path.join(__dirname, '../dist');
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`EcoTrack server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
});
