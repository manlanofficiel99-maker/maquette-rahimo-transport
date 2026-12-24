// Petit serveur local pour l'aperçu : node source/serveur.js
const http = require('http'), fs = require('fs'), path = require('path'), R = path.join(__dirname, '..', 'site');
const T = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2' };
http.createServer((q, s) => { const f = path.normalize(path.join(R, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'))); if (!f.startsWith(R + path.sep) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { s.writeHead(404); return s.end('Introuvable'); } s.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); fs.createReadStream(f).pipe(s); }).listen(4173, '127.0.0.1');
