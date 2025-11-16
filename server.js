// Import express
const express = require('express');
const cors = require('cors');
const testDB = require('./functions/connect');
const attendXRoutes = require('./routes/attendx');
const { createStudentsTable } = require('./modals/createTables');
const { createCoursesTable } = require('./modals/createCourses');
const { createLecturersTable } = require('./modals/createLecturers');
const { createAttendanceTable } = require('./modals/createAttendance');

// Test database connection
testDB();

// Create Students table if it doesn't exist
createStudentsTable();
createCoursesTable();
createLecturersTable();
createAttendanceTable();

// Initialize express app
const app = express();
const PORT = 5000;

// Use CORS middleware
app.use(cors());

// Middleware to parse JSON bodies
app.use(express.json());

// Define a route
app.get('/', (req, res) => {
  res.json({ message: '✅ Server is Running...' });
});

// Use AttendX routes
app.use('/attendx', attendXRoutes);


// Start the server
app.listen(PORT, () => {
  console.log(`✅ Server is Running on http://localhost:${PORT}`);
});
