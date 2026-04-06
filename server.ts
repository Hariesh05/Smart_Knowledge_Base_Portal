import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { errorHandler } from './backend/middleware/errorHandler';

// Google OAuth imports
import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import pool from './backend/config/db.ts';
import jwt from 'jsonwebtoken';
import rateLimit from 'express-rate-limit';
import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';

// Routes
import authRoutes from './backend/routes/authRoutes';
import articleRoutes from './backend/routes/articleRoutes';
import categoryRoutes from './backend/routes/categoryRoutes';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Security & Middleware
  app.use(helmet({
    contentSecurityPolicy: false, // Disable for development with Vite
  }));
  app.use(cors());
  app.use(express.json());

  // Passport initialization
  app.use(passport.initialize());

  // Rate limiting
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 200,
    message: 'Too many requests from this IP, please try again later.'
  });
  app.use(limiter);

  // Google OAuth Strategy
  passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID || '',
    clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
    callbackURL: '/api/auth/google/callback',
  }, async (accessToken, refreshToken, profile, done) => {
    try {
      // Check if user exists
      const [users]: any = await pool.query('SELECT * FROM users WHERE email = ?', [profile.emails[0].value]);
      let user = users[0];
      if (!user) {
        // Create new user
        const name = profile.displayName || profile.emails[0].value;
        const email = profile.emails[0].value;
        const role = 'user';
        await pool.query('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)', [name, email, '', role]);
        const [newUsers]: any = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
        user = newUsers[0];
      }
      return done(null, user);
    } catch (err) {
      return done(err, null);
    }
  }));

  // Google OAuth routes
  app.get('/api/auth/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
  app.get('/api/auth/google/callback', passport.authenticate('google', { session: false, failureRedirect: '/' }), (req, res) => {
    // Generate JWT and send to frontend
    const user = req.user as any;
    const token = jwt.sign({ id: user.id, name: user.name, email: user.email, role: user.role }, process.env.JWT_SECRET || 'your_secret_key', { expiresIn: '1d' });
    // Redirect or respond with token
    // Redirect to the SPA route (HashRouter) so the frontend receives the token
    res.redirect(`/#/login?token=${token}`);
  });

  // API Routes
  app.use('/api/auth', authRoutes);
  app.use('/api/articles', articleRoutes);
  app.use('/api/categories', categoryRoutes);

  // Swagger setup
  const swaggerSpec = swaggerJsdoc({
    definition: {
      openapi: '3.0.0',
      info: { title: 'Smart Knowledge Base API', version: '1.0.0' },
    },
    apis: ['./backend/routes/*.ts', './backend/controllers/*.ts'],
  });
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

  // Error Handler
  app.use(errorHandler);

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    app.use(express.static('dist'));
    app.get('*', (req, res) => {
      res.sendFile('dist/index.html', { root: '.' });
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
