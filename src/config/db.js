require('dotenv').config()
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log("MONGODB connected");
  } catch (error) {
    console.log("MONGODB connection failed" + error.message);
  }
};

module.exports = connectDB;
