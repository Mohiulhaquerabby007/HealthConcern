import { Router } from 'express';
import { verifyToken } from '../middleware/auth';
import { verifyHygieneWithAI } from '../controllers/review.controller';

const router = Router();

// POST /api/reviews/verify-hygiene
router.post('/verify-hygiene', verifyToken, verifyHygieneWithAI);

export default router;
