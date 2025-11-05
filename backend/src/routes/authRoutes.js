import express from 'express';
import { authMiddleware } from '../middlewares/authMiddleware.js';
import { updatePassword } from '../controllers/userController.js';
import { signup, login } from '../controllers/authController.js';

const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);

// Logged-in users can update their password
router.put('/update-password', authMiddleware, updatePassword);

export default router;