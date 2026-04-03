import { Router } from 'express';
import { verifyToken } from '../middleware/auth';
import { bookAppointment, getUserAppointments } from '../controllers/appointment.controller';

const router = Router();

router.post('/book', verifyToken, bookAppointment);
router.get('/', verifyToken, getUserAppointments);

export default router;
