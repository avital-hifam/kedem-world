// Builds the static site into dist/{en,he}/… from src/content.mjs. No dependencies.
// Pages per language: home, /work/, /ideas/ (+ one article), /people/, /contact/, and one page per venture.
import { mkdirSync, writeFileSync, cpSync, rmSync } from 'node:fs';
import { COPY, SITE, PORTFOLIO, ALSO, VENTURES, SLUG, FIELDS, CONTACT_EMAIL, EMAILS } from './src/content.mjs';

const OUT = 'dist';
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync('public', OUT, { recursive: true });
cpSync('src/styles.css', `${OUT}/styles.css`);
cpSync('src/site.js', `${OUT}/site.js`);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const host = (u) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
const href = (t, path = '') => `/${t.lang}/${path ? `${path}/` : ''}`;
// → points onward (mirrors in Hebrew); ↗ leaves the site.
const ARR = '<span class="arrow" aria-hidden="true">→</span>';
const OUTA = '<span class="arrow arrow--out" aria-hidden="true">↗</span>';
const ext = (url, label, cls = 'link') => `<a class="${cls}" href="${url}" target="_blank" rel="noopener">${esc(label)} ${OUTA}</a>`;
const PAGES = []; // [lang, path] for the sitemap

// ---------- pieces ----------

// The institution's own visual field: never recoloured, never redrawn.
function field(t, key, { wide = false } = {}) {
  const f = FIELDS[key], v = t.ventures[key];
  const cls = `field field--${f.kind}${f.tone ? ` field--${f.tone}` : ''}${wide ? ' field--wide' : ''}`;
  if (f.kind === 'school') return `<div class="${cls}"><img src="/img/fields/school.svg" alt="${esc(v.fieldAlt)}" width="304" height="528"></div>`;
  if (f.kind === 'ivri') return `<div class="${cls}"><img src="/img/fields/ivri.webp" alt="${esc(v.fieldAlt)}" width="900" height="604"></div>`;
  const word = f.word[t.lang === 'he' ? 1 : 0];
  return `<div class="${cls}" aria-hidden="true"><span class="field__word${word.length > 5 ? ' field__word--long' : ''}">${esc(word)}</span></div>`;
}

function project(t, key, h = 'h3') {
  const v = t.ventures[key], f = FIELDS[key], to = href(t, SLUG[key]);
  return `
<article class="project">
  <a class="project__field" href="${to}" tabindex="-1" aria-hidden="true">${field(t, key)}</a>
  <div class="project__body">
    <${h} class="project__name"><a href="${to}">${esc(v.name)}</a></${h}>
    <p class="project__line">${esc(v.line)}</p>
    <p class="project__meta"><span class="project__rel">${esc(v.relation)}</span>${f.url ? `<a class="project__ext" href="${f.url}" target="_blank" rel="noopener">${host(f.url)} ${OUTA}</a>` : ''}</p>
  </div>
</article>`;
}

function head(t, path, title, desc) {
  const url = `${SITE}/${t.lang}${path}`;
  return `<!doctype html>
<html lang="${t.lang}" dir="${t.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en" href="${SITE}/en${path}">
<link rel="alternate" hreflang="he" href="${SITE}/he${path}">
<link rel="alternate" hreflang="x-default" href="${SITE}/en${path}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="KDM · Kedem">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/${t.lang === 'he' ? 'og-he.png' : 'og.png'}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="${t.lang === 'he' ? 'he_IL' : 'en_US'}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#F6F1E7">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Frank+Ruhl+Libre:wght@400;500;700&family=IBM+Plex+Sans+Hebrew:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/styles.css">
</head>`;
}

