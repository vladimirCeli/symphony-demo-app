const express = require('express');
const app = express();

app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.json({ name: 'symphony-demo-app', version: '1.0.0' });
});

// TODO: Add health endpoint (SER-XX)
// TODO: Add user registration (SER-XX)
// TODO: Add login endpoint (SER-XX)
// TODO: Add logging middleware (SER-XX)

module.exports = app;

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}
