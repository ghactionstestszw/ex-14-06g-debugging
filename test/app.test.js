const test = require('node:test');
const assert = require('node:assert');
const { createServer } = require('../src/app');

test('GET /api/todos returns a list', async (t) => {
  const server = createServer();
  await new Promise((resolve) => server.listen(0, resolve));
  t.after(() => server.close());
  const res = await fetch(`http://127.0.0.1:${server.address().port}/api/todos`);
  assert.strictEqual(res.status, 200);
  assert.ok(Array.isArray(await res.json()));
});
