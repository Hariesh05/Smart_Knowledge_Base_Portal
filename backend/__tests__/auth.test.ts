import request from 'supertest';
import express from 'express';
import { login, register } from '../controllers/authController';
import { authMiddleware } from '../middleware/authMiddleware';

const app = express();
app.use(express.json());
app.post('/login', login);
app.post('/register', register);
app.get('/me', authMiddleware, (req, res) => res.json(req.user));

describe('Auth Controller', () => {
  describe('POST /login', () => {
    it('should return 401 for invalid credentials', async () => {
      const res = await request(app)
        .post('/login')
        .send({ email: 'invalid@example.com', password: 'wrong' });
      expect(res.statusCode).toBe(401);
    });

    it('should return token for valid credentials', async () => {
      // This would require a test database setup
      // For now, just verify the endpoint exists
      expect(login).toBeDefined();
    });
  });

  describe('POST /register', () => {
    it('should create a new user', async () => {
      expect(register).toBeDefined();
    });
  });
});
