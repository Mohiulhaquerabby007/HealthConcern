import { Router } from 'express';
import { verifyToken } from '../middleware/auth';
import { diagnoseSymptoms } from '../controllers/ai.controller';

const router = Router();

// /api/ai/diagnose
router.post('/diagnose', verifyToken, diagnoseSymptoms);

export default router;