function page(t, path, title, body, { desc = t.meta.description, current = '' } = {}) {
  PAGES.push([t.lang, path]);
  const navItem = (k) => `<a href="${href(t, k)}"${current === k ? ' aria-current="page"' : ''}>${esc(t.nav[k])}</a>`;
  const nav = ['work', 'ideas', 'people', 'contact'].map(navItem).join('');
  const lang = `<a class="lang" href="/${t.other}${path}" hreflang="${t.other}" lang="${t.other}" aria-label="${esc(t.otherAria)}">${esc(t.otherLabel)}</a>`;
  return `${head(t, path, title, desc)}
<body>
<a class="skip" href="#main">${esc(t.skip)}</a>
<header class="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="${href(t)}"><img src="/brand/bilingual-horizontal-cobalt.svg" alt="${esc(t.brandAlt)}" width="701" height="180"><span class="brand__sub">${esc(t.brandSub)}</span></a>
    <nav class="site-nav" aria-label="${t.lang === 'he' ? 'ראשי' : 'Main'}">${nav}${lang}</nav>
    <div class="mobile-actions">${lang}<button class="menu" type="button" aria-expanded="false" aria-controls="mobile-nav" data-open="${esc(t.menu)}" data-close="${esc(t.close)}">${esc(t.menu)}</button></div>
  </div>
  <nav id="mobile-nav" class="mobile-nav" aria-label="${t.lang === 'he' ? 'ראשי' : 'Main'}" hidden>${nav}</nav>
</header>
<main id="main" tabindex="-1">
${body}
</main>
<footer class="footer">
  <div class="wrap">
    <div class="footer-top">
      <div>
        <a class="footer__logo" href="${href(t)}"><img src="/brand/bilingual-horizontal-ivory.svg" alt="${esc(t.brandAlt)}" width="701" height="180" loading="lazy"></a>
        <p class="footer__tag">${t.tagline.map(esc).join(' ')}</p>
        <p class="footer__place">${esc(t.footer.place)}</p>
      </div>
      <nav class="foot-links" aria-label="${t.lang === 'he' ? 'תחתון' : 'Footer'}">${['work', 'ideas', 'people', 'contact'].map((k) => `<a href="${href(t, k)}">${esc(t.nav[k])}</a>`).join('')}</nav>
      <nav class="foot-links" aria-label="${esc(t.nav.work)}">${VENTURES.map((k) => `<a href="${href(t, SLUG[k])}">${esc(t.ventures[k].name)}</a>`).join('')}</nav>
    </div>
    <div class="foot-bottom"><span>kedem.world</span><span class="foot-mail">${EMAILS.map((e) => `<a href="mailto:${e[2]}" dir="ltr">${e[2]}</a>`).join('')}</span><span dir="ltr">© ${new Date().getFullYear()} KDM</span></div>
  </div>
</footer>
<script src="/site.js" defer></script>
</body>
</html>`;
}

// ---------- pages ----------

function home(t) {
  const h = t.home, art = t.ideas.articles[0];
  return page(t, '/', t.meta.title, `
<section class="wrap hero">
  <div class="hero__text">
    <p class="eyebrow">${esc(h.kicker)}</p>
    <h1 class="hero__title">${t.tagline.map((l) => `<span>${esc(l)}</span>`).join('')}</h1>
    <p class="hero__intro">${esc(h.intro)}</p>
    <a class="btn" href="${href(t, 'work')}">${esc(h.cta)} ${ARR}</a>
  </div>
  <figure class="hero__fig">
    <div class="opening"><img src="/img/ref/place.webp" alt="${esc(h.figAlt)}" width="512" height="512" fetchpriority="high"></div>
    <div class="strip" aria-hidden="true"></div>
    <figcaption>${esc(h.figCap)}</figcaption>
  </figure>
</section>
<section class="wrap section section--rule">
  <div class="section-head">
    <div><h2 class="section-title">${esc(h.workTitle)}</h2><p class="section-lead">${esc(h.workLead)}</p></div>
    <a class="link" href="${href(t, 'work')}">${esc(h.workAll)} ${ARR}</a>
  </div>
  <div class="project-grid">${PORTFOLIO.map((k) => project(t, k)).join('')}</div>
</section>
<section class="statement">
  <div class="wrap statement-inner">
    <div>
      <h2 class="statement__creed">${esc(h.creed)}</h2>
      <p class="statement__open">${esc(h.creedOpen)}</p>
      <p class="statement__body">${esc(h.creedBody)}</p>
    </div>
    <div class="pattern-panel" aria-hidden="true"></div>
  </div>
</section>
<section class="wrap section">
  <div class="section-head"><h2 class="section-title">${esc(h.ideasTitle)}</h2><a class="link" href="${href(t, 'ideas')}">${esc(t.ideas.back)} ${ARR}</a></div>
  ${ideaCard(t, art)}
</section>`);
}

