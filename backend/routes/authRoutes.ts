import express from 'express';
import { login, getMe, getUsers, register } from '../controllers/authController';
import { authMiddleware } from '../middleware/authMiddleware';
import { roleMiddleware } from '../middleware/roleMiddleware';

const router = express.Router();

router.post('/login', login);
router.post('/register', register);
router.get('/me', authMiddleware, getMe);
router.get('/users', authMiddleware, roleMiddleware(['admin']), getUsers);

export default router;
