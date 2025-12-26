
// Stored Procedures Node.js Example
const express = require('express');
const mysql = require('mysql2/promise');
const app = express();
app.use(express.json());

// Basic Example: Call a stored procedure
app.get('/stored-proc/basic', async (req, res) => {
  const conn = await mysql.createConnection({host:'localhost', user:'root', database:'test'});
  const [rows] = await conn.query('CALL get_users()');
  await conn.end();
  res.json(rows);
});

// Advanced Example: Call a stored procedure with parameters
app.get('/stored-proc/advanced', async (req, res) => {
  const conn = await mysql.createConnection({host:'localhost', user:'root', database:'test'});
  // Example: CALL get_orders_by_user(1)
  const userId = req.query.user_id || 1;
  const [rows] = await conn.query('CALL get_orders_by_user(?)', [userId]);
  await conn.end();
  res.json(rows);
});

app.listen(7400, () => console.log('Stored procedures app running on 7400'));
