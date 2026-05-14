const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'visiontrack-finance',
    timestamp: new Date().toISOString()
  });
});

try {
  const apiRoutes = require('./routes/apiRoutes');
  app.use('/api', apiRoutes);
} catch (err) {
  // Keep the app bootable while legacy routes are repaired incrementally.
  app.get('/api/status', (_req, res) => {
    res.status(200).json({
      status: 'degraded',
      message: 'Legacy API routes are not fully available yet.',
      error: err.message
    });
  });
}

module.exports = app;
