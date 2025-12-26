// Entry point for the Profiling Node.js project
require('dotenv').config();
const express = require('express');
const { port } = require('./config');
const profileRoutes = require('./routes');

const app = express();
app.use(express.json());

// Health check
app.get('/health', (req, res) => res.send('OK'));

// Profiling routes
app.use('/profile', profileRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal Server Error' });
});

app.listen(port, () => {
  console.log(`Profiling project listening at http://localhost:${port}`);
});
