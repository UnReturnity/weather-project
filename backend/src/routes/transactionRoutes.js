import express from 'express';
import {
  getAllTransactions,
  topUp,
  upgradePremium,
} from '../controllers/transactionController.js';
import { authUser } from '../middlewares/authUser.js';

const router = express.Router();

router.get('/', authUser, getAllTransactions);
router.post('/topup', authUser, topUp);
router.post('/upgrade', authUser, upgradePremium);

export default router;

