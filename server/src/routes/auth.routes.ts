import { Router, Request, Response } from 'express';
import { verifyToken } from '../middleware/auth';
import User from '../models/user.model';

const router = Router();

// Endpoint for handling login/register from client (creating user in DB after Firebase auth)
router.post('/sync', verifyToken, async (req: Request, res: Response): Promise<any> => {
  try {
    const { email, name, picture, user_id } = (req as any).user;
    
    let user = await User.findOne({ firebaseUid: user_id });
    if (!user) {
      user = new User({
        firebaseUid: user_id,
        email,
        name: name || '',
        avatar: picture || '',
        role: 'user', // Defaults to user panel role
        healthScore: 100, // starting score
      });
      await user.save();
    }
    
    return res.status(200).json({ success: true, user });
  } catch (error) {
    console.error('Auth sync error:', error);
    return res.status(500).json({ success: false, message: 'Server Error' });
  }
});

export default router;
