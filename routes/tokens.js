const express = require('express');
const router = express.Router();
const pool = require('../config/db'); // your MySQL pool
const crypto = require('crypto');

// Helper: Generate random token
function generateToken() {
  return crypto.randomBytes(16).toString('hex'); // 32 chars
}

// POST /tokens/generate
router.post('/generate', (req, res) => {
  const { student_id, device_hash, browser, os, device_model} = req.body;
  // console.log("Received data:", req.body);

  if (!student_id || !device_hash || !browser || !os || !device_model) {
    return res.status(400).json({
      success: false,
      message: "Missing student_id or device_hash or browser or os or device_model"
    });
  }

  const token = generateToken();
  const expires_at = new Date(Date.now() + 15 * 1000); // 15 seconds from now

  const insertSql = `
    INSERT INTO tokens (token, student_id, device_hash, browser, os, device_model, expires_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  pool.query(insertSql, [token, student_id, device_hash, browser, os, device_model, expires_at], (err, result) => {
    if (err) {
      console.error("Insert Error:", err);
      return res.status(500).json({ success: false, message: "Database insert error" });
    }
  });
  // Send response only after successful insert
  return res.json({
    success: true,
    message: "Token inserted successfully",
    token: token,
    expires_at: expires_at
  });
});

module.exports = router;
