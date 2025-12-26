const express = require('express');
const { getConnection } = require('../db/mysql');

const router = express.Router();

// Create single-column index
router.post('/single', async (req, res) => {
  try {
    const conn = await getConnection();
    await conn.execute('CREATE INDEX idx_name ON users(name)');
    await conn.end();
    res.json({ message: 'Single-column index created!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create composite index
router.post('/composite', async (req, res) => {
  try {
    const conn = await getConnection();
    await conn.execute('CREATE INDEX idx_name_age ON users(name, age)');
    await conn.end();
    res.json({ message: 'Composite index created!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create unique index
router.post('/unique', async (req, res) => {
  try {
    const conn = await getConnection();
    await conn.execute('CREATE UNIQUE INDEX idx_email ON users(email)');
    await conn.end();
    res.json({ message: 'Unique index created!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create full-text index
router.post('/fulltext', async (req, res) => {
  try {
    const conn = await getConnection();
    await conn.execute('CREATE FULLTEXT INDEX idx_content ON articles(content)');
    await conn.end();
    res.json({ message: 'Full-text index created!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create spatial index
router.post('/spatial', async (req, res) => {
  try {
    const conn = await getConnection();
    await conn.execute('CREATE SPATIAL INDEX idx_location ON places(location)');
    await conn.end();
    res.json({ message: 'Spatial index created!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
