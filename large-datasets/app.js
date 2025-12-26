
// Large Datasets Node.js Example
const express = require('express');
const mysql = require('mysql2/promise');
const app = express();
app.use(express.json());

// Basic Example: Pagination with LIMIT/OFFSET
app.get('/paginate/basic', async (req, res) => {
  const { page = 1, size = 10 } = req.query;
  const offset = (page - 1) * size;
  const conn = await mysql.createConnection({host:'localhost', user:'root', database:'test'});
  const [rows] = await conn.execute('SELECT * FROM users LIMIT ? OFFSET ?', [Number(size), Number(offset)]);
  await conn.end();
  res.json(rows);
});

// Advanced Example: Keyset pagination
app.get('/paginate/keyset', async (req, res) => {
  const { lastId = 0, size = 10 } = req.query;
  const conn = await mysql.createConnection({host:'localhost', user:'root', database:'test'});
  const [rows] = await conn.execute('SELECT * FROM users WHERE id > ? ORDER BY id ASC LIMIT ?', [Number(lastId), Number(size)]);
  await conn.end();
  res.json(rows);
});

app.listen(7600, () => console.log('Large datasets app running on 7600'));
