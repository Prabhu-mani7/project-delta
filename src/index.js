import { buildServer } from './server.js';
import { getDb } from './db/index.js';

const port = process.env.PORT || 3000;
const db = await getDb();
const app = buildServer(db);

app.listen(port, () => {
  // structured JSON line:
  console.log(JSON.stringify({ msg: 'server started', port, commit: process.env.GIT_SHA || 'local' }));
});