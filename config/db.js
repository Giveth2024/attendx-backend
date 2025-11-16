const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: "mysql-30d2e1d7-givendarian-74a9.g.aivencloud.com",
  port: 25879,
  user: "avnadmin",
  password: process.env.AIVEN_PASSWORD,
  database: "attendx"
});

module.exports = pool;
