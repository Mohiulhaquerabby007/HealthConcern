import mongoose, { Document, Schema } from 'mongoose';

export interface IHospital extends Document {
  name: string;
  address: string;
  contact: string;
  location: {
    lat: number;
    lng: number;
  };
  specializations: string[];
  facilities: string[];
  pricing: {
    consultation: number;
    testBasePrice: number;
    surgeryAverage: number;
  };
  metrics: {
    hygiene: number; // 1-10
    hospitality: number; // 1-10
    wasteManagement: number; // 1-10
    pollution: number; // 1-10
    overallRating: number;
  };
  verified: boolean;
  adminId?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const HospitalSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    address: { type: String, required: true },
    contact: { type: String },
    location: {
      lat: { type: Number, required: true },
      lng: { type: Number, required: true }
    },
    specializations: [{ type: String }],
    facilities: [{ type: String }],
    pricing: {
      consultation: { type: Number, default: 0 },
      testBasePrice: { type: Number, default: 0 },
      surgeryAverage: { type: Number, default: 0 }
    },
    metrics: {
      hygiene: { type: Number, default: 5 },
      hospitality: { type: Number, default: 5 },
      wasteManagement: { type: Number, default: 5 },
      pollution: { type: Number, default: 5 },
      overallRating: { type: Number, default: 5 }
    },
    verified: { type: Boolean, default: false },
    adminId: { type: Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

// Create geospatial index for location searching
HospitalSchema.index({ location: '2dsphere' });

export default mongoose.model<IHospital>('Hospital', HospitalSchema);