function ideaCard(t, a) {
  return `<article class="idea-card">
    <div class="idea-card__copy">
      <p class="draft-label">${esc(t.ideas.draft)}</p>
      <h3 class="idea-card__title"><a href="${href(t, `ideas/${a.slug}`)}">${esc(a.title)}</a></h3>
      <p>${esc(a.dek)}</p>
      <span class="link" aria-hidden="true">${esc(t.ideas.read)} ${ARR}</span>
    </div>
    <div class="idea-card__img"><img src="/img/ref/engraving-book.webp" alt="" width="512" height="512" loading="lazy"></div>
  </article>`;
}

function intro(title, lead) {
  return `<section class="wrap page-intro"><h1>${esc(title)}</h1>${lead ? `<p>${esc(lead)}</p>` : ''}</section>`;
}

function work(t) {
  const w = t.work;
  return page(t, '/work/', `${w.title.replace(/\.$/, '')} · KDM`, `
${intro(w.title, w.lead)}
<section class="wrap section section--tight">
  <div class="project-grid">${PORTFOLIO.map((k) => project(t, k, 'h2')).join('')}</div>
</section>
<section class="wrap section section--rule">
  <h2 class="section-title section-title--sm">${esc(w.alsoTitle)}</h2>
  <ul class="also">${ALSO.map((k) => `
    <li><a href="${href(t, SLUG[k])}"><span class="also__name">${esc(t.ventures[k].name)}</span><span class="also__line">${esc(t.ventures[k].line)}</span>${ARR}</a></li>`).join('')}
  </ul>
</section>
<section class="statement statement--quiet">
  <div class="wrap">
    <h2 class="section-title section-title--sm">${esc(w.armsTitle)}</h2>
    <div class="arms">${w.arms.map((a) => `
      <article class="arm">
        <p class="eyebrow">${esc(a.tag)}</p>
        <h3>${esc(a.name)}</h3>
        <p>${esc(a.body)}</p>
        <a class="link" href="${href(t, a.cta[1] === 'contact' ? 'contact' : SLUG[a.cta[1]])}">${esc(a.cta[0])} ${ARR}</a>
      </article>`).join('')}
    </div>
  </div>
</section>`, { desc: w.lead, current: 'work' });
}

function venture(t, key) {
  const v = t.ventures[key], f = FIELDS[key];
  const i = VENTURES.indexOf(key), next = VENTURES[(i + 1) % VENTURES.length];
  const events = key === 'bama' ? `
<section class="wrap section section--rule">
  <h2 class="section-title section-title--sm">${esc(v.eventsTitle)}</h2>
  ${t.events.map((e) => `
  <article class="event">
    <p class="event__date">${esc(e.date)}</p>
    <div>
      <h3 class="event__title">${esc(e.title)}${e.sub ? ` <span class="event__sub" lang="en" dir="ltr">${esc(e.sub)}</span>` : ''}</h3>
      <p>${esc(e.body)}</p>
      <p class="event__place">${esc(e.place)}</p>
    </div>
  </article>`).join('')}
</section>` : '';
  return page(t, `/${SLUG[key]}/`, `${v.name} · KDM`, `
<section class="wrap venture-head">
  <p class="eyebrow"><a href="${href(t, 'work')}">${esc(t.misc.back)}</a> · ${esc(v.relation)}</p>
  <h1>${esc(v.name)}</h1>
  <p class="venture-head__lead">${esc(v.lead)}</p>
</section>
<div class="wrap">${field(t, key, { wide: true })}</div>
<section class="wrap venture-body">
  <div class="prose">
    ${v.body.map((p) => `<p>${esc(p)}</p>`).join('')}
    ${f.url && v.link ? `<p class="prose__cta">${ext(f.url, v.link, 'btn')}</p>` : ''}
    ${v.note ? `<p class="note">${esc(v.note)}</p>` : ''}
  </div>
  <dl class="facts">${v.facts.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>
</section>
${f.photo ? `<figure class="wrap venture-photo"><img src="${f.photo.src}" alt="${esc(v.photoAlt)}" width="${f.photo.w}" height="${f.photo.h}" loading="lazy"${f.photo.pos ? ` style="object-position:${f.photo.pos}"` : ''}><figcaption>${esc(v.photoAlt)}</figcaption></figure>` : ''}
${events}
<nav class="wrap pager" aria-label="${esc(t.misc.next)}">
  <a href="${href(t, 'work')}">${esc(t.misc.back)}</a>
  <a class="pager__next" href="${href(t, SLUG[next])}"><span>${esc(t.misc.next)}</span> ${esc(t.ventures[next].name)} ${ARR}</a>
</nav>`, { desc: v.lead, current: 'work' });
}

