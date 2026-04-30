require('dotenv').config()
const mongoose = require("mongoose");
const logger = require('./logger')

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    logger.info("MONGODB connected");
  } catch (error) {
    logger.error("MONGODB connection failed" + error.message);
  }
};

module.exports = connectDB;
