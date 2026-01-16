import express from 'express';
import { getUserProfile } from '../controllers/userController.js';
import { authUser } from '../middlewares/authUser.js';

const router = express.Router();

router.get('/profile', authUser, getUserProfile);

export default router;

