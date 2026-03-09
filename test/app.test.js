const request = require('supertest');
const app = require('../src/app');

describe('GET /', () => {
  it('should return app info', async () => {
    const res = await request(app).get('/');
    expect(res.status).toBe(200);
    expect(res.body.name).toBe('symphony-demo-app');
    expect(res.body.version).toBe('1.0.0');
  });
});
