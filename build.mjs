// Builds the static site into dist/{en,he}/… from src/content.mjs. No dependencies.
// Direction A (approved 18 Dec 2026): a cobalt cover with the KDM wordmark at monumental scale,
// then a quiet ivory introduction, the editorial portfolio, the cobalt manifesto, a real photograph, the journal.
// Pages per language: home, /work/, /ideas/ (+ one article), /people/, /contact/, one page per venture.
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
// → points onward (turns round in Hebrew); ↗ leaves the site.
const ARR = '<span class="arrow" aria-hidden="true">→</span>';
const OUTA = '<span class="arrow arrow--out" aria-hidden="true">↗</span>';
// Names are isolated in their own direction, so "KDM ב־ARC" reads right in a Hebrew line.
const nm = (t, s) => `<bdi dir="${t.dir}">${esc(s)}</bdi>`;
const mark = (t, tone) => `/brand/${t.lang === 'he' ? 'hebrew' : 'latin'}-${tone}.svg`;
const PAGES = []; // [lang, path] for the sitemap

// ---------- the institutions' own identities (never recoloured, never redrawn) ----------

function badge(t, key) {
  const v = t.ventures[key];
  if (key === 'school') return `<span class="badge badge--school"><img src="/img/fields/school.svg" alt="${esc(v.badge)}" width="304" height="528"></span>`;
  if (key === 'ivri') return `<span class="badge badge--ivri"><img src="/img/fields/ivri.webp" alt="${esc(v.fieldAlt)}" width="900" height="604"></span>`;
  return '';
}

// A word-only field for ventures whose own identity is still in development.
function wordField(t, key) {
  const f = FIELDS[key], word = f.word[t.lang === 'he' ? 1 : 0];
  return `<div class="wordfield wordfield--${f.tone}" aria-hidden="true"><span${word.length > 5 ? ' class="long"' : ''}>${esc(word)}</span></div>`;
}

// ---------- the portfolio (home and /work) ----------

const facts = (a) => `<p class="feat__facts">${a.map((f) => `<span>${esc(f)}</span>`).join('')}</p>`;

function portfolio(t, h = 'h3') {
  const sc = t.ventures.school, iv = t.ventures.ivri, two = t.ventures.two, bama = t.ventures.bama;
  return `
  <article class="feat">
    <figure class="feat__media feat__photo"><img src="/img/work/school.webp" alt="${esc(sc.photoAlt)}" width="1600" height="1200" loading="lazy"><figcaption class="caption">${esc(sc.photoCap)}</figcaption></figure>
    <div class="feat__text">
      ${badge(t, 'school')}
      <p class="feat__rel">${esc(sc.relation)}</p>
      <${h} class="feat__name"><a href="${href(t, SLUG.school)}">${esc(sc.name)}</a></${h}>
      <p class="feat__say">${esc(sc.say)}</p>
      <p class="feat__body">${esc(sc.body[0])}</p>
      ${facts(sc.short)}
      <p class="actions"><a class="btn" href="${FIELDS.school.url}" target="_blank" rel="noopener">${esc(sc.link)} ${OUTA}</a><a class="link" href="${href(t, SLUG.school)}">${esc(t.work.more)} ${ARR}</a></p>
      <p class="fine">${esc(sc.note)}</p>
    </div>
  </article>
  <article class="feat feat--flip">
    <figure class="feat__media"><div class="ivrifield"><img src="/img/fields/ivri.webp" alt="${esc(iv.fieldAlt)}" width="900" height="604" loading="lazy"></div><figcaption class="caption">${esc(iv.fieldCap)}</figcaption></figure>
    <div class="feat__text">
      <p class="feat__rel">${esc(iv.relation)}</p>
      <${h} class="feat__name"><a href="${href(t, SLUG.ivri)}">${esc(iv.name)}</a></${h}>
      <div class="ivri-lines">${iv.lines.map((l) => `<p>${esc(l)}</p>`).join('')}</div>
      <p class="feat__body">${esc(iv.body[0])}</p>
      ${facts(iv.short)}
      <p class="actions"><a class="btn btn--line" href="${FIELDS.ivri.url}" target="_blank" rel="noopener">${esc(iv.link)} ${OUTA}</a><a class="link" href="${href(t, SLUG.ivri)}">${esc(t.work.more)} ${ARR}</a></p>
    </div>
  </article>
  <div class="dev">
    <p class="label">${esc(t.home.devLabel)}</p>
    <div class="dev__list">
      <article class="dev__item">
        <${h} class="dev__name"><a href="${href(t, SLUG.two)}">${esc(two.name)}</a></${h}>
        <p>${esc(two.lead)}</p>
        <p class="dev__meta">${esc(two.meta)}</p>
      </article>
      <article class="dev__item dev__item--img">
        <img class="dev__thumb" src="/img/work/stage.webp" alt="${esc(bama.photoAlt)}" width="1600" height="1200" loading="lazy">
        <div>
          <${h} class="dev__name"><a href="${href(t, SLUG.bama)}">${esc(bama.name)}</a></${h}>
          <p>${esc(bama.blurb)}</p>
          <p class="dev__meta">${esc(bama.meta)}</p>
        </div>
      </article>
    </div>
  </div>
  <nav class="also" aria-label="${esc(t.home.alsoLabel)}"><span class="label">${esc(t.home.alsoLabel)}</span>${ALSO.map((k) => `<a href="${href(t, SLUG[k])}">${nm(t, t.ventures[k].name)}</a>`).join('')}</nav>`;
}

