// Builds the static site into dist/{en,he}/… from src/content.mjs.
import { mkdirSync, writeFileSync, cpSync, rmSync, readFileSync } from 'node:fs';
import { COPY, VENTURES, WORK, CONTACT_EMAIL, EMAILS } from './src/content.mjs';

const OUT = 'dist';
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync('public', OUT, { recursive: true });
cpSync('src/styles.css', `${OUT}/styles.css`);
cpSync('src/site.js', `${OUT}/site.js`);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const num = (i) => String(i + 1).padStart(2, '0');
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
const HEB = ['א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳', 'ו׳', 'ז׳', 'ח׳', 'ט׳', 'י׳'];
const plateNo = (t, i) => (t.lang === 'he' ? HEB : ROMAN)[i];
const host = (u) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

// A picture in its mat, or a typographic plate while the photograph is on its way.
const figure = (t, w, v, i) => w.img
  ? `<img src="${w.img}" alt="${esc(v.title)}" loading="lazy" width="1600" height="1200">`
  : `<div class="plate__type${v.short.length > 6 ? ' plate__type--long' : ''}" aria-hidden="true"><span>${esc(v.short)}</span></div>`;

function plate(t, w, i) {
  const v = t.ventures[w.key];
  const href = `/${t.lang}/${w.key}/`;
  return `
<article class="plate${i % 2 ? ' plate--flip' : ''} reveal">
  <a class="plate__fig" href="${href}" tabindex="-1" aria-hidden="true">
    <span class="plate__mat">${figure(t, w, v, i)}</span>
    <span class="plate__cap">${t.lang === 'he' ? 'לוח' : 'Plate'} ${plateNo(t, i)}</span>
  </a>
  <div class="plate__text">
    <p class="plate__no">${plateNo(t, i)}</p>
    ${w.logo ? `<img class="plate__logo" src="${w.logo}" alt="" aria-hidden="true">` : ''}
    <h3 class="plate__name"><a href="${href}">${esc(v.short)}</a></h3>
    <p class="plate__role">${esc(v.role)}</p>
    <p class="plate__lead">${esc(v.plateLead || v.lead)}</p>
    <p class="plate__links"><a class="link" href="${href}">${esc(t.home.work.all)} <span class="arrow">→</span></a>${w.url ? `<a class="plate__ext" href="${w.url}" rel="noopener">${host(w.url)} <span aria-hidden="true">↗</span></a>` : ''}</p>
  </div>
</article>`;
}

function page(t, path, title, body, { dark = false } = {}) {
  const other = `/${t.other}${path}`;
  return `<!doctype html>
<html lang="${t.lang}" dir="${t.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(t.meta.description)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(t.meta.description)}">
<meta property="og:type" content="website">
<link rel="alternate" hreflang="${t.other}" href="${other}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Frank+Ruhl+Libre:wght@400;500;700&family=IBM+Plex+Sans+Hebrew:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/styles.css">
</head>
<body class="${dark ? 'is-dark' : ''}">
<a class="skip" href="#main">${t.lang === 'he' ? 'דלגו לתוכן' : 'Skip to content'}</a>
<header class="top">
  <a class="logo" href="/${t.lang}/"><span class="logo__word">${t.brand}</span><span class="logo__sub">${esc(t.brandSub)}</span></a>
  <button class="menu-btn" aria-expanded="false" aria-controls="nav"><span></span><span></span><span class="sr">Menu</span></button>
  <nav id="nav" class="nav">
    <a href="/${t.lang}/#work">${esc(t.nav.work)}</a>
    <a href="/${t.lang}/stage/">${esc(t.nav.stage)}</a>
    <a href="/${t.lang}/people/">${esc(t.nav.people)}</a>
    <a href="/${t.lang}/#contact">${esc(t.nav.contact)}</a>
    <a class="nav__lang" href="${other}" hreflang="${t.other}" lang="${t.other}">${esc(t.otherLabel)}</a>
  </nav>
</header>
<main id="main">
${body}
</main>
<footer class="foot">
  <div class="foot__in">
    <a class="logo logo--foot" href="/${t.lang}/"><span class="logo__word">${t.brand}</span></a>
    <p>${esc(t.footer.line)}</p>
    <ul>${VENTURES.map((k) => `<li><a href="/${t.lang}/${k}/">${esc(t.ventures[k].short)}</a></li>`).join('')}</ul>
    <p class="foot__small">${EMAILS.map((e) => `<a href="mailto:${e[2]}">${e[2]}</a>`).join(' · ')} · © ${new Date().getFullYear()} KDM</p>
  </div>
</footer>
<script src="/site.js" defer></script>
</body>
</html>`;
}

const contact = (t) => `
<section class="contact" id="contact">
  <div class="wrap">
    <p class="kicker">${esc(t.contact.kicker)}</p>
    <h2 class="display">${esc(t.contact.title)}</h2>
    <p class="lead">${esc(t.contact.body)}</p>
    <a class="btn" href="mailto:${CONTACT_EMAIL}">${esc(t.contact.cta)} <span class="arrow">→</span></a>
    <ul class="contact__people">${EMAILS.map((e) => `<li><span>${esc(t.lang === 'he' ? e[1] : e[0])}</span> <a href="mailto:${e[2]}" dir="ltr">${e[2]}</a></li>`).join('')}</ul>
  </div>
</section>`;

const eventCard = (e, big = false) => `
<article class="event${big ? ' event--big' : ''}">
  <p class="event__date">${esc(e.date)}</p>
  <h3 class="event__title">${esc(e.title)}${e.sub ? `<span class="event__sub" dir="ltr" lang="en">${esc(e.sub)}</span>` : ''}</h3>
  <p class="event__body">${esc(e.body)}</p>
  <p class="event__place">${esc(e.place)}</p>
</article>`;

