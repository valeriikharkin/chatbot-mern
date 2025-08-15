// db.js

// Import mongoose and dotenv for connection string
const mongoose = require('mongoose');
require('dotenv').config();

// Get the MongoDB connection URI from environment variables
const MONGODB_URI = process.env.MONGODB_URI;

// Function to connect to MongoDB
const connectDB = async () => {
  try {
    // Attempt to connect to the database
    await mongoose.connect(MONGODB_URI);
    console.log('MongoDB successfully connected!');
  } catch (err) {
    // Log any errors and exit the process if connection fails
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  }
};

// Export the connection function
module.exports = connectDB;