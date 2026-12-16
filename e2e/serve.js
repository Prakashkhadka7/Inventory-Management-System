// Serves the production build for the end-to-end tests, sending unknown routes to index.html like a real host.
const express = require('express');
const path = require('path');

const root = path.join(__dirname, '..', 'dist', 'e2e');
const port = Number(process.env.PORT) || 4300;

express()
  .use(express.static(root))
  .get('*', (_req, res) => res.sendFile(path.join(root, 'index.html')))
  .listen(port, () => console.log(`E2E server on http://localhost:${port}`));
