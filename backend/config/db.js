const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']); // Override default DNS to resolve MongoDB Atlas SRV records

const mongoose = require('mongoose');

let isMongoConnected = false;

const connectDB = async () => {
  try {
    const connUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/automobile_service';
    console.log(`Attempting to connect to MongoDB at ${connUri}...`);
    // Connect with a short timeout to prevent blocking application start if MongoDB server isn't running
    await mongoose.connect(connUri, {
      serverSelectionTimeoutMS: 3000
    });
    isMongoConnected = true;
    console.log('MongoDB connection established successfully!');
  } catch (error) {
    console.warn('\n=============================================================');
    console.warn('WARNING: MongoDB connection failed! ');
    console.warn('REASON:', error.message);
    console.warn('SYSTEM MODE: Automatically falling back to local JSON database storage.');
    console.warn('All data will be saved inside the backend/data/ directory.');
    console.warn('=============================================================\n');
    isMongoConnected = false;
  }
};

const getMongoStatus = () => isMongoConnected;

module.exports = { connectDB, getMongoStatus };
