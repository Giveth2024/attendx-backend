const pool = require('../config/db');

async function createCoursesTable() {
  const query = `
    CREATE TABLE IF NOT EXISTS courses (
      id INT AUTO_INCREMENT PRIMARY KEY,
      course_code VARCHAR(50) NOT NULL,
      course_name VARCHAR(255) NOT NULL,
      faculty VARCHAR(100),
      lecturer_id INT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;

  try {
    await pool.query(query);
    console.log("✅ Courses table checked/created successfully");
  } catch (err) {
    console.error("❌ Error creating Courses table:", err);
  }
}

module.exports = { createCoursesTable };
