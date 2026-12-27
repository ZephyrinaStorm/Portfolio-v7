const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const pageNames = ['websites', 'discord', 'social', 'game-tags', 'bots', 'youtube', 'twitch', 'kick'];
const pages = new Map([['/', 'index.html'], ...pageNames.map(name => ['/' + name + '/', name + '/index.html'])]);
const aliases = new Map([['/index', '/'], ['/index.html', '/']]);
for (const name of pageNames) {
  const canonical = '/' + name + '/';
  for (const alias of ['/' + name, '/' + name + '.html', canonical + 'index.html']) aliases.set(alias, canonical);
}
const assets = new Map([
  ['/assets/styles.css', 'assets/styles.css'],
  ['/assets/style.css', 'assets/styles.css'],
  ['/assets/site.js', 'assets/site.js'],
  ['/assets/aqua-lizzard-logo.webp', 'assets/aqua-lizzard-logo.webp'],
]);
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.webp': 'image/webp' };

const server = http.createServer((req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  // Don't cache outdated routes or HTML after a deployment.
  res.setHeader('Cache-Control', 'no-cache');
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
  if (pathname === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(req.method === 'HEAD' ? undefined : JSON.stringify({status:'ok', version:'3.2.0'}));
  }
  if (aliases.has(pathname)) {
    res.writeHead(302, { Location: aliases.get(pathname) + url.search });
    return res.end();
  }
  const file = pages.get(pathname) || assets.get(pathname);
  if (!file) {
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    return res.end(req.method === 'HEAD' ? undefined : '<!doctype html><html lang="en"><title>Page not found | Aqua Lizzard</title><h1>Page not found</h1><p><a href="/">Return home</a></p></html>');
  }
  fs.readFile(path.join(__dirname, file), (err, data) => {
    if (err) {
      console.error('Unable to read:', file, err.code);
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Website file missing. Check that all folders were uploaded.');
    }
    res.writeHead(200, { 'Content-Type': types[path.extname(file)], 'Content-Length': data.length });
    res.end(req.method === 'HEAD' ? undefined : data);
  });
});
const port = Number(process.env.PORT || process.env.SERVER_PORT || 3000);
server.listen(port, '0.0.0.0', () => console.log(`Aqua Lizzard v3.2.0 listening on ${port}`));
