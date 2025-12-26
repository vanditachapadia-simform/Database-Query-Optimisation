
// Scalable Node.js Caching Project Entry
require('dotenv').config();
const express = require('express');
const { port } = require('./config');
const userRoutes = require('./routes/user');

const app = express();

// Health check
app.get('/health', (req, res) => res.send('OK'));

// User cache routes
app.use('/user', userRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal Server Error' });
});

app.listen(port, () => {
  console.log(`Caching scalable app listening at http://localhost:${port}`);
});
