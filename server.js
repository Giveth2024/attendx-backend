// Import express
const express = require('express');
const cors = require('cors');

// Initialize express app
const app = express();
const PORT = 5000;

// Use CORS middleware
app.use(cors());

// Define a route
app.get('/', (req, res) => {
  res.json({ message: '✅ Server is Running...' });
});

// Start the server
app.listen(PORT, () => {
  console.log(`✅ Server is Running on http://localhost:${PORT}`);
});

