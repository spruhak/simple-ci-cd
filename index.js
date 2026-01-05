const http = require('http');

const PORT = 3000;

http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'text/plain'});
  res.end('CI/CD Auto Deployment Working 🔥');
}).listen(PORT);

console.log(`Server running on port ${PORT}`);
