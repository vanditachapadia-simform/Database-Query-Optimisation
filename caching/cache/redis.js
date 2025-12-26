const redis = require('redis');
const { redisUrl } = require('../config');
const client = redis.createClient({ url: redisUrl });
client.on('error', (err) => console.error('Redis error:', err));
client.connect();
module.exports = client;
