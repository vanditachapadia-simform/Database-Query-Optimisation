
// Monitoring Node.js Example
const express = require('express');
const mysql = require('mysql2/promise');
const app = express();
app.use(express.json());

// Basic Example: Show running queries
app.get('/processlist', async (req, res) => {
  const conn = await mysql.createConnection({host:'localhost', user:'root', database:'test'});
  const [rows] = await conn.execute('SHOW FULL PROCESSLIST');
  await conn.end();
  res.json(rows);
});

// Advanced Example: Show slow query log (requires MySQL config)
app.get('/slow-queries', async (req, res) => {
  const conn = await mysql.createConnection({host:'localhost', user:'root', database:'test'});
  const [rows] = await conn.execute('SHOW VARIABLES LIKE "slow_query_log"');
  await conn.end();
  res.json(rows);
});

app.listen(7800, () => console.log('Monitoring app running on 7800'));
