import express from 'express';
import {
  getDashboardStats,
  getStoresList,
  getUsersList,
  createUserByAdmin,
  getUserDetails
} from '../controllers/adminController.js';
import { authMiddleware, permit } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Protect all routes below: admin-only
router.use(authMiddleware, permit('admin'));

// Dashboard totals
router.get('/dashboard', getDashboardStats);
// Stores listing
router.get('/stores', getStoresList);
// Users listing
router.get('/users', getUsersList);
// Create user by admin
router.post('/users', createUserByAdmin);
// Get single user details
router.get('/users/:id', getUserDetails);

export default router;
