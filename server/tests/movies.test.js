const request = require('supertest');
const app = require('../app');
const { sign } = require('../helpers/jwt');
const { sequelize, User, SavedMovie } = require('../models');

let token;
beforeAll(async () => {
  await sequelize.sync({ force: true });
  const user = await User.create({ name: 'A', email: 'a@a.com', googleId: 'g' });
  token = sign({ id: user.id, email: user.email });
});
afterAll(async () => {
  await sequelize.close();
});

describe('Saved Movies CRUD', () => {
  let createdId;
  it('create', async () => {
    const res = await request(app).post('/movies')
      .set('Authorization', 'Bearer ' + token)
      .send({ tmdbId: 10, title: 'Tenet', year: 2020 });
    expect(res.status).toBe(201);
    createdId = res.body.id;
  });
  it('list', async () => {
    const res = await request(app).get('/movies').set('Authorization', 'Bearer ' + token);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
  it('get', async () => {
    const res = await request(app).get('/movies/' + createdId).set('Authorization', 'Bearer ' + token);
    expect(res.status).toBe(200);
    expect(res.body.id).toBe(createdId);
  });
  it('update', async () => {
    const res = await request(app).put('/movies/' + createdId).set('Authorization', 'Bearer ' + token).send({ note: 'ok' });
    expect(res.status).toBe(200);
    expect(res.body.note).toBe('ok');
  });
  it('delete', async () => {
    const res = await request(app).delete('/movies/' + createdId).set('Authorization', 'Bearer ' + token);
    expect(res.status).toBe(200);
  });
});
