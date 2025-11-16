const pool = require('../config/db');

async function testDB() {
  try {
    const [rows] = await pool.query("SELECT NOW() AS time");
    console.log("DB Connected Successfully! Happy Coding:) ");
    console.log("DB Connected! Time:", rows[0].time);
  } catch (error) {
    console.error("Database Error:", error);
  }
}

module.exports = testDB;
