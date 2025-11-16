const pool = require('../config/db');

async function createStudentsTable() {
  const query = `
    CREATE TABLE IF NOT EXISTS students (
      id INT AUTO_INCREMENT PRIMARY KEY,
      student_id VARCHAR(50) NOT NULL UNIQUE,
      full_name VARCHAR(255) NOT NULL,
      age INT,
      date_of_birth DATE,
      nationality VARCHAR(100),
      gender VARCHAR(20),
      course VARCHAR(100),
      faculty VARCHAR(100),
      email VARCHAR(150) UNIQUE,
      campus VARCHAR(100),
      phone_number VARCHAR(20),
      password VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;

  try {
    await pool.query(query);
    console.log("✅ Students table checked/created successfully");
  } catch (err) {
    console.error("❌ Error creating Students table:", err);
  }
}

module.exports = {
  createStudentsTable
};
