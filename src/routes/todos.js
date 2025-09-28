import { randomUUID } from 'node:crypto';
export default function todosRouter(db) {
  const express = (await import('express')).default;
  const router = express.Router();

  router.get('/', async (req, res) => {
    const items = await db.list();
    res.json(items);
  });

  router.post('/', async (req, res) => {
    const { title, done } = req.body || {};
    if (!title || typeof title !== 'string') {
      return res.status(400).json({ error: 'title is required string' });
    }
    const item = { id: randomUUID(), title, done: Boolean(done) };
    await db.create(item);
    res.status(201).json(item);
  });

  return router;
}