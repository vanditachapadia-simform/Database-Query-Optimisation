
// Batch Processing Node.js Example
const express = require('express');
const mysql = require('mysql2/promise');
const app = express();
app.use(express.json());

// Basic Example: Single insert
app.post('/insert', async (req, res) => {
  const { name, age } = req.body;
  if (!name || !age) return res.status(400).json({ error: 'Name and age required' });
  const conn = await mysql.createConnection({host:'localhost', user:'root', database:'test'});
  await conn.query('INSERT INTO users (name, age) VALUES (?, ?)', [name, age]);
  await conn.end();
  res.json({ message: 'Single insert complete' });
});

// Advanced Example: Bulk insert
app.post('/bulk-insert', async (req, res) => {
  const users = req.body.users || [];
  if (!users.length) return res.status(400).json({ error: 'No users provided' });
  const conn = await mysql.createConnection({host:'localhost', user:'root', database:'test'});
  const values = users.map(u => [u.name, u.age]);
  await conn.query('INSERT INTO users (name, age) VALUES ?', [values]);
  await conn.end();
  res.json({ message: 'Bulk insert complete' });
});

app.listen(8000, () => console.log('Batch processing app running on 8000'));
