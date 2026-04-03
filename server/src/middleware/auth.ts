import { Request, Response, NextFunction } from 'express';
import admin, { initFirebase } from '../config/firebase';

initFirebase();

export interface AuthRequest extends Request {
  user?: admin.auth.DecodedIdToken;
  userRole?: string;
}

export const verifyToken = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ success: false, message: 'No token provided' });
  }

  try {
    const decodedToken = await admin.auth().verifyIdToken(token);
    req.user = decodedToken;
    // Assuming role is stored in custom claims, or we fetch from MongoDB in next middleware
    next();
  } catch (error) {
    console.error('Error verifying auth token', error);
    return res.status(401).json({ success: false, message: 'Unauthorized, invalid token' });
  }
};

export const requireRole = (roles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    // In a full implementation, you'd fetch the user role from DB or decoded token claims here
    // For now we assume a custom claim `role` exists
    const userRole = req.user?.role || 'user'; // default to user
    req.userRole = userRole;

    if (!roles.includes(userRole)) {
      return res.status(403).json({ success: false, message: 'Forbidden, insufficient permissions' });
    }
    next();
  };
};
