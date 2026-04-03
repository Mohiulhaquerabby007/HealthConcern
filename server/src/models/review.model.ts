import mongoose, { Document, Schema } from 'mongoose';

export interface IReview extends Document {
  userId: mongoose.Types.ObjectId;
  hospitalId: mongoose.Types.ObjectId;
  metrics: {
    hygiene: number; // 1-10
    hospitality: number; // 1-10
    wasteManagement: number; // 1-10
    pollution: number; // 1-10
  };
  comment: string;
  proofUrl?: string; // Optional image proof
  verifiedByAuthority: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ReviewSchema: Schema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    hospitalId: { type: Schema.Types.ObjectId, ref: 'Hospital', required: true },
    metrics: {
      hygiene: { type: Number, min: 1, max: 10, required: true },
      hospitality: { type: Number, min: 1, max: 10, required: true },
      wasteManagement: { type: Number, min: 1, max: 10, required: true },
      pollution: { type: Number, min: 1, max: 10, required: true },
    },
    comment: { type: String, required: true },
    proofUrl: { type: String },
    verifiedByAuthority: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model<IReview>('Review', ReviewSchema);
