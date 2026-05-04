import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI;

export const isConnected = () => mongoose.connection.readyState === 1;

const connectDB = async () => {
  if (!MONGODB_URI) {
    console.error('------------------------------------------------------------');
    console.error('CRITICAL: MONGODB_URI is not defined in Secrets.');
    console.error('To fix this:');
    console.error('1. Go to your MongoDB Atlas dashboard.');
    console.error('2. Get your connection string (mongodb+srv://...).');
    console.error('3. In AI Studio, open the "Secrets" panel (bottom left).');
    console.error('4. Add a new secret with name MONGODB_URI and your string as the value.');
    console.error('------------------------------------------------------------');
    return;
  }

  try {
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 5000, // Fail fast if can't connect
    });
    console.log('MongoDB Connected successfully');
  } catch (error: any) {
    console.error('MongoDB connection error:', error.message || error);
    
    if (error.message && error.message.includes('authentication failed')) {
      console.error('\n------------------------------------------------------------');
      console.error('AUTHENTICATION FAILED: Check your username and password.');
      console.error('1. Did you remove the < > brackets around the password?');
      console.error('2. If your password has special characters (@, #, etc.), you must URL-encode them.');
      console.error('3. Verify the user exists in MongoDB Atlas -> Database Access.');
      console.error('------------------------------------------------------------\n');
    }
  }
};

export default connectDB;