// ---------- page frame ----------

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
<meta name="theme-color" content="#2445C4">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Frank+Ruhl+Libre:wght@400;500;700&family=IBM+Plex+Sans+Hebrew:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/styles.css">
</head>`;
}

function header(t, path, current, onCobalt) {
  const main = t.lang === 'he' ? 'ראשי' : 'Main';
  const navItem = (k) => `<a href="${href(t, k)}"${current === k ? ' aria-current="page"' : ''}>${esc(t.nav[k])}</a>`;
  const nav = ['work', 'ideas', 'people', 'contact'].map(navItem).join('');
  const lang = `<a class="lang" href="/${t.other}${path}" hreflang="${t.other}" lang="${t.other}" aria-label="${esc(t.otherAria)}">${esc(t.otherLabel)}</a>`;
  return `<header class="hdr${onCobalt ? ' hdr--cobalt' : ''}">
  <div class="wrap hdr__in">
    <a class="hdr__logo" href="${href(t)}"><img src="${mark(t, onCobalt ? 'ivory' : 'cobalt')}" alt="${esc(t.brandAlt)}" width="384" height="150"></a>
    <nav class="hdr__nav" aria-label="${main}">${nav}${lang}</nav>
    <div class="hdr__mobile">${lang}<button class="menu" type="button" aria-expanded="false" aria-controls="mobile-nav" data-open="${esc(t.menu)}" data-close="${esc(t.close)}">${esc(t.menu)}</button></div>
  </div>
  <nav id="mobile-nav" class="mobile-nav" aria-label="${main}" hidden>${nav}</nav>
</header>`;
}

function footer(t) {
  const col = (title, links) => `<nav class="foot__col" aria-label="${esc(title)}"><p class="foot__h">${esc(title)}</p>${links}</nav>`;
  const vlink = (k) => `<a href="${href(t, SLUG[k])}">${nm(t, t.ventures[k].name)}</a>`;
  return `<footer class="foot">
  <div class="wrap">
    <div class="foot__top">
      <a class="foot__logo" href="${href(t)}"><img src="${mark(t, 'ivory')}" alt="${esc(t.brandAlt)}" width="384" height="150" loading="lazy"></a>
      <p class="foot__tag">${t.tagline.map((l) => `<span>${esc(l)}</span>`).join('')}</p>
    </div>
    <div class="foot__cols">
      ${col(t.nav.work, PORTFOLIO.map(vlink).join(''))}
      ${col(t.home.alsoLabel, ALSO.map(vlink).join(''))}
      ${col('KDM', ['ideas', 'people', 'contact'].map((k) => `<a href="${href(t, k)}">${esc(t.nav[k])}</a>`).join(''))}
      ${col(t.contact.title.replace(/\.$/, ''), EMAILS.map((e) => `<a href="mailto:${e[2]}"><span>${esc(t.lang === 'he' ? e[1] : e[0])}</span><span class="mail" dir="ltr">${e[2]}</span></a>`).join(''))}
    </div>
    <div class="foot__bottom"><span>${esc(t.footer.place)}</span><span dir="ltr">kedem.world · © ${new Date().getFullYear()} KDM</span></div>
  </div>
