const request = require('supertest');
const app = require('../app');
describe('TMDb proxy', () => {
  it('popular works', async () => {
    const res = await request(app).get('/tmdb/popular');
    expect(res.status).toBe(200);
    expect(res.body.results).toBeDefined();
  });
});
