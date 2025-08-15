// server.js
// This line should be at the very top of your main file
// require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db'); // Import the connection function

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(cors());

// A simple GET route to confirm the server is running
app.get('/', (req, res) => {
  res.send('Server is running!');
});

// Start the server
// First, connect to the database, then listen for requests.
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
});
