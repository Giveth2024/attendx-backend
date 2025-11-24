const pool = require('../config/db');

async function createAttendanceTable() {
  const query = `
    CREATE TABLE IF NOT EXISTS attendance (
      id INT AUTO_INCREMENT PRIMARY KEY,

      -- Student info
      student_id VARCHAR(50) NOT NULL,
      course_code VARCHAR(20) NOT NULL,

      -- Lecture session info
      lesson_id INT NOT NULL,
      scan_time DATETIME NOT NULL,
      lecture_start DATETIME NOT NULL,
      lecture_end DATETIME NOT NULL,
      location VARCHAR(100) NOT NULL,

      -- Student device info (device binding)
      student_device_hash VARCHAR(255) NOT NULL,
      student_device_model VARCHAR(100),
      student_os VARCHAR(100),
      student_browser VARCHAR(100),

      -- Scanner device info
      scanner_device_hash VARCHAR(255),
      scanner_device_model VARCHAR(100),
      scanner_os VARCHAR(100),
      scanner_browser VARCHAR(100),

      -- QR code info
      qr_token VARCHAR(255) NOT NULL,
      qr_generated_at DATETIME NOT NULL,
      qr_expires_at DATETIME NOT NULL,

      -- Attendance status
      status ENUM('Present', 'Absent', 'None') DEFAULT 'Absent',

      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

      FOREIGN KEY (student_id) REFERENCES students(student_id)
    );
  `;

  try {
    await pool.query(query);
    console.log("✅ New Attendance table created successfully");
  } catch (err) {
    console.error("❌ Error creating Attendance table:", err);
  }
}

module.exports = { createAttendanceTable };
