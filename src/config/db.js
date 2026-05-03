require('dotenv').config()
const mongoose = require("mongoose");
const logger = require('./logger')

const connectDB = async () => {
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    const message = "MONGODB_URI is missing in environment variables";
    logger.error(message);
    throw new Error(message);
  }

  try {
    mongoose.set("bufferCommands", false);
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000,
    });
    logger.info("MONGODB connected");
    return mongoose.connection;
  } catch (error) {
    logger.error("MONGODB connection failed " + error.message);
    throw error;
  }
};

module.exports = connectDB;
