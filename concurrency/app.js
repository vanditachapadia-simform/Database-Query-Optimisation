
// Concurrency and Locking Node.js Example
const express = require('express');
const mysql = require('mysql2/promise');
const app = express();
app.use(express.json());

// Basic Example: Simple transaction
app.get('/transaction/basic', async (req, res) => {
  const conn = await mysql.createConnection({host:'localhost', user:'root', database:'test'});
  await conn.beginTransaction();
  await conn.execute('UPDATE users SET age = age + 1 WHERE id = 1');
  await conn.commit();
  await conn.end();
  res.json({ message: 'Transaction committed' });
});

// Advanced Example: Locking with FOR UPDATE
app.get('/lock/advanced', async (req, res) => {
  const conn = await mysql.createConnection({host:'localhost', user:'root', database:'test'});
  await conn.beginTransaction();
  await conn.execute('SELECT * FROM users FOR UPDATE');
  setTimeout(async () => {
    await conn.commit();
    await conn.end();
    res.json({ message: 'Transaction committed after lock' });
  }, 5000);
});

app.listen(7700, () => console.log('Concurrency app running on 7700'));
