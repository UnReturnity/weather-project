import express from 'express';
import { register, login, getMe } from '../controllers/authController.js';
import { authUser } from '../middlewares/authUser.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', authUser, getMe);

export default router;