</footer>`;
}

function page(t, path, title, body, { desc = t.meta.description, current = '', cover = '' } = {}) {
  PAGES.push([t.lang, path]);
  return `${head(t, path, title, desc)}
<body>
<a class="skip" href="#main">${esc(t.skip)}</a>
${cover ? cover.replace('%HEADER%', header(t, path, current, true)) : header(t, path, current, false)}
<main id="main" tabindex="-1">
${body}
</main>
${footer(t)}
<script src="/site.js" defer></script>
</body>
</html>`;
}

// A page's own opening: a big title, an optional lead.
const opening = (title, lead) => `<section class="wrap opening"><h1>${esc(title)}</h1>${lead ? `<p class="opening__lead">${esc(lead)}</p>` : ''}</section>`;

// ---------- pages ----------

function home(t) {
  const h = t.home, hero = h.hero, v = t.ventures, he = t.lang === 'he';
  const sc = v.school, iv = v.ivri, st = v.bama, two = v.two, f = h.founders;
  const tight = `/brand/${he ? 'hebrew' : 'latin'}-ivory-tight.svg`;
  // Cover: an exhibition poster. Statement and call to action in the first view; the wordmark as the building, cut by the page.
  const cover = `<div class="poster">
  %HEADER%
  <section class="wrap poster__body">
    <p class="poster__kicker">${esc(hero.kicker)}</p>
    <h1 class="poster__title">${hero.title.map((l) => `<span>${esc(l)}</span>`).join('')}</h1>
    <div class="poster__side">
      <p class="poster__lede">${esc(hero.lede)}</p>
      <p class="actions"><a class="btn btn--ivory" href="#work">${esc(hero.cta)} <span class="arrow" aria-hidden="true">↓</span></a><a class="link link--ivory" href="${href(t, 'contact')}">${esc(hero.cta2)} ${ARR}</a></p>
    </div>
  </section>
  <div class="poster__mark" aria-hidden="true"><img src="${tight}" alt="" width="${he ? 283 : 334}" height="${he ? 130 : 100}"></div>
</div>`;
  const num = (n) => `<span class="ed__num" aria-hidden="true">${he ? ['א', 'ב', 'ג'][n - 1] : `0${n}`}</span>`;
  const factsLine = (a) => `<p class="ed__facts">${a.map((x) => `<span>${esc(x)}</span>`).join('')}</p>`;
  return page(t, '/', t.meta.title, `
