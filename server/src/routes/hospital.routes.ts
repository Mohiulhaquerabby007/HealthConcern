import { Router } from 'express';
import { verifyToken, requireRole } from '../middleware/auth';
import { getHospitals, createHospital } from '../controllers/hospital.controller';

const router = Router();

// Get list of hospitals with filters (Location, Specialization)
// Does not require explicit role other than being authenticated
router.get('/', verifyToken, getHospitals);

// Create Hospital (Only Admin or HospitalAdmin)
router.post('/', verifyToken, requireRole(['admin', 'hospitalAdmin']), createHospital);

export default router;
