// Entry point for the Normalization Node.js project
require('dotenv').config();
const express = require('express');
const { port } = require('./config');
const normalizeRoutes = require('./routes');

const app = express();
app.use(express.json());

// Health check
app.get('/health', (req, res) => res.send('OK'));

// Normalization routes
app.use('/normalize', normalizeRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal Server Error' });
});

app.listen(port, () => {
  console.log(`Normalization project listening at http://localhost:${port}`);
});
