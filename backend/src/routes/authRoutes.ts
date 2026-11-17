import { Router } from 'express';
import { login, getMe, logout } from '../controllers/authController';
import { authenticateToken } from '../middleware/auth';
import { loginLimiter } from '../middleware/rateLimiter';

const router = Router();

router.post('/login', loginLimiter, login);
router.post('/logout', logout);
router.get('/me', authenticateToken, getMe);

export default router;
