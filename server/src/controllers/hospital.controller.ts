import { Request, Response } from 'express';
import Hospital from '../models/hospital.model';

export const getHospitals = async (req: Request, res: Response): Promise<any> => {
  try {
    const { disease, specialization, lat, lng, radius } = req.query;

    let query: any = {};

    if (specialization) {
      query.specializations = { $in: [new RegExp(specialization as string, 'i')] };
    }
    // Note: If disease query is provided, we can map disease to specialization via GPT or vector search
    // Using simple text match here for demonstration

    let hospitals = await Hospital.find(query);

    // Simplistic distance filtering for demo if lat/lng are provided
    if (lat && lng && radius) {
      const userLat = parseFloat(lat as string);
      const userLng = parseFloat(lng as string);
      const rad = parseFloat(radius as string); // in km roughly

      hospitals = hospitals.filter(h => {
        const dLat = Math.abs(h.location.lat - userLat);
        const dLng = Math.abs(h.location.lng - userLng);
        // Simple pythagorean distance mapping (not true geographic but fast)
        const dist = Math.sqrt(dLat * dLat + dLng * dLng) * 111; 
        return dist <= rad;
      });
    }

    return res.status(200).json({ success: true, hospitals });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Server error fetching hospitals' });
  }
};

export const createHospital = async (req: Request, res: Response): Promise<any> => {
  try {
     // In real app, check if req.userRole === 'admin' or 'hospitalAdmin'
     const body = req.body;
     const newHospital = new Hospital(body);
     await newHospital.save();
     
     return res.status(201).json({ success: true, hospital: newHospital });
  } catch (error) {
     return res.status(500).json({ success: false, message: 'Error creating hospital' });
  }
};
