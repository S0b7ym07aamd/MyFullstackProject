const mongoose = require('mongoose');

let isConnected = false;

const connectDB = async () => {
  try {
    const connStr = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/myproject_db';
    const conn = await mongoose.connect(connStr, {
      serverSelectionTimeoutMS: 2500
    });
    isConnected = true;
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    isConnected = false;
    console.log(`⚠️ MongoDB offline. Running with in-memory database mode.`);
  }
};

const getDbStatus = () => isConnected;

module.exports = { connectDB, getDbStatus };
