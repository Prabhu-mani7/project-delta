import express from 'express';
import pinoHttp from 'pino-http';
import client from 'prom-client';
import todosRouter from './routes/todos.js';

export function buildServer(db) {
  const app = express();

  app.use(pinoHttp({ redact: ['req.headers.authorization'] })); // JSON logs
  app.use(express.json());

  // Prometheus metrics
  const register = new client.Registry();
  client.collectDefaultMetrics({ register });
  const httpRequestDuration = new client.Histogram({
    name: 'http_request_duration_seconds',
    help: 'request duration',
    labelNames: ['method', 'route', 'code'],
    buckets: [0.05, 0.1, 0.3, 0.5, 1, 2, 5]
  });
  register.registerMetric(httpRequestDuration);

  // route timing middleware
  app.use((req, res, next) => {
    const end = httpRequestDuration.startTimer({ method: req.method });
    res.on('finish', () => end({ route: req.route?.path || req.path, code: res.statusCode }));
    next();
  });

  // healthz
  app.get('/healthz', (req, res) => {
    res.json({ status: 'ok', commit: process.env.GIT_SHA || 'local' });
  });

  app.use('/api/v1/todos', todosRouter(db));

  // metrics
  app.get('/metrics', async (req, res) => {
    res.set('Content-Type', register.contentType);
    res.end(await register.metrics());
  });

  return app;
}
