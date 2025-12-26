
// N+1 Query Problem Node.js Example
const express = require('express');
const mysql = require('mysql2/promise');
const app = express();
app.use(express.json());

// Basic Example: Fetch all users (no N+1)
app.get('/users', async (req, res) => {
  const conn = await mysql.createConnection({host:'localhost', user:'root', database:'test'});
  const [users] = await conn.execute('SELECT * FROM users');
  await conn.end();
  res.json(users);
});

// Basic N+1 Problem Example
app.get('/nplus1/bad', async (req, res) => {
  const conn = await mysql.createConnection({host:'localhost', user:'root', database:'test'});
  const [users] = await conn.execute('SELECT * FROM users');
  const results = [];
  for (const user of users) {
    const [orders] = await conn.execute('SELECT * FROM orders WHERE user_id = ?', [user.id]);
    results.push({ ...user, orders });
  }
  await conn.end();
  res.json(results);
});

// Advanced Example: Avoid N+1 with JOIN
app.get('/nplus1/good', async (req, res) => {
  const conn = await mysql.createConnection({host:'localhost', user:'root', database:'test'});
  const [rows] = await conn.execute('SELECT users.*, orders.* FROM users LEFT JOIN orders ON users.id = orders.user_id');
  await conn.end();
  res.json(rows);
});

// Advanced Example: Batch query for orders
app.get('/nplus1/batch', async (req, res) => {
  const conn = await mysql.createConnection({host:'localhost', user:'root', database:'test'});
  const [users] = await conn.execute('SELECT * FROM users');
  const userIds = users.map(u => u.id);
  const [orders] = await conn.query('SELECT * FROM orders WHERE user_id IN (?)', [userIds]);
  const userMap = Object.fromEntries(users.map(u => [u.id, {...u, orders: []}]));
  for (const order of orders) {
    userMap[order.user_id].orders.push(order);
  }
  await conn.end();
  res.json(Object.values(userMap));
});

app.listen(7300, () => console.log('N+1 app running on 7300'));
