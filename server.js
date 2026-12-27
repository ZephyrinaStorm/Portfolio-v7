const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const routes = new Map([
  ['/', 'index.html'],
  ...['websites', 'discord', 'social', 'game-tags', 'bots', 'youtube', 'twitch', 'kick']
    .map(name => ['/' + name, name + '.html']),
]);
const assets = new Map([
  ['/assets/styles.css', 'assets/styles.css'],
  ['/assets/site.js', 'assets/site.js'],
  ['/assets/aqua-lizzard-logo.webp', 'assets/aqua-lizzard-logo.webp'],
]);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.webp': 'image/webp',
};

const server = http.createServer((req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (!['GET', 'HEAD'].includes(req.method)) {
    res.writeHead(405, { Allow: 'GET, HEAD' });
    return res.end();
  }

  let url, pathname;
  try {
    url = new URL(req.url, 'http://localhost');
    pathname = decodeURIComponent(url.pathname);
  } catch {
    res.writeHead(400);
    return res.end('Bad request');
  }

  // Redirect old .html links and trailing-slash variants to canonical URLs.
  let canonical = pathname.replace(/\/+$/, '') || '/';
  if (canonical.endsWith('.html')) canonical = canonical.slice(0, -5);
  if (canonical === '/index') canonical = '/';
  if (routes.has(canonical) && canonical !== pathname) {
    res.writeHead(308, { Location: canonical + url.search });
    return res.end();
  }

  const relativeFile = routes.get(pathname) || assets.get(pathname);
  if (!relativeFile) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end(req.method === 'HEAD' ? undefined : 'Page not found');
  }

  fs.readFile(path.join(__dirname, relativeFile), (err, data) => {
    if (err) {
      res.writeHead(404);
      return res.end();
    }
    res.writeHead(200, {
      'Content-Type': types[path.extname(relativeFile)],
      'Content-Length': data.length,
    });
    res.end(req.method === 'HEAD' ? undefined : data);
  });
});

const port = Number(process.env.PORT || process.env.SERVER_PORT || 3000);
server.listen(port, '0.0.0.0', () => console.log(`Aqua Lizzard listening on ${port}`));