function home(t) {
  const h = t.home, m = h.manifesto;
  return page(t, '/', t.meta.title, `
<section class="hero">
  <div class="wrap">
    <p class="kicker">${esc(h.kicker)}</p>
    <h1 class="hero__title">${h.title.map((l, i) => `<span class="line${i ? ' line--accent' : ''}">${esc(l)}</span>`).join('')}</h1>
    <p class="epigraph"><span lang="he" dir="rtl">${esc(h.epigraph[0])}</span><span class="epigraph__src">${esc(h.epigraph[1])}</span></p>
  </div>
  <div class="hero__arch" aria-hidden="true"></div>
</section>
<section class="manifesto">
  <div class="wrap manifesto__grid">
    <p class="kicker kicker--light">${esc(m.kicker)}</p>
    <div>
      <p class="manifesto__open">${esc(m.open)}</p>
      ${m.body.map((p) => `<p class="manifesto__p">${esc(p)}</p>`).join('')}
      <p class="manifesto__creed">${esc(m.creed)}</p>
    </div>
  </div>
</section>
<section class="work" id="work">
  <div class="wrap">
    <p class="kicker">${esc(h.work.kicker)}</p>
    <h2 class="display">${esc(h.work.title)}</h2>
    <div class="plates">${WORK.map((w, i) => plate(t, w, i)).join('')}</div>
  </div>
</section>
<section class="arms">
  <div class="wrap">
    <h2 class="section-title">${esc(h.arms.title)}</h2>
    <div class="arms__grid">${h.arms.list.map((a) => `
      <article class="arm reveal">
        <p class="kicker">${esc(a.tag)}</p>
        <h3 class="arm__name">${esc(a.name)}</h3>
        <p class="arm__body">${esc(a.body)}</p>
        <a class="link" href="${a.cta[1].startsWith('#') ? a.cta[1] : `/${t.lang}/${a.cta[1]}`}">${esc(a.cta[0])} <span class="arrow">→</span></a>
      </article>`).join('')}
    </div>
  </div>
</section>
<section class="people-strip">
  <div class="wrap people-strip__grid">
    <p class="kicker">${esc(h.peopleKicker)}</p>
    <div>
      <h2 class="display display--sm">${esc(h.peopleTitle)}</h2>
      <p class="lead">${esc(h.peopleBody)}</p>
      <a class="link" href="/${t.lang}/people/">${esc(h.peopleCta)} <span class="arrow">→</span></a>
    </div>
  </div>
</section>
${contact(t)}`);
}

function venture(t, key) {
  const v = t.ventures[key];
  const i = VENTURES.indexOf(key);
  const next = VENTURES[(i + 1) % VENTURES.length];
  const work = WORK.find((w) => w.key === key);
  const events = key === 'stage'
    ? `<section class="events"><div class="wrap"><h2 class="section-title">${esc(v.eventsTitle)}</h2>${t.events.map((e) => eventCard(e)).join('')}</div></section>`
    : '';
  return page(t, `/${key}/`, `${v.title} · KDM`, `
<section class="vhero${key === 'stage' ? ' vhero--dark' : ''}">
  <div class="wrap">
    <p class="kicker">${esc(v.tag)}</p>
    <h1 class="display display--xl">${esc(v.title)}</h1>
    <p class="hero__lead">${esc(v.lead)}</p>
  </div>
</section>
${work && work.img ? `<section class="vfig"><div class="wrap"><span class="plate__mat plate__mat--wide"><img src="${work.img}" alt="${esc(v.title)}" width="1600" height="1200"${work.pos ? ` style="object-position: ${work.pos}"` : ''}></span></div></section>` : ''}
<section class="vbody">
  <div class="wrap vbody__grid">
    <div class="prose">${v.body.map((p) => `<p>${esc(p)}</p>`).join('')}
      ${v.link ? `<p><a class="btn" href="${v.link[1]}" rel="noopener">${esc(v.link[0])} <span class="arrow">↗</span></a></p>` : ''}
      ${v.note ? `<p class="note">${esc(v.note)}</p>` : ''}
    </div>
    <dl class="facts">${v.facts.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>
  </div>
</section>
${events}
<nav class="next wrap">
  <a href="/${t.lang}/#work">${esc(t.misc.back)}</a>
  <a class="next__go" href="/${t.lang}/${next}/"><span>${esc(t.misc.next)}</span> ${esc(t.ventures[next].short)} <span class="arrow">→</span></a>
</nav>
${contact(t)}`);
}

function people(t) {
  const p = t.people;
  return page(t, '/people/', `${p.title} · KDM`, `
<section class="vhero">
  <div class="wrap">
    <p class="kicker">${esc(p.kicker)}</p>
    <h1 class="display display--xl">${esc(p.title)}</h1>
  </div>
</section>
<section class="people">
  <div class="wrap">
    ${p.list.map((x) => `
    <article class="person reveal">
      <div><h2 class="person__name">${esc(x.name)}</h2><p class="person__role">${esc(x.role)}</p></div>
      <p class="person__bio">${esc(x.bio)}</p>
    </article>`).join('')}
  </div>
</section>
${contact(t)}`);
}

for (const lang of ['en', 'he']) {
  const t = COPY[lang];
  const write = (path, html) => {
    mkdirSync(`${OUT}/${lang}${path}`, { recursive: true });
    writeFileSync(`${OUT}/${lang}${path}index.html`, html);
  };
  write('/', home(t));
  write('/people/', people(t));
  for (const k of VENTURES) write(`/${k}/`, venture(t, k));
}
console.log('Built dist/ (en + he)');
