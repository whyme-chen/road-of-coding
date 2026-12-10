/**
 * 本地预览构建产物：把 /road-of-coding/* 映射到 .vuepress/dist-v2/*
 * 仅用于本地验证，不参与站点构建
 */
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(process.env.DIST_DIR || '.vuepress/dist-v4');
const PREFIX = '/road-of-coding/';
const PORT = 8091;

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'application/javascript',
  '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.json': 'application/json',
};

http.createServer((req, res) => {
  let urlPath = decodeURIComponent(req.url.split('?')[0]);
  if (urlPath.startsWith(PREFIX)) urlPath = urlPath.slice(PREFIX.length);
  if (urlPath === '/' || urlPath === '') urlPath = 'index.html';

  let file = path.join(ROOT, urlPath);
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    // 尝试 .html 后缀
    if (fs.existsSync(file + '.html')) file += '.html';
    else if (fs.existsSync(path.join(file, 'index.html'))) file = path.join(file, 'index.html');
    else { res.writeHead(404); res.end('Not found: ' + urlPath); return; }
  }
  const ext = path.extname(file);
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
}).listen(PORT, () => console.log(`Serving ${ROOT} at http://localhost:${PORT}${PREFIX}`));
