const express = require('express');
const { getConnection } = require('../db/mysql');

const router = express.Router();

// Query profiling (MySQL)
router.get('/query', async (req, res) => {
  try {
    const conn = await getConnection();
    await conn.execute('SET PROFILING = 1');
    await conn.execute('SELECT * FROM users WHERE age > 30');
    const [rows] = await conn.execute('SHOW PROFILE FOR QUERY 1');
    await conn.end();
    res.json({ profile: rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Index profiling (MySQL)
router.get('/indexes', async (req, res) => {
  try {
    const conn = await getConnection();
    const [rows] = await conn.execute('SHOW INDEX FROM users');
    await conn.end();
    res.json({ indexes: rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
