const http = require('node:http');

const todos = [{ id: 1, title: 'Learn GitHub Actions', done: false }];

function sendJson(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
}

function createServer() {
  return http.createServer((req, res) => {
    if (req.method === 'GET' && req.url === '/api/todos') {
      return sendJson(res, 200, todos);
    }
    return sendJson(res, 404, { error: 'Not found' });
  });
}

module.exports = { createServer };
