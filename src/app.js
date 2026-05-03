const express = require('express');

function createApp() {
  const app = express();
  app.use(express.json());

  app.get('/health', (_req, res) => res.json({ status: 'ok' }));
  app.get('/hello', (_req, res) => res.json({ msg: 'world' }));

  return app;
}

module.exports = { createApp };
