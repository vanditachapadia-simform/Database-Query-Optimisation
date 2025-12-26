
// Joins Optimization Node.js Example
const express = require('express');
const mysql = require('mysql2/promise');
const app = express();
app.use(express.json());

// Basic Example: INNER JOIN
app.get('/join/inner', async (req, res) => {
  const conn = await mysql.createConnection({host:'localhost', user:'root', database:'test'});
  const [rows] = await conn.execute('SELECT * FROM orders INNER JOIN users ON orders.user_id = users.id');
  await conn.end();
  res.json(rows);
});

// Basic Example: LEFT JOIN
app.get('/join/left', async (req, res) => {
  const conn = await mysql.createConnection({host:'localhost', user:'root', database:'test'});
  const [rows] = await conn.execute('SELECT * FROM users LEFT JOIN orders ON users.id = orders.user_id');
  await conn.end();
  res.json(rows);
});

// Advanced Example: Join with conditions and filtering
app.get('/join/advanced', async (req, res) => {
  const conn = await mysql.createConnection({host:'localhost', user:'root', database:'test'});
  const [rows] = await conn.execute('SELECT u.name, COUNT(o.id) as order_count FROM users u LEFT JOIN orders o ON u.id = o.user_id GROUP BY u.id');
  await conn.end();
  res.json(rows);
});

app.listen(7100, () => console.log('Joins app running on 7100'));
