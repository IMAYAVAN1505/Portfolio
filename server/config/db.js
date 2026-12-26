import mongoose from 'mongoose';

let memoryServer = null;

const connectDB = async () => {
  let mongoUri = process.env.MONGO_URI;
  let isMemory = false;

  if (!mongoUri) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('MONGO_URI is not defined in environment variables.');
    }

    const { MongoMemoryServer } = await import('mongodb-memory-server');
    memoryServer = await MongoMemoryServer.create();
    mongoUri = memoryServer.getUri();
    isMemory = true;
    console.log('MONGO_URI not set — started local in-memory MongoDB for development.');
  }

  const conn = await mongoose.connect(mongoUri, {
    serverSelectionTimeoutMS: 10000,
  });

  console.log(`MongoDB connected: ${conn.connection.host}`);
  return { conn, isMemory };
};

export default connectDB;
