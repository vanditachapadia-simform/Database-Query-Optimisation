const express = require('express');
const { getPgClient } = require('../db/pg');
const { getMysqlConnection } = require('../db/mysql');

const router = express.Router();

// PostgreSQL query plan
router.get('/pg', async (req, res) => {
  try {
    const client = await getPgClient();
    const result = await client.query('EXPLAIN SELECT * FROM users WHERE age > 30');
    await client.end();
    res.json({ plan: result.rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// MySQL query plan
router.get('/mysql', async (req, res) => {
  try {
    const conn = await getMysqlConnection();
    const [rows] = await conn.execute('EXPLAIN SELECT * FROM users WHERE age > 30');
    await conn.end();
    res.json({ plan: rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

// --- Advanced Query Planning Endpoints ---

// Cost Estimation (PostgreSQL)
router.get('/pg/cost', async (req, res) => {
  try {
    const client = await getPgClient();
    const result = await client.query("EXPLAIN (COSTS TRUE) SELECT * FROM users WHERE age > 30");
    await client.end();
    res.json({ plan: result.rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Join Order (PostgreSQL)
router.get('/pg/join-order', async (req, res) => {
  try {
    const client = await getPgClient();
    const result = await client.query("EXPLAIN SELECT * FROM orders JOIN users ON orders.user_id = users.id");
    await client.end();
    res.json({ plan: result.rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Index Usage (PostgreSQL)
router.get('/pg/index-usage', async (req, res) => {
  try {
    const client = await getPgClient();
    const result = await client.query("EXPLAIN SELECT * FROM users WHERE name = 'Alice'");
    await client.end();
    res.json({ plan: result.rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Parallelism (PostgreSQL)
router.get('/pg/parallel', async (req, res) => {
  try {
    const client = await getPgClient();
    const result = await client.query("EXPLAIN SELECT * FROM large_table");
    await client.end();
    res.json({ plan: result.rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
