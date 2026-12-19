// Tiny static server for dist/. No dependencies.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname, normalize } from 'node:path';

const ROOT = join(process.cwd(), 'dist');
const PORT = Number(process.env.PORT) || 8080;
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml',
};

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  const host = (req.headers.host || '').toLowerCase();

  // Bare domain → www (if the registrar can't forward it).
  if (host === 'kedem.world') {
    res.writeHead(301, { Location: `https://www.kedem.world${url.pathname}${url.search}` });
    return res.end();
  }
  if (url.pathname === '/health') { res.writeHead(200); return res.end('ok'); }

  // Old addresses from the first version of the site.
  // Pages that were retired (19 Dec 2026): adult learning, the Institute, Ideas → home; Contact → under People.
  const GONE = { toldot: '2pt1/', stage: 'bama/', contact: 'people/#contact', learning: '', institute: '', ideas: '' };
  const m = url.pathname.match(/^\/(en|he)\/(toldot|stage|contact|learning|institute|ideas)(\/.*)?$/);
  const moved = m ? `/${m[1]}/${GONE[m[2]]}` : url.pathname;
  if (moved !== url.pathname) { res.writeHead(301, { Location: moved }); return res.end(); }

  // "/" → the visitor's language (Hebrew if their browser prefers it).
  if (url.pathname === '/') {
    const he = /^he|,\s*he/i.test(req.headers['accept-language'] || '');
    res.writeHead(302, { Location: he ? '/he/' : '/en/', Vary: 'Accept-Language' });
    return res.end();
  }

  let path = normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, '');
  if (path.endsWith('/')) path += 'index.html';
  let file = join(ROOT, path);
  if (!file.startsWith(ROOT)) { res.writeHead(400); return res.end(); }
  try {
    const s = await stat(file);
    if (s.isDirectory()) {
      res.writeHead(301, { Location: `${url.pathname}/` });
      return res.end();
    }
  } catch {
    // /en/stage → /en/stage/ when that page exists
    try { await stat(join(file, 'index.html')); res.writeHead(301, { Location: `${url.pathname}/` }); return res.end(); } catch {}
    const lang = url.pathname.startsWith('/he') ? 'he' : 'en';
    res.writeHead(302, { Location: `/${lang}/` });
    return res.end();
  }
  const body = await readFile(file);
  const ext = extname(file);
  res.writeHead(200, {
    'Content-Type': TYPES[ext] || 'application/octet-stream',
    'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600',
    'X-Content-Type-Options': 'nosniff',
  });
  res.end(body);
}).listen(PORT, () => console.log(`kedem.world on :${PORT}`));
