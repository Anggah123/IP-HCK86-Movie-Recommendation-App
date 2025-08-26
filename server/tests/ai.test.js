const request = require('supertest');
const app = require('../app');
const { sign } = require('../helpers/jwt');
const { sequelize, User } = require('../models');

let token;
beforeAll(async () => {
  await sequelize.sync({ force: true });
  const user = await User.create({ name: 'B', email: 'b@b.com', googleId: 'gg' });
  token = sign({ id: user.id, email: user.email });
});
afterAll(async () => { await sequelize.close(); });

describe('AI recommendations', () => {
  it('returns recommendations', async () => {
    const res = await request(app).post('/ai/recommendations')
      .set('Authorization', 'Bearer ' + token)
      .send({ genre: 'Action', yearFrom: 2000, yearTo: 2020 });
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.recommendations)).toBe(true);
    expect(res.body.recommendations.length).toBeGreaterThan(0);
  });
});
