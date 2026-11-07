import http from 'node:http';
import { readFile, realpath, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const project = fileURLToPath(new URL('../', import.meta.url));
const root = await realpath(path.resolve(project, process.argv[2] ?? '.'));
const port = Number(process.env.PORT ?? 4321);
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml' };
const server = http.createServer(async (request, response) => {
  try {
    if (!['GET', 'HEAD'].includes(request.method)) {
      response.writeHead(405, { Allow: 'GET, HEAD' }).end();
      return;
    }
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const segments = pathname.split('/').filter(Boolean);
    if (segments.some((part) => part.startsWith('.') || part.includes('\\'))) throw new Error('Chemin interdit');
    const filename = await realpath(path.join(root, ...segments, pathname.endsWith('/') ? 'index.html' : ''));
    if (!filename.startsWith(root + path.sep) || !(await stat(filename)).isFile()) throw new Error('Introuvable');
    const body = await readFile(filename);
    response.writeHead(200, {
      'Content-Type': `${types[path.extname(filename)] ?? 'application/octet-stream'}; charset=utf-8`,
      'Content-Length': body.length,
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    });
    response.end(request.method === 'HEAD' ? undefined : body);
  } catch {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Page introuvable.');
  }
});
server.on('error', (error) => { console.error(error.message); process.exitCode = 1; });
server.listen(port, '127.0.0.1', () => console.log(`Site local : http://127.0.0.1:${port}`));
