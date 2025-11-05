import express from 'express';
import { getOwnerDashboard } from '../controllers/storeOwnerController.js';
import { authMiddleware, permit } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Only store owners can access these routes
router.use(authMiddleware, permit('store_owner'));

router.get('/dashboard', getOwnerDashboard);

export default router;