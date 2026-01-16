import express from 'express';
import { getWeather } from '../controllers/weatherController.js';
import { authUser } from '../middlewares/authUser.js';

const router = express.Router();

router.get('/', authUser, getWeather);

export default router;

