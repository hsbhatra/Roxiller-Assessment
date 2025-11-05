import express from 'express';
import { upsertRating, getStoreRatings } from '../controllers/ratingController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';

const router = express.Router();

// logged-in users can add/update ratings
router.post('/', authMiddleware, upsertRating);

// logged-in users can view store ratings
router.get('/store/:id', authMiddleware, getStoreRatings);

export default router;