<section id="work" class="work" aria-labelledby="work-title" tabindex="-1">
  <div class="wrap work__head"><h2 id="work-title" class="label-lg">${esc(h.workLabel)}</h2><a class="link" href="${href(t, 'work')}">${esc(h.workAllLink)} ${ARR}</a></div>

  <article class="ed ed--school">
    <figure class="ed__photo"><img src="/img/work/school.webp" alt="${esc(sc.photoAlt)}" width="1600" height="1200" loading="lazy"><figcaption class="caption">${esc(h.schoolCap)}</figcaption></figure>
    <div class="ed__school-field" aria-hidden="true"><img src="/img/fields/school.svg" alt="" width="304" height="528"></div>
    <div class="ed__text">
      ${num(1)}
      <p class="ed__rel">${esc(sc.relation)}</p>
      <h3 class="ed__name"><a href="${href(t, SLUG.school)}">${esc(sc.name)}</a></h3>
      <p class="ed__say">${esc(sc.say)}</p>
      ${factsLine(sc.short)}
      <p class="actions"><a class="btn" href="${FIELDS.school.url}" target="_blank" rel="noopener">${esc(sc.link)} ${OUTA}</a><a class="link" href="${href(t, SLUG.school)}">${esc(t.work.more)} ${ARR}</a></p>
      <p class="fine">${esc(sc.note)}</p>
    </div>
  </article>

  <article class="ed ed--ivri">
    <div class="wrap ed--ivri__in">
      <div class="ed__aside">
        ${num(2)}
        <img class="ed__ivrimark" src="/img/fields/ivri.webp" alt="${esc(iv.fieldAlt)}" width="900" height="604" loading="lazy">
      </div>
      <div class="ed__main">
        <p class="ed__rel">${esc(iv.relation)}</p>
        <h3 class="ed__name"><a href="${href(t, SLUG.ivri)}">${esc(iv.name)}</a></h3>
        <p class="ed__lines">${iv.lines.map((l) => `<span>${esc(l)}</span>`).join(' ')}</p>
        ${factsLine(iv.short)}
        <p class="actions"><a class="btn btn--ink" href="${FIELDS.ivri.url}" target="_blank" rel="noopener">${esc(iv.link)} ${OUTA}</a><a class="link link--ink" href="${href(t, SLUG.ivri)}">${esc(t.work.more)} ${ARR}</a></p>
      </div>
    </div>
  </article>

  <article class="ed ed--stage">
    <figure class="ed__wide"><img src="/img/work/stage.webp" alt="${esc(st.photoAlt)}" width="1600" height="1200" loading="lazy"></figure>
    <div class="wrap ed__under">
      <div>${num(3)}<p class="ed__rel">${esc(st.meta)}</p><h3 class="ed__name"><a href="${href(t, SLUG.bama)}">${nm(t, st.name)}</a></h3></div>
      <div><p class="ed__say">${esc(st.lead)}</p><p class="caption">${esc(h.stageCap)}</p><p class="actions"><a class="link" href="${href(t, SLUG.bama)}">${esc(t.work.more)} ${ARR}</a></p></div>
    </div>
  </article>

  <div class="wrap index">
    <div class="index__row"><p class="label">${esc(h.indexDev)}</p><p><a class="index__name" href="${href(t, SLUG.two)}">${esc(two.name)}</a> <span class="index__desc">${esc(two.line)} ${esc(two.meta)}.</span></p></div>
    <div class="index__row"><p class="label">${esc(h.alsoLabel)}</p><p>${ALSO.map((k) => `<a class="index__name" href="${href(t, SLUG[k])}">${nm(t, v[k].name)}</a>`).join('<span class="index__sep" aria-hidden="true">·</span>')}</p></div>
  </div>
</section>

<section class="founders" aria-labelledby="fd-title">
  <div class="wrap founders__in">
    <div class="founders__story">
      <p class="label">${esc(f.label)}</p>
      <h2 id="fd-title" class="founders__title">${esc(f.title)}</h2>
      <p class="founders__text">${esc(f.story)}</p>
      <p class="actions"><a class="link" href="${href(t, 'people')}">${esc(f.more)} ${ARR}</a></p>
    </div>
    ${f.people.map((p, i) => `<figure class="founder founder--${i + 1}">
      <img src="/img/people/${p.key}.webp" alt="${esc(p.alt)}" width="${p.key === 'theo' ? 296 : 250}" height="${p.key === 'theo' ? 370 : 312}" loading="lazy">
      <figcaption><span class="founder__name">${esc(p.name)}</span><span class="founder__role">${esc(p.role)}</span><span class="founder__bio">${esc(p.short)}</span></figcaption>
    </figure>`).join('')}
  </div>
</section>

<section class="manifesto" aria-labelledby="mf-title">
  <div class="wrap split">
    <p class="label">${esc(h.manifestoLabel)}</p>
    <div>
      <h2 class="manifesto__creed" id="mf-title">${h.creed.split(/(?<=\.)\s+/).map((w) => `<span>${esc(w)}</span>`).join(' ')}</h2>
      <p class="manifesto__open">${esc(h.creedOpen)}</p>
      <p class="manifesto__body">${esc(h.creedBody)}</p>
    </div>
  </div>
  <div class="mosaic" aria-hidden="true"></div>
