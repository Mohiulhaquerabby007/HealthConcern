import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  firebaseUid: string;
  email: string;
  name: string;
  avatar?: string;
  role: 'admin' | 'user' | 'authority' | 'hospitalAdmin' | 'urbanAdmin';
  healthScore: number;
  phone?: string;
  address?: string;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema: Schema = new Schema(
  {
    firebaseUid: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    avatar: { type: String },
    role: { 
      type: String, 
      enum: ['admin', 'user', 'authority', 'hospitalAdmin', 'urbanAdmin'], 
      default: 'user' 
    },
    healthScore: { type: Number, default: 100 },
    phone: { type: String },
    address: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model<IUser>('User', UserSchema);
