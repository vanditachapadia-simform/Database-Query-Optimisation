
// Functions on Index Node.js Example
const express = require('express');
const mysql = require('mysql2/promise');
const app = express();
app.use(express.json());

// Basic Example: Index usage
app.get('/good', async (req, res) => {
  const conn = await mysql.createConnection({host:'localhost', user:'root', database:'test'});
  const [rows] = await conn.execute('EXPLAIN SELECT * FROM users WHERE name = "Alice"');
  await conn.end();
  res.json(rows);
});

// Advanced Example: Function on indexed column (no index used)
app.get('/bad', async (req, res) => {
  const conn = await mysql.createConnection({host:'localhost', user:'root', database:'test'});
  const [rows] = await conn.execute('EXPLAIN SELECT * FROM users WHERE LOWER(name) = "alice"');
  await conn.end();
  res.json(rows);
});

app.listen(7900, () => console.log('Functions on index app running on 7900'));