</section>`, { cover });
}

// One journal entry: the engraving whole, never cropped.
function entry(t, a, h = 'h2') {
  return `<article class="entry">
    <figure class="entry__img"><img src="/img/ref/engraving-book.webp" alt="${esc(a.figAlt)}" width="512" height="512" loading="lazy"></figure>
    <div class="entry__text">
      <p class="label">${esc(a.kicker)}</p>
      <${h} class="entry__title"><a href="${href(t, `ideas/${a.slug}`)}">${esc(a.title)}</a></${h}>
      <p class="entry__dek">${esc(a.dek)}</p>
      <p class="fine">${esc(t.ideas.draft)}</p>
    </div>
  </article>`;
}

function work(t) {
  const w = t.work;
  return page(t, '/work/', `${w.title.replace(/\.$/, '')} · KDM`, `
${opening(w.title, w.lead)}
<section class="wrap pf pf--page">${portfolio(t, 'h2')}</section>
<section class="arms">
  <div class="wrap">
    <h2 class="arms__title">${esc(w.armsTitle)}</h2>
    <div class="arms__grid">${w.arms.map((a) => `
      <article class="arm">
        <p class="label">${esc(a.tag)}</p>
        <h3>${nm(t, a.name)}</h3>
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
  const cta = f.url && v.link
    ? `<a class="btn${key === 'ivri' ? ' btn--line' : ''}" href="${f.url}" target="_blank" rel="noopener">${esc(v.link)} ${OUTA}</a>`
    : `<a class="btn" href="${href(t, 'contact')}">${esc(t.contact.title.replace(/\.$/, ''))} ${ARR}</a>`;
  let media;
  if (key === 'ivri') media = `<figure class="vmedia"><div class="ivrifield ivrifield--wide"><img src="/img/fields/ivri.webp" alt="${esc(v.fieldAlt)}" width="900" height="604"></div><figcaption class="wrap caption">${esc(v.fieldCap)}</figcaption></figure>`;
  else if (f.photo) media = `<figure class="vmedia"><img src="${f.photo.src}" alt="${esc(v.photoAlt)}" width="${f.photo.w}" height="${f.photo.h}"${f.photo.pos ? ` style="object-position:${f.photo.pos}"` : ''}><figcaption class="wrap caption">${esc(v.photoCap || v.photoAlt)}</figcaption></figure>`;
  else media = `<div class="wrap">${wordField(t, key)}</div>`;
  const events = key === 'bama' ? `
<section class="wrap events">
  <h2 class="events__title">${esc(v.eventsTitle)}</h2>
  ${t.events.map((e) => `
  <article class="event">
    <p class="event__date">${esc(e.date)}</p>
    <div>
      <h3 class="event__title">${esc(e.title)}${e.sub ? ` <span class="event__sub" lang="en" dir="ltr">${esc(e.sub)}</span>` : ''}</h3>
      <p>${esc(e.body)}</p>
      <p class="fine">${esc(e.place)}</p>
    </div>
  </article>`).join('')}
</section>` : '';
  const b = badge(t, key);
  return page(t, `/${SLUG[key]}/`, `${v.name} · KDM`, `
<article>
<header class="wrap vhead">
  <p class="label"><a href="${href(t, 'work')}">${esc(t.misc.back)}</a> · ${esc(v.relation)}</p>
  <div class="vhead__grid">
    <div>
      <h1 class="vhead__name">${esc(v.name)}</h1>
      <p class="vhead__lead">${esc(v.say || v.lead)}</p>
      <p class="actions">${cta}</p>
    </div>
    ${b ? `<div class="vhead__badge">${b}</div>` : ''}
  </div>
</header>
${media}
<section class="wrap vbody">
  <dl class="vfacts">${v.facts.map(([a, x]) => `<div><dt>${esc(a)}</dt><dd>${esc(x)}</dd></div>`).join('')}</dl>
  <div class="prose">
    ${v.say ? `<p class="prose__lead">${esc(v.lead)}</p>` : ''}
    ${v.lines ? `<div class="ivri-lines">${v.lines.map((l) => `<p>${esc(l)}</p>`).join('')}</div>` : ''}
    ${v.body.map((p) => `<p>${esc(p)}</p>`).join('')}
    ${v.note ? `<p class="fine">${esc(v.note)}</p>` : ''}
  </div>
</section>
${events}
</article>
<nav class="wrap pager" aria-label="${esc(t.misc.next)}">
  <a class="link" href="${href(t, 'work')}">${esc(t.misc.back)}</a>
  <a class="pager__next" href="${href(t, SLUG[next])}"><span class="label">${esc(t.misc.next)}</span><span class="pager__name">${nm(t, t.ventures[next].name)} ${ARR}</span></a>
</nav>`, { desc: v.lead, current: 'work' });
}

function ideas(t) {
  const d = t.ideas;
  return page(t, '/ideas/', `${d.title.replace(/\.$/, '')} · KDM`, `
${opening(d.title, d.lead)}
<section class="wrap journal">${d.articles.map((a) => entry(t, a)).join('')}</section>`, { desc: d.lead, current: 'ideas' });
}

function article(t, a) {
  const d = t.ideas;
  return page(t, `/ideas/${a.slug}/`, `${a.title} · KDM`, `
<article>
  <header class="wrap ahead">
    <p class="label"><a href="${href(t, 'ideas')}">${esc(d.title.replace(/\.$/, ''))}</a> · ${esc(a.kicker)}</p>
    <h1>${esc(a.title)}</h1>
    <p class="ahead__dek">${esc(a.dek)}</p>
    <p class="fine">${esc(d.draft)}</p>
  </header>
  <figure class="wrap aplate"><img src="/img/ref/engraving-book.webp" alt="${esc(a.figAlt)}" width="512" height="512"><figcaption class="caption">${esc(a.figCap)}</figcaption></figure>
  <div class="wrap atext">
    ${a.body.map(([tag, s]) => `<${tag}>${esc(s)}</${tag}>`).join('\n    ')}
    <p class="actions"><a class="link" href="${href(t, 'ideas')}">${esc(d.back)} ${ARR}</a><a class="link" href="${href(t, 'work')}">${esc(d.toWork)} ${ARR}</a></p>
  </div>
</article>`, { desc: a.dek, current: 'ideas' });
}

function people(t) {
  const p = t.people;
  return page(t, '/people/', `${p.title.replace(/\.$/, '')} · KDM`, `
${opening(p.title, p.lead)}
<figure class="band band--short">
  <img src="/img/photos/circle.webp" alt="${esc(t.home.photoAlt)}" width="1800" height="1350" loading="lazy">
  <figcaption class="wrap caption">${esc(t.home.photoCap)}</figcaption>
</figure>
<section class="wrap people">${p.list.map((x) => `
  <article class="person">
    <h2>${esc(x.name)}</h2>
    <p class="person__role">${esc(x.role)}</p>
    <p>${esc(x.bio)}</p>
  </article>`).join('')}
</section>`, { desc: p.lead, current: 'people' });
}

function contact(t) {
  const c = t.contact;
  const sites = ['school', 'ivri', 'arc'];
  return page(t, '/contact/', `${c.title.replace(/\.$/, '')} · KDM`, `
${opening(c.title, c.lead)}
<section class="wrap contact">
  <ul class="contact__people">${EMAILS.map((e) => `<li><span class="label">${esc(t.lang === 'he' ? e[1] : e[0])}</span><a href="mailto:${e[2]}" dir="ltr">${e[2]}</a></li>`).join('')}</ul>
  <p class="actions"><a class="btn" href="mailto:${CONTACT_EMAIL}">${esc(c.cta)} ${ARR}</a></p>
  <div class="contact__sites">
    <p class="label">${esc(c.ventures)}</p>
    <ul>${sites.map((k) => `<li><span>${nm(t, t.ventures[k].name)}</span><a class="link" href="${FIELDS[k].url}" target="_blank" rel="noopener">${host(FIELDS[k].url)} ${OUTA}</a></li>`).join('')}</ul>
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
