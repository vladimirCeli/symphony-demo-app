const express = require('express');
const router = express.Router();

router.get('/health', (req, res) => {
  const uptime = process.uptime();
  const timestamp = new Date().toISOString();
  res.json({ status: 'ok', timestamp, uptime_seconds: uptime });
});

module.exports = router;
