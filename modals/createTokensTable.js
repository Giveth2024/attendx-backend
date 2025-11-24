const pool = require('../config/db');

async function createTokensTable() {
  const query = `
    CREATE TABLE IF NOT EXISTS tokens (
      id INT AUTO_INCREMENT PRIMARY KEY,
      token VARCHAR(50) NOT NULL UNIQUE,
      student_id VARCHAR(50) NOT NULL,
      device_hash VARCHAR(255) NOT NULL,
      device_model VARCHAR(100),
      os VARCHAR(100),
      browser VARCHAR(100),
      generated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      expires_at TIMESTAMP NOT NULL,
      used BOOLEAN DEFAULT FALSE,
      FOREIGN KEY (student_id) REFERENCES students(student_id)
    );
  `;

  try {
    await pool.query(query);
    console.log("✅ tokens table created successfully");
  } catch (err) {
    console.error("❌ Error creating tokens table:", err);
  }
}

module.exports = { createTokensTable };
