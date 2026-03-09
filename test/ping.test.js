const request = require('supertest');
const app = require('../src/app');
const pingRouter = require('../src/routes/ping');

app.use('/api', pingRouter);

describe('GET /api/ping', () => {
  it('should return { message: pong }', async () => {
    const res = await request(app).get('/api/ping');
    expect(res.status).toBe(200);
    expect(res.body.message).toBe('pong');
  });
});