function ideas(t) {
  const d = t.ideas;
  return page(t, '/ideas/', `${d.title.replace(/\.$/, '')} · KDM`, `
${intro(d.title, d.lead)}
<section class="wrap section section--tight">${d.articles.map((a) => ideaCard(t, a)).join('')}</section>`, { desc: d.lead, current: 'ideas' });
}

function article(t, a) {
  const d = t.ideas;
  return page(t, `/ideas/${a.slug}/`, `${a.title} · KDM`, `
<article>
  <header class="wrap editorial-head">
    <div>
      <p class="eyebrow">${esc(a.kicker)}</p>
      <h1>${esc(a.title)}</h1>
      <p class="editorial-head__dek">${esc(a.dek)}</p>
      <p class="draft-label">${esc(d.draft)}</p>
    </div>
    <figure class="editorial-fig"><img src="/img/ref/engraving-book.webp" alt="${esc(a.figAlt)}" width="512" height="512"><figcaption>${esc(a.figCap)}</figcaption></figure>
  </header>
  <div class="wrap article-text">
    ${a.body.map(([tag, s]) => `<${tag}>${esc(s)}</${tag}>`).join('\n    ')}
    <p class="article-links"><a class="link" href="${href(t, 'ideas')}">${esc(d.back)} ${ARR}</a><a class="link" href="${href(t, 'work')}">${esc(d.toWork)} ${ARR}</a></p>
  </div>
</article>`, { desc: a.dek, current: 'ideas' });
}

function people(t) {
  const p = t.people;
  return page(t, '/people/', `${p.title.replace(/\.$/, '')} · KDM`, `
${intro(p.title, p.lead)}
<section class="wrap people-grid">${p.list.map((x) => `
  <article class="person">
    <h2>${esc(x.name)}</h2>
    <p class="person__role">${esc(x.role)}</p>
    <p class="person__bio">${esc(x.bio)}</p>
  </article>`).join('')}
</section>`, { desc: p.lead, current: 'people' });
}

function contact(t) {
  const c = t.contact;
  const sites = ['school', 'ivri', 'arc'];
  return page(t, '/contact/', `${c.title.replace(/\.$/, '')} · KDM`, `
${intro(c.title, c.lead)}
<section class="wrap contact">
  <div>
    <a class="btn" href="mailto:${CONTACT_EMAIL}">${esc(c.cta)} ${ARR}</a>
    <ul class="contact__people">${EMAILS.map((e) => `<li><span>${esc(t.lang === 'he' ? e[1] : e[0])}</span><a href="mailto:${e[2]}" dir="ltr">${e[2]}</a></li>`).join('')}</ul>
  </div>
  <div class="contact__sites">
    <p>${esc(c.ventures)}</p>
    <ul>${sites.map((k) => `<li><span>${esc(t.ventures[k].name)}</span>${ext(FIELDS[k].url, host(FIELDS[k].url))}</li>`).join('')}</ul>
  </div>
</section>`, { desc: c.lead, current: 'contact' });
}

// ---------- write ----------

for (const lang of ['en', 'he']) {
  const t = COPY[lang];
  const write = (path, html) => {
    mkdirSync(`${OUT}/${lang}${path}`, { recursive: true });
    writeFileSync(`${OUT}/${lang}${path}index.html`, html);
  };
  write('/', home(t));
  write('/work/', work(t));
  write('/ideas/', ideas(t));
  for (const a of t.ideas.articles) write(`/ideas/${a.slug}/`, article(t, a));
  write('/people/', people(t));
  write('/contact/', contact(t));
  for (const k of VENTURES) write(`/${SLUG[k]}/`, venture(t, k));
}

const today = new Date().toISOString().slice(0, 10);
writeFileSync(`${OUT}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${PAGES.map(([l, p]) => `<url><loc>${SITE}/${l}${p}</loc><lastmod>${today}</lastmod><xhtml:link rel="alternate" hreflang="en" href="${SITE}/en${p}"/><xhtml:link rel="alternate" hreflang="he" href="${SITE}/he${p}"/></url>`).join('\n')}
</urlset>
`);
writeFileSync(`${OUT}/robots.txt`, `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`Built dist/ (en + he, ${PAGES.length} pages)`);
