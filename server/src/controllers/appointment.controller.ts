import { Request, Response } from 'express';
import Appointment from '../models/appointment.model';
import User from '../models/user.model';

export const bookAppointment = async (req: Request, res: Response): Promise<any> => {
  try {
    const userIdString = (req as any).user.user_id; 
    const user = await User.findOne({ firebaseUid: userIdString });
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });

    const { hospitalId, doctorId, date, reasonForVisit } = req.body;

    const newAppointment = new Appointment({
      userId: user._id,
      hospitalId,
      doctorId, // Optional
      date: new Date(date),
      reasonForVisit
    });

    await newAppointment.save();
    return res.status(201).json({ success: true, appointment: newAppointment });

  } catch (error) {
    return res.status(500).json({ success: false, message: 'Server error booking appointment' });
  }
};

export const getUserAppointments = async (req: Request, res: Response): Promise<any> => {
  try {
    const userIdString = (req as any).user.user_id; 
    const user = await User.findOne({ firebaseUid: userIdString });
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });

    const appointments = await Appointment.find({ userId: user._id }).sort({ date: 1 }).populate('hospitalId', 'name address');
    return res.status(200).json({ success: true, appointments });

  } catch (error) {
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};
