const request = require('supertest');
const app = require('../app');
describe('Auth Google', () => {
  it('returns access_token', async () => {
    const res = await request(app).post('/auth/google').send({ idToken: 'abc' });
    expect(res.status).toBe(200);
    expect(res.body.access_token).toBeDefined();
  });
  it('400 when no idToken', async () => {
    const res = await request(app).post('/auth/google').send({});
    expect(res.status).toBe(400);
  });
});
