import mongoose from 'mongoose';

export const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI || '';

  if (!mongoUri || mongoUri.includes('<') || mongoUri.includes('password')) {
    console.warn('⚠️  MONGO_URI not configured. Running in demo mode without database.');
    return;
  }

  try {
    console.log('Connecting to MongoDB Atlas...');
    await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5000 });
    console.log('✅ MongoDB Atlas Connected!');
  } catch (error: any) {
    console.warn(`⚠️  MongoDB Atlas unreachable: ${error.message}`);
    console.warn('⚠️  Server running in demo mode — no data persistence.');
    // Gracefully continue — do NOT crash the server
  }
};
