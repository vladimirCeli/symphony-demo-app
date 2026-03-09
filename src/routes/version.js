const express = require('express');
const app = express();
const packageJson = require('../../package.json');

const router = express.Router();

router.get('/version', (req, res) => {
  res.json({
    name: packageJson.name,
    version: packageJson.version,
    description: packageJson.description
  });
});

module.exports = router;
