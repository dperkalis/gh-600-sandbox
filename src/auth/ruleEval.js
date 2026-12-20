import http from 'node:http';

export function startServer() {
  http.createServer((req, res) => {
    const expr = new URL(req.url, 'http://localhost').searchParams.get('rule');
    res.end(String(eval(expr)));
  }).listen(3000);
}
