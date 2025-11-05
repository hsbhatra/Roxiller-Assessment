import express from 'express';
import {
  getDashboardStats,
  getStoresList,
  getUsersList
} from '../controllers/adminController.js';
import { authMiddleware, permit } from '../middlewares/authMiddleware.js';

const router = express.Router();

// All admin routes are protected and admin-only
router.use(authMiddleware, permit('admin'));

router.get('/dashboard', getDashboardStats);
router.get('/stores', getStoresList);
router.get('/users', getUsersList);

export default router;