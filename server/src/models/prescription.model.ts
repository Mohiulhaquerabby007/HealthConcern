import mongoose, { Document, Schema } from 'mongoose';

export interface IPrescription extends Document {
  userId: mongoose.Types.ObjectId;
  doctorName?: string;
  date?: Date;
  imageUrl: string;
  medicines: Array<{
    name: string;
    dosage: string;
  }>;
  embeddedId?: string; // Pinecone vector ID
  createdAt: Date;
  updatedAt: Date;
}

const PrescriptionSchema: Schema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    doctorName: { type: String },
    date: { type: Date },
    imageUrl: { type: String, required: true },
    medicines: [
      {
        name: { type: String },
        dosage: { type: String },
      }
    ],
    embeddedId: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model<IPrescription>('Prescription', PrescriptionSchema);
