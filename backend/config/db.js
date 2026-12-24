const mongoose = require('mongoose');

/**
 * Connect to MongoDB using Mongoose.
 * Uses MONGO_URI from environment variables or falls back to local CampusComplaintDB.
 */
const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/CampusComplaintDB';

  try {
    const conn = await mongoose.connect(mongoUri);
    console.log(`MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
