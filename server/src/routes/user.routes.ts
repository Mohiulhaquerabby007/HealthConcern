import { Router, Request, Response } from 'express';
import { verifyToken } from '../middleware/auth';
import User from '../models/user.model';

const router = Router();

router.get('/profile', verifyToken, async (req: Request, res: Response): Promise<any> => {
  try {
    const { user_id } = (req as any).user;
    const user = await User.findOne({ firebaseUid: user_id });
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    return res.status(200).json({ success: true, user });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Server Error' });
  }
});

export default router;
