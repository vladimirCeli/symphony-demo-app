const request = require('supertest');
const app = require('../src/app');
const versionRouter = require('../src/routes/version');

app.use('/api', versionRouter);

describe('GET /api/version', () => {
  it('should return package.json info', async () => {
    const res = await request(app).get('/api/version');
    expect(res.status).toBe(200);
    expect(res.body.name).toBe('symphony-demo-app');
    expect(res.body.version).toBe('1.0.0');
    expect(res.body.description).toBe('Demo app for Symphony orchestration');
  });
});
