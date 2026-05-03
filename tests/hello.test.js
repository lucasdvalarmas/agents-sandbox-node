const request = require('supertest');
const { createApp } = require('../src/app');

describe('GET /hello', () => {
  it('responde 200 con body {msg:"world"} y Content-Type JSON', async () => {
    const res = await request(createApp()).get('/hello');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ msg: 'world' });
    expect(res.headers['content-type']).toMatch(/application\/json/);
  });

  it('POST /hello responde 404', async () => {
    const res = await request(createApp()).post('/hello');
    expect(res.status).toBe(404);
  });

  it('GET /helloo responde 404', async () => {
    const res = await request(createApp()).get('/helloo');
    expect(res.status).toBe(404);
  });
});
