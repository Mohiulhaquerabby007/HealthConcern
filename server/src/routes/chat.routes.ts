import { Router } from 'express';
import { verifyToken } from '../middleware/auth';
import { handleChat } from '../controllers/chat.controller';

const router = Router();

router.post('/', verifyToken, handleChat);

export default router;
