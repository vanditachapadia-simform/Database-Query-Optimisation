
// Filtering and Sorting Node.js Example
const express = require('express');
const mysql = require('mysql2/promise');
const app = express();
app.use(express.json());

// Basic Example: Simple filter
app.get('/filter/basic', async (req, res) => {
  const conn = await mysql.createConnection({host:'localhost', user:'root', database:'test'});
  const [rows] = await conn.execute('SELECT * FROM users WHERE age > 30');
  await conn.end();
  res.json(rows);
});

// Basic Example: Simple sort
app.get('/sort/basic', async (req, res) => {
  const conn = await mysql.createConnection({host:'localhost', user:'root', database:'test'});
  const [rows] = await conn.execute('SELECT * FROM users ORDER BY name');
  await conn.end();
  res.json(rows);
});

// Advanced Example: Filter, sort, and group
app.get('/filter/advanced', async (req, res) => {
  const conn = await mysql.createConnection({host:'localhost', user:'root', database:'test'});
  const [rows] = await conn.execute('SELECT age, COUNT(*) as count FROM users WHERE age > 20 GROUP BY age ORDER BY count DESC LIMIT 5');
  await conn.end();
  res.json(rows);
});

app.listen(7200, () => console.log('Filtering app running on 7200'));
