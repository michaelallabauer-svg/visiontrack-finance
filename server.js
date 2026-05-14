const app = require('./src/app');

const PORT = Number(process.env.PORT || 3000);

function startServer(port = PORT) {
  return app.listen(port, () => {
    console.log(`VisionTrack-Finance API listening on port ${port}`);
  });
}

if (require.main === module) {
  startServer();
}

module.exports = { app, startServer };
