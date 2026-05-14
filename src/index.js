const app = require('./app');

const PORT = Number(process.env.PORT || 3000);

if (require.main === module) {
  const server = app.listen(PORT, () => {
    console.log(`VisionTrack-Finance API listening on port ${PORT}`);
  });

  process.on('SIGTERM', () => server.close(() => process.exit(0)));
  process.on('SIGINT', () => server.close(() => process.exit(0)));
}

module.exports = app;
