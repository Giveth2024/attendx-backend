const pool = require('../config/db');

async function createClassLecturesTable() {
  const query = `
    CREATE TABLE IF NOT EXISTS lectures (
      id INT AUTO_INCREMENT PRIMARY KEY,

      -- Foreign keys
      course_id INT NOT NULL,
      lecturer_id INT NOT NULL,

      -- Lecture scheduling
      course_code VARCHAR(50) NOT NULL,
      lecture_date DATE NOT NULL,
      start_time DATETIME NOT NULL,
      end_time DATETIME NOT NULL,
      room VARCHAR(50) NOT NULL,

      status ENUM('Upcoming', 'Ongoing', 'Ended', 'Cancelled') DEFAULT 'Upcoming',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

      FOREIGN KEY (course_id) REFERENCES courses(id),
      FOREIGN KEY (lecturer_id) REFERENCES lecturers(id)
    );
  `;

  try {
    await pool.query(query);
    console.log("✅ Lectures table created successfully");
  } catch (err) {
    console.error("❌ Error creating Lectures table:", err);
  }
}

module.exports = { createClassLecturesTable };
