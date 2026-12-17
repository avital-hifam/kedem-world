// Builds the static site into dist/{en,he}/… from src/content.mjs.
import { mkdirSync, writeFileSync, cpSync, rmSync, readFileSync } from 'node:fs';
import { COPY, VENTURES, CONTACT_EMAIL } from './src/content.mjs';

const OUT = 'dist';
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync('public', OUT, { recursive: true });
cpSync('src/styles.css', `${OUT}/styles.css`);
cpSync('src/site.js', `${OUT}/site.js`);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const num = (i) => String(i + 1).padStart(2, '0');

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
    <p class="foot__small"><a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a> · © ${new Date().getFullYear()} KDM</p>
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
  const rows = VENTURES.map((k, i) => {
    const v = t.ventures[k];
    return `<li class="index__row reveal"><a href="/${t.lang}/${k}/">
      <span class="index__n">${num(i)}</span>
      <span class="index__name">${esc(v.short)}</span>
      <span class="index__tag">${esc(v.tag)}</span>
      <span class="index__lead">${esc(v.lead)}</span>
      <span class="arrow">→</span></a></li>`;
  }).join('');
  const s = t.ventures.stage;
  return page(t, '/', t.meta.title, `
<section class="hero">
  <div class="wrap">
    <p class="kicker">${esc(t.home.kicker)}</p>
    <h1 class="hero__title">${t.home.title.map((l, i) => `<span class="line${i ? ' line--accent' : ''}">${esc(l)}</span>`).join('')}</h1>
    <p class="hero__lead">${esc(t.home.lead)}</p>
  </div>
  <div class="hero__arch" aria-hidden="true"></div>
</section>
<section class="arms">
  <div class="wrap">
    <h2 class="section-title">${esc(t.home.arms.title)}</h2>
    <div class="arms__grid">${t.home.arms.list.map((a) => `
      <article class="arm reveal">
        <p class="kicker">${esc(a.tag)}</p>
        <h3 class="arm__name">${esc(a.name)}</h3>
        <p class="arm__body">${esc(a.body)}</p>
        <a class="link" href="${a.cta[1].startsWith('#') ? a.cta[1] : `/${t.lang}/${a.cta[1]}`}">${esc(a.cta[0])} <span class="arrow">→</span></a>
      </article>`).join('')}
    </div>
  </div>
</section>
<section class="index" id="work">
  <div class="wrap">
    <h2 class="section-title">${esc(t.home.indexTitle)}</h2>
    <ol class="index__list">${rows}</ol>
  </div>
</section>
<section class="feature">
  <div class="wrap feature__grid">
    <div>
      <p class="kicker kicker--light">${esc(t.home.featureKicker)}</p>
      <h2 class="display">${esc(s.title)}</h2>
      <p class="lead">${esc(s.lead)}</p>
      <a class="btn btn--light" href="/${t.lang}/stage/">${esc(t.misc.more)} <span class="arrow">→</span></a>
    </div>
    ${eventCard(t.events[0], true)}
  </div>
</section>
<section class="people-strip">
  <div class="wrap people-strip__grid">
    <p class="kicker">${esc(t.home.peopleKicker)}</p>
    <div>
      <h2 class="display display--sm">${esc(t.home.peopleTitle)}</h2>
      <p class="lead">${esc(t.home.peopleBody)}</p>
      <a class="link" href="/${t.lang}/people/">${esc(t.home.peopleCta)} <span class="arrow">→</span></a>
    </div>
  </div>
</section>
${contact(t)}`);
}

function venture(t, key) {
  const v = t.ventures[key];
  const i = VENTURES.indexOf(key);
  const next = VENTURES[(i + 1) % VENTURES.length];
  const events = key === 'stage'
    ? `<section class="events"><div class="wrap"><h2 class="section-title">${esc(v.eventsTitle)}</h2>${t.events.map((e) => eventCard(e)).join('')}</div></section>`
    : '';
  return page(t, `/${key}/`, `${v.title} · KDM`, `
<section class="vhero${key === 'stage' ? ' vhero--dark' : ''}">
  <div class="wrap">
    <p class="kicker"><span class="index__n">${num(i)}</span> ${esc(v.tag)}</p>
    <h1 class="display display--xl">${esc(v.title)}</h1>
    <p class="hero__lead">${esc(v.lead)}</p>
  </div>
</section>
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
