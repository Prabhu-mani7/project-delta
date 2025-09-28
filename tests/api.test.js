import request from 'supertest';
import { buildServer } from '../src/server.js';
import { memoryDb } from '../src/db/memory.js';

let app;
beforeAll(async () => { app = buildServer(memoryDb()); });

test('GET /healthz', async () => {
  const res = await request(app).get('/healthz');
  expect(res.status).toBe(200);
  expect(res.body.status).toBe('ok');
  expect(typeof res.body.commit).toBe('string');
});

test('POST /api/v1/todos happy path', async () => {
  const res = await request(app).post('/api/v1/todos').send({ title: 'first' });
  expect(res.status).toBe(201);
  expect(res.body.title).toBe('first');
  expect(res.body.done).toBe(false);
});

test('GET /api/v1/todos list', async () => {
  const res = await request(app).get('/api/v1/todos');
  expect(res.status).toBe(200);
  expect(Array.isArray(res.body)).toBe(true);
});

test('POST /api/v1/todos negative: validation', async () => {
  const res = await request(app).post('/api/v1/todos').send({ title: 123 });
  expect(res.status).toBe(400);
});