const express = require('express');
const { getConnection } = require('../db/mysql');

const router = express.Router();

// 1NF: Eliminate repeating groups
router.post('/1nf', async (req, res) => {
  try {
    const conn = await getConnection();
    await conn.execute('CREATE TABLE IF NOT EXISTS users_1nf (id INT, phone VARCHAR(20))');
    await conn.end();
    res.json({ message: '1NF table created!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2NF: Remove partial dependencies
router.post('/2nf', async (req, res) => {
  try {
    const conn = await getConnection();
    await conn.execute('CREATE TABLE IF NOT EXISTS orders_2nf (order_id INT, product_id INT)');
    await conn.execute('CREATE TABLE IF NOT EXISTS products_2nf (product_id INT, product_name VARCHAR(50))');
    await conn.end();
    res.json({ message: '2NF tables created!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3NF: Remove transitive dependencies
router.post('/3nf', async (req, res) => {
  try {
    const conn = await getConnection();
    await conn.execute('CREATE TABLE IF NOT EXISTS students_3nf (student_id INT, advisor_id INT)');
    await conn.execute('CREATE TABLE IF NOT EXISTS advisors_3nf (advisor_id INT, advisor_name VARCHAR(50))');
    await conn.end();
    res.json({ message: '3NF tables created!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// BCNF: Every determinant is a candidate key
router.post('/bcnf', async (req, res) => {
  try {
    const conn = await getConnection();
    await conn.execute('CREATE TABLE IF NOT EXISTS courses_bcnf (course VARCHAR(50), instructor VARCHAR(50), PRIMARY KEY(course, instructor))');
    await conn.execute('CREATE TABLE IF NOT EXISTS instructors_bcnf (instructor VARCHAR(50), room VARCHAR(50))');
    await conn.end();
    res.json({ message: 'BCNF tables created!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Denormalization: Combine tables
router.post('/denormalize', async (req, res) => {
  try {
    const conn = await getConnection();
    await conn.execute('CREATE TABLE IF NOT EXISTS user_address_denorm (user_id INT, name VARCHAR(50), address VARCHAR(100))');
    await conn.end();
    res.json({ message: 'Denormalized table created!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
