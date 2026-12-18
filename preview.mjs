// Makes preview/: a copy of dist/ with relative links (…/index.html), so the whole site can be clicked
// through as a private Claude artifact before anything goes live. Run after `node build.mjs`.
import { cpSync, rmSync, readdirSync, statSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';

const SRC = 'dist', OUT = 'preview';
rmSync(OUT, { recursive: true, force: true });
cpSync(SRC, OUT, { recursive: true });
const SEARCH = '<meta name="claude:search" content="A private preview of the KDM (Kedem) website in English and Hebrew: a cobalt cover with the KDM wordmark, a portfolio of schools, fellowships and public programs, a manifesto, and a journal. Click through every page before it goes live.">';
const NOTE = '<p style="position:fixed;z-index:99;inset-block-end:12px;inset-inline-start:12px;margin:0;background:#15171F;color:#F6F1E7;font:500 12px/1 \'IBM Plex Sans Hebrew\',sans-serif;padding:8px 10px">Private preview · not live</p>';

const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const fix = (file, root) => {
  const up = relative(dirname(file), OUT) || '.';
  return (s) => s.replace(/(href|src)="\/(?!\/)([^"#]*)"/g, (m, a, p) => {
    if (p === '' || p.endsWith('/')) p += 'index.html';
    return `${a}="${up}/${p}"`;
  });
};
for (const f of walk(OUT)) {
  if (f.endsWith('.html')) {
    let s = fix(f)(readFileSync(f, 'utf8'));
    s = s.replace('</title>', `</title>\n${SEARCH}`).replace('</body>', `${NOTE}\n</body>`);
    writeFileSync(f, s);
  } else if (f.endsWith('.css')) {
    writeFileSync(f, readFileSync(f, 'utf8').replace(/url\('\/([^']+)'\)/g, "url('$1')"));
  }
}
// The artifact opens index.html: the English home, re-rooted.
writeFileSync(join(OUT, 'index.html'), readFileSync(join(OUT, 'en/index.html'), 'utf8').replace(/(href|src)="\.\.\//g, '$1="'));
rmSync(join(OUT, 'sitemap.xml')); rmSync(join(OUT, 'robots.txt'));
console.log('preview/ ready');
