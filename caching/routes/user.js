const express = require('express');
const memoryCache = require('../cache/memory');
const redisClient = require('../cache/redis');
const db = require('../db/users');

const router = express.Router();

// In-memory cache route
router.get('/memory/:id', (req, res) => {
  const id = req.params.id;
  let user = memoryCache.get(id);
  if (user) {
    return res.json({ source: 'memory-cache', user });
  }
  user = db.getUser(id);
  if (user) memoryCache.set(id, user, 60);
  res.json({ source: 'db', user });
});

// Redis cache route
router.get('/redis/:id', async (req, res) => {
  const id = req.params.id;
  let reply = await redisClient.get(id);
  if (reply) {
    return res.json({ source: 'redis-cache', user: JSON.parse(reply) });
  }
  const user = db.getUser(id);
  if (user) await redisClient.set(id, JSON.stringify(user));
  res.json({ source: 'db', user });
});

module.exports = router;
