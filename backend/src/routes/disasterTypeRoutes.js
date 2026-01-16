import express from 'express';
import {
  getAllDisasterTypes,
  getDisasterTypeById,
  createDisasterType,
  updateDisasterType,
  deleteDisasterType,
} from '../controllers/disasterTypeController.js';
import { authUser, authAdmin } from '../middlewares/authUser.js';
import { uploadIcon } from '../utils/upload.js';

const router = express.Router();

router.get('/', getAllDisasterTypes);
router.get('/:id', getDisasterTypeById);
router.post('/', authUser, authAdmin, uploadIcon.single('icon'), createDisasterType);
router.put('/:id', authUser, authAdmin, uploadIcon.single('icon'), updateDisasterType);
router.delete('/:id', authUser, authAdmin, deleteDisasterType);

export default router;

