
// DB Config Tuning Node.js Example
const express = require('express');
const mysql = require('mysql2/promise');
const app = express();
app.use(express.json());

// Basic Example: Direct connection
app.get('/direct', async (req, res) => {
  const conn = await mysql.createConnection({host:'localhost', user:'root', database:'test'});
  const [rows] = await conn.query('SELECT 1');
  await conn.end();
  res.json(rows);
});

// Advanced Example: Connection pool
const pool = mysql.createPool({host:'localhost', user:'root', database:'test', connectionLimit: 10});
app.get('/pool', async (req, res) => {
  const [rows] = await pool.query('SELECT 1');
  res.json(rows);
});

app.listen(7500, () => console.log('DB config app running on 7500'));
