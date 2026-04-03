import { Router } from 'express';
import { verifyToken } from '../middleware/auth';
import { upload } from '../middleware/upload';
import { uploadPrescription, getUserPrescriptions } from '../controllers/prescription.controller';

const router = Router();

// Upload a new prescription (Image to OCR to DB to Vector)
router.post('/upload', verifyToken, upload.single('prescriptionImage'), uploadPrescription);

// Get the user's prescriptions
router.get('/', verifyToken, getUserPrescriptions);

export default router;
