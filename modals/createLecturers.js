const pool = require('../config/db');

async function createLecturersTable() {
  const query = `
    CREATE TABLE IF NOT EXISTS lecturers (
      id INT AUTO_INCREMENT PRIMARY KEY,
      lecturer_name VARCHAR(255) NOT NULL,
      email VARCHAR(150) UNIQUE,
      phone_number VARCHAR(20),
      faculty VARCHAR(100),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;

  try {
    await pool.query(query);
    console.log("✅ Lecturers table checked/created successfully");
  } catch (err) {
    console.error("❌ Error creating Lecturers table:", err);
  }
}

module.exports = { createLecturersTable };
