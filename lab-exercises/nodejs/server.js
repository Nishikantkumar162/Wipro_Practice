// Basic Node.js HTTP server (built-in `http` module only, no dependencies).
// Run: npm start   then visit http://localhost:3000/students
const http = require('node:http');
const { students } = require('./students');

const PORT = process.env.PORT || 3000;

function sendJson(res, status, body) {
  const payload = JSON.stringify(body);
  res.writeHead(status, { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(payload) });
  res.end(payload);
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  console.log(`${req.method} ${url.pathname}`);

  if (req.method !== 'GET') return sendJson(res, 405, { error: 'Method not allowed' });
  if (url.pathname === '/health') return sendJson(res, 200, { status: 'UP', service: 'student-node-server' });
  if (url.pathname === '/' ) return sendJson(res, 200, {
    message: 'Student Node.js server', endpoints: ['GET /health', 'GET /students', 'GET /students/:id'] });
  if (url.pathname === '/students') {
    const dept = url.searchParams.get('department');
    const list = dept ? students.filter(s => s.department.toLowerCase() === dept.toLowerCase()) : students;
    return sendJson(res, 200, list);
  }
  const match = url.pathname.match(/^\/students\/(\d+)$/);
  if (match) {
    const student = students.find(s => s.id === Number(match[1]));
    return student ? sendJson(res, 200, student)
                   : sendJson(res, 404, { error: `Student ${match[1]} not found` });
  }
  return sendJson(res, 404, { error: 'Route not found' });
});

if (require.main === module) {
  server.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
}
module.exports = server;
