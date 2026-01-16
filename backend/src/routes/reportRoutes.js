import express from 'express';
import {
  getAllReports,
  getReportById,
  createReport,
  updateReport,
  deleteReport,
} from '../controllers/reportController.js';
import { authUser } from '../middlewares/authUser.js';
import { uploadReport } from '../utils/upload.js';

const router = express.Router();

router.get('/', authUser, getAllReports);
router.get('/:id', authUser, getReportById);
router.post('/', authUser, uploadReport.single('image'), createReport);
router.put('/:id', authUser, uploadReport.single('image'), updateReport);
router.delete('/:id', authUser, deleteReport);

export default router;

