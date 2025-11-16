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

// ===============================
//  SCAN ATTENDANCE ENDPOINT
// ===============================

router.post("/scan", async (req, res) => {
  const { studentID, course_id, date, status } = req.body;

  // ----------- Validate Required Fields -----------
  if (!studentID || !course_id || !date || !status) {
    return res.status(400).json({
      message: "Missing required fields (studentID, course_id, date, status)",
    });
  }

  try {
    // ----------- Convert ISO date → MySQL DATE -----------
    const formattedDate = new Date(date).toISOString().split("T")[0];

    // ----------- Validate Student -----------
    const [student] = await pool.query(
      "SELECT * FROM students WHERE student_id = ?",
      [studentID]
    );

    if (student.length === 0) {
      return res.status(404).json({ message: "Student not found." });
    }

    // ----------- Validate Course -----------
    const [course] = await pool.query(
      "SELECT * FROM courses WHERE id = ?",
      [course_id]
    );

    if (course.length === 0) {
      return res.status(404).json({ message: "Course not found." });
    }

    // ----------- Check Duplicate (same student, course, date) -----------
    const [existing] = await pool.query(
      "SELECT * FROM attendance WHERE student_id = ? AND course_id = ? AND date = ?",
      [studentID, course_id, formattedDate]
    );

    if (existing.length > 0) {
      return res.status(409).json({
        message: "Attendance already recorded for today.",
      });
    }

    // ----------- Insert Attendance -----------
    await pool.query(
      "INSERT INTO attendance (student_id, course_id, date, status, created_at) VALUES (?, ?, ?, ?, NOW())",
      [studentID, course_id, formattedDate, status]
    );

    // ----------- Successful Response -----------
    return res.status(200).json({
      message: "Attendance recorded successfully.",
      data: {
        studentID,
        course_id,
        date: formattedDate,
        status,
      },
    });

  } catch (err) {
    console.error("Attendance Scan Error:", err);
    return res.status(500).json({
      message: "Server error. Could not record attendance.",
      error: err.message,
    });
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
