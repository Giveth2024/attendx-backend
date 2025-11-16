const pool = require('../config/db');

async function createAttendanceTable() {
  const query = `
    CREATE TABLE IF NOT EXISTS attendance (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id VARCHAR(50) NOT NULL,
    course_id INT NOT NULL,
    date DATE NOT NULL,
    status ENUM('Present', 'Absent') DEFAULT 'Absent',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES students(student_id),
    FOREIGN KEY (course_id) REFERENCES courses(id)
    );

  `;

  try {
    await pool.query(query);
    console.log("✅ Attendance table checked/created successfully");
  } catch (err) {
    console.error("❌ Error creating Attendance table:", err);
  }
}

module.exports = { createAttendanceTable };
