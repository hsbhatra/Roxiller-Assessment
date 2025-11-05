import express from 'express';
import authRoutes from './authRoutes.js';
import storeRoutes from './storeRoutes.js';
import ratingRoutes from './ratingRoutes.js';
import adminRoutes from './adminRoutes.js';
import storeOwnerRoutes from './storeOwnerRoutes.js';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/stores', storeRoutes);
router.use('/ratings', ratingRoutes);
router.use('/admin', adminRoutes);
router.use('/owner', storeOwnerRoutes);

export default router;