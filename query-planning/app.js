// Entry point for the Query Planning Node.js project
require('dotenv').config();
const express = require('express');
const { port } = require('./config');
const planRoutes = require('./routes');

const app = express();
app.use(express.json());

// Health check
app.get('/health', (req, res) => res.send('OK'));

// Query planning routes
app.use('/plan', planRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal Server Error' });
});

app.listen(port, () => {
  console.log(`Query planning project listening at http://localhost:${port}`);
});
