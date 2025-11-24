const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// Verify endpoint
router.post('/verify', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  try {
    // Check if the student exists
    const [rows] = await pool.query(
      "SELECT student_id, password FROM students WHERE email = ?",
      [email]
    );

    if (rows.length === 0) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const student = rows[0];

    // Compare passwords (plain text for now)
    if (student.password !== password) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Successful authentication
    res.json({
      studentID: student.student_id,
      message: "Authentication was successfully done"
    });

  } catch (err) {
    console.error("Error in /verify:", err);
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/verify-student", async (req, res) => {
  const { student_id } = req.body;
  console.log("Verifying student_id:", student_id);

  if (!student_id) {
    return res.status(400).json({ message: "student_id is required" });
  }

  try {
    const [rows] = await pool.query(
      "SELECT * FROM students WHERE student_id = ?",
      [student_id]
    );

    if (rows.length === 0) {
      return res.json({ exists: false });
    }

    return res.json({ exists: true, student: rows[0] });
  } catch (err) {
    console.error("Verify Student Error:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
});


// ===============================
//  SCAN ATTENDANCE ENDPOINT
// ===============================
router.post("/scan", async (req, res) => {
  const payload = req.body;

  const {
    student_id,
    course_code,
    lesson_id,
    scan_time,
    lecture_start,
    lecture_end,
    location,
    student_device_hash,
    student_device_model,
    student_os,
    student_browser,
    scanner_device_hash,
    scanner_device_model,
    scanner_os,
    scanner_browser,
    qr_token,
    qr_generated_at,
    qr_expires_at,
    status,
  } = payload;

  if (!student_id || !course_code || !qr_token || !scan_time) {
    return res.status(400).json({ message: "Missing required fields." });
  }

  try {
    // ----------- Verify student exists -----------
    const [student] = await pool.query(
      "SELECT * FROM students WHERE student_id = ?",
      [student_id]
    );

    if (student.length === 0) {
      return res.status(404).json({ message: "Student not found." });
    }

    // ----------- Verify QR token exists and unused -----------
    const [tokenRow] = await pool.query(
      "SELECT * FROM tokens WHERE token = ? AND used = 0",
      [qr_token]
    );

    if (tokenRow.length === 0) {
      return res.status(400).json({ message: "QR token invalid or already used." });
    }

    // ----------- Insert attendance -----------
    await pool.query(
      `INSERT INTO attendance (
        student_id, course_code, lesson_id, scan_time, lecture_start, lecture_end, location,
        student_device_hash, student_device_model, student_os, student_browser,
        scanner_device_hash, scanner_device_model, scanner_os, scanner_browser,
        qr_token, qr_generated_at, qr_expires_at, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        student_id, course_code, lesson_id, scan_time, lecture_start, lecture_end, location,
        student_device_hash, student_device_model, student_os, student_browser,
        scanner_device_hash, scanner_device_model, scanner_os, scanner_browser,
        qr_token, qr_generated_at, qr_expires_at, status,
      ]
    );

    // ----------- Mark token as used -----------
    await pool.query(
      "UPDATE tokens SET used = 1 WHERE token = ?",
      [qr_token]
    );

    return res.status(200).json({
      message: "Attendance recorded successfully.",
      student: student[0],
      attendance: payload,
    });

  } catch (err) {
    console.error("Attendance Scan Error:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
});


router.get("/lectures/upcoming", async (req, res) => {
  const { course_code } = req.query;
  const today = new Date().toISOString().split("T")[0];
  console.log("Fetching upcoming lecture for course_code:", course_code);

  const query = `
    SELECT * FROM lectures 
    WHERE course_code = ? 
      AND lecture_date >= ? 
    ORDER BY lecture_date ASC, start_time ASC
    LIMIT 1
  `;
  try {
    const [lecture] = await pool.query(query, [course_code, today]);
    console.log("Upcoming lecture result:", [lecture]);
    if (!lecture.length) return res.status(404).json({ message: "No upcoming lectures." });
    return res.json({ lecture: lecture[0] });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});


// Fetch attendance for a student
router.get("/my-attendance/:studentID", async (req, res) => {
  const { studentID } = req.params;

  if (!studentID) {
    return res.status(400).json({ message: "StudentID is required" });
  }

  try {
    const [attendance] = await pool.query(
      `SELECT a.id, a.course_id, c.course_name, a.date, a.status
       FROM attendance a
       JOIN courses c ON a.course_id = c.id
       WHERE a.student_id = ?
       ORDER BY a.date DESC`,
      [studentID]
    );

    return res.status(200).json({ data: attendance });
  } catch (err) {
    console.error("Fetch Attendance Error:", err);
    return res.status(500).json({
      message: "Server error. Could not fetch attendance.",
      error: err.message,
    });
  }
});

// GET /profile?studentID=UMU-2024-102004
router.get("/profile", async (req, res) => {
  try {
    const { studentID } = req.query;

    if (!studentID) {
      return res.status(400).json({ message: "studentID is required" });
    }

    const [rows] = await pool.query(
      "SELECT id, student_id, full_name, age, date_of_birth, nationality, gender, course, faculty, email, campus, phone_number, created_at FROM students WHERE student_id = ?",
      [studentID]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Student not found" });
    }

    return res.json(rows[0]);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
