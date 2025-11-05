import express from 'express';
import { createStore, listStores } from '../controllers/storeController.js';
import { authMiddleware, permit } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Only logged-in users can view
router.get('/', authMiddleware, listStores);

// Only admin can create stores
router.post('/', authMiddleware, permit('admin'), createStore);

export default router;