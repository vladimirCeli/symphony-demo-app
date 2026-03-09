const express = require('express');
const app = express();
const healthRouter = require('./routes/health');

app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.json({ name: 'symphony-demo-app', version: '1.0.0' });
});

app.use('/health', healthRouter);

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
