// Creative-direction studies: two heroes (A graphic-led, B human-led) and the portfolio section, EN + HE.
// node studies/build.mjs → studies/out/*.html (open in a browser, or serve the repo root). Not deployed.
import { mkdirSync, writeFileSync } from 'node:fs';
import { COPY, SCHOOL_URL, IVRI_URL } from '../src/content.mjs';

const P = '../../public';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ARR = '<span class="arrow" aria-hidden="true">→</span>';
const OUT = '<span class="arrow" aria-hidden="true">↗</span>';

const S = {
  en: {
    nav: ['The work', 'Ideas', 'People', 'Contact'], other: 'עברית', menu: 'Menu',
    kicker: 'Cultural builders · Jerusalem',
    noteA: 'KDM builds schools, fellowships, and public stages in Jerusalem.',
    introLabel: 'KDM · Kedem',
    intro: 'We build institutions that form people across a whole life: schools, fellowships for young leaders, public stages for ideas, and work on what enables families to grow.',
    explore: 'Explore the work', about: 'Who we are',
    leadB: 'We build institutions that form people across a whole life: schools, fellowships, public stages for ideas, and work on what enables families to grow.',
    capB: 'An open house for Kedem School, Jerusalem, autumn 2026.',
    altB: 'Parents in conversation with the Kedem team at an open house in a Jerusalem living room',
    pfTitle: ['What', 'we build.'],
    pfIntro: 'Institutions that form people across a whole life. Each keeps its own name and its own look. KDM builds them, or builds with them.',
    school: {
      rel: 'Founded by KDM', name: 'Kedem School',
      say: 'Israel’s only Jewish classical school.',
      body: 'Deep Torah learning joined to the best of classical education: languages from the first years, the great books, logic and proofs-based mathematics, poetry and music, and character first.',
      facts: ['Mamad Torani elementary', 'Gan hova, grade 1, grade 2', 'Opening September 2027', 'Talbiyeh–Katamon, Jerusalem'],
      visit: 'Visit kdmjlm.org', more: 'About the school',
      note: 'Subject to final approval by the Ministry of Education.',
      alt: 'A boy reading D’Aulaires’ Book of Greek Myths', cap: 'Reading the Greek myths, Jerusalem.',
      badge: 'Kedem School emblem',
    },
    ivri: {
      rel: 'Partner · Fellowship', name: 'IVRI Fellows',
      lines: ['Israel turns one hundred in 2048.', 'The people who will shape it are being formed now.', 'IVRI is a fellowship for a few of them.'],
      body: 'A six-month formation program for Israel’s next generation of builders: the Jewish canon, Western classical thought, Zionist thought, and Israeli high tech as living Zionism. Founded and directed by Theo Landau.',
      facts: ['Six months', 'Four sources', 'By nomination only'],
      visit: 'Visit ivrifellows.com', more: 'About Ivri', alt: 'The IVRI mark, with the verse עַתָּה קֻמוּ וְעִבְרוּ',
      cap: 'Ivri’s own mark and colours.',
    },
    devLabel: 'In development',
    two: { name: '2.1', body: 'Research and policy on family and demography: what keeps Israel young, and what it will take to keep it that way.', meta: 'A KDM Institute initiative · identity in development', more: 'Read more' },
    bama: { name: 'BAMA', body: 'Public evenings of ideas at Binyanei HaUma. Most recently: Konstantin Kisin in conversation with Yonatan Adiri, 3 December 2026.', meta: 'Programmed by KDM · identity in development', more: 'Read more', alt: 'Konstantin Kisin and Yonatan Adiri on stage at Binyanei HaUma' },
    alsoLabel: 'Also at KDM', also: ['KDM Institute', 'KDM at ARC', 'Adult learning'],
  },
  he: {
    nav: ['העשייה', 'רעיונות', 'אנשים', 'צרו קשר'], other: 'English', menu: 'תפריט',
    kicker: 'בוני תרבות · ירושלים',
    noteA: 'KDM בונה בתי ספר, תוכניות עמיתים ובמות ציבוריות בירושלים.',
    introLabel: 'KDM · קדם',
    intro: 'אנחנו בונים מוסדות שמעצבים אנשים לאורך כל החיים: בתי ספר, תוכניות עמיתים למנהיגים צעירים, במות ציבוריות לרעיונות, ועבודה על מה שמאפשר למשפחות לגדול.',
    explore: 'הכירו את העשייה', about: 'מי אנחנו',
    leadB: 'אנחנו בונים מוסדות שמעצבים אנשים לאורך כל החיים: בתי ספר, תוכניות עמיתים, במות לרעיונות, ועבודה על מה שמאפשר למשפחות לגדול.',
    capB: 'מפגש בית פתוח של בית הספר קדם, ירושלים, סתיו 2026.',
    altB: 'הורים משוחחים עם צוות קדם במפגש בית פתוח בסלון ירושלמי',
    pfTitle: ['מה', 'אנחנו בונים.'],
    pfIntro: 'מוסדות שמעצבים אנשים לאורך כל החיים. לכל אחד שם משלו ומראה משלו. KDM בונה אותם, או בונה איתם.',
    school: {
      rel: 'הוקם בידי KDM', name: 'בית הספר קדם',
      say: 'בית הספר היהודי הקלאסי היחיד בישראל.',
      body: 'לימוד תורה מעמיק יחד עם מיטב החינוך הקלאסי: שפות כבר מהשנים הראשונות, ספרי המופת, לוגיקה ומתמטיקה שבנויה על הוכחות, שירה ומוזיקה, ומידות טובות לפני הכול.',
      facts: ['יסודי ממ״ד תורני', 'גן חובה, כיתה א׳, כיתה ב׳', 'נפתח בספטמבר 2027', 'טלביה–קטמון, ירושלים'],
      visit: 'לאתר kdmjlm.org', more: 'על בית הספר',
      note: 'בכפוף לאישור סופי של משרד החינוך.',
      alt: 'ילד קורא בספר המיתולוגיה היוונית של דוליר', cap: 'קוראים את המיתולוגיה היוונית, ירושלים.',
      badge: 'הסמל של בית הספר קדם',
    },
    ivri: {
      rel: 'שותפות · תוכנית עמיתים', name: 'עמיתי עברי',
      lines: ['ב־2048 ישראל תהיה בת מאה.', 'האנשים שיעצבו אותה מתעצבים עכשיו.', 'עברי היא תוכנית עמיתים למעטים מהם.'],
      body: 'תוכנית של חצי שנה לדור הבא של הבונים בישראל: הקאנון היהודי, המחשבה הקלאסית המערבית, המחשבה הציונית, וההייטק הישראלי כציונות חיה. את התוכנית הקים ומנהל תיאו לנדאו.',
      facts: ['חצי שנה', 'ארבעה מקורות', 'בהמלצה בלבד'],
      visit: 'לאתר ivrifellows.com', more: 'על עברי', alt: 'הסמל של עברי, עם הפסוק עַתָּה קֻמוּ וְעִבְרוּ',
      cap: 'הסמל והצבעים של עברי.',
    },
    devLabel: 'בפיתוח',
    two: { name: '2.1', body: 'מחקר ומדיניות על משפחה ודמוגרפיה: מה שומר על ישראל צעירה, ומה יידרש כדי שתישאר כזו.', meta: 'מיזם של מכון KDM · זהות בפיתוח', more: 'להמשך' },
    bama: { name: 'במה', body: 'ערבי רעיונות פתוחים לציבור בבנייני האומה. לאחרונה: קונסטנטין קיסין בשיחה עם יונתן אדירי, 3 בדצמבר 2026.', meta: 'התוכן בניהול KDM · זהות בפיתוח', more: 'להמשך', alt: 'קונסטנטין קיסין ויונתן אדירי על הבמה בבנייני האומה' },
    alsoLabel: 'עוד ב־KDM', also: ['מכון KDM', 'KDM ב־ARC', 'לימוד למבוגרים'],
  },
};

function doc(lang, title, label, body) {
  const t = COPY[lang];
  return `<!doctype html>
<html lang="${lang}" dir="${t.dir}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Frank+Ruhl+Libre:wght@400;500;700&family=IBM+Plex+Sans+Hebrew:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../studies.css"></head>
<body>${body}
<p class="study-label">${esc(label)}</p>
</body></html>`;
}

function header(lang, onCobalt) {
  const s = S[lang];
  const mark = `${P}/brand/${lang === 'he' ? 'hebrew' : 'latin'}-${onCobalt ? 'ivory' : 'cobalt'}.svg`;
  return `<header class="wrap hdr"${onCobalt ? '' : ' style="color:var(--ink)"'}>
  <a class="hdr__logo" href="#"><img src="${mark}" alt="${lang === 'he' ? 'קדם · KDM, לדף הבית' : 'KDM · Kedem, home'}" width="384" height="150"></a>
  <nav>${s.nav.map((n) => `<a href="#">${esc(n)}</a>`).join('')}<a class="lang" href="#" lang="${lang === 'he' ? 'en' : 'he'}">${esc(s.other)}</a><span class="menu">${esc(s.menu)}</span></nav>
</header>`;
}

const intro = (lang) => {
  const s = S[lang];
  return `<section class="intro"><div class="wrap intro__grid">
  <p class="intro__label">${esc(s.introLabel)}</p>
  <div><p class="intro__text">${esc(s.intro)}</p>
  <p class="intro__cta"><a class="btn" href="#">${esc(s.explore)} ${ARR}</a><a class="link" href="#">${esc(s.about)}</a></p></div>
</div></section>`;
};

function heroA(lang) {
  const t = COPY[lang], s = S[lang];
  const mark = `${P}/brand/${lang === 'he' ? 'hebrew' : 'latin'}-ivory.svg`;
  return doc(lang, 'Study · Hero A', lang === 'he' ? 'סקיצה · פתיחה A · גרפית' : 'Study · Hero A · graphic-led', `
<div class="on-cobalt ha">
  ${header(lang, true)}
  <section class="wrap ha__body">
    <p class="ha__kicker">${esc(s.kicker)}</p>
    <h1 class="ha__title">${t.tagline.map((l) => `<span>${esc(l)}</span>`).join('')}</h1>
  </section>
  <img class="ha__mark" src="${mark}" alt="" aria-hidden="true">
  <p class="ha__note">${esc(s.noteA)}</p>
</div>
${intro(lang)}`);
}

function heroB(lang) {
  const t = COPY[lang], s = S[lang];
  return doc(lang, 'Study · Hero B', lang === 'he' ? 'סקיצה · פתיחה B · אנושית' : 'Study · Hero B · human-led', `
${header(lang, false)}
<section class="hb">
  <div class="hb__text">
    <h1 class="hb__title">${t.tagline.map((l) => `<span>${esc(l)}</span>`).join('')}</h1>
    <p class="hb__lead">${esc(s.leadB)}</p>
    <p><a class="btn" href="#">${esc(s.explore)} ${ARR}</a></p>
  </div>
  <figure class="hb__fig"><img src="${P}/img/photos/team-talks.webp" alt="${esc(s.altB)}" width="1800" height="1350"><figcaption>${esc(s.capB)}</figcaption></figure>
</section>
<div style="height:80px"></div>`);
}

function portfolio(lang) {
  const s = S[lang], sc = s.school, iv = s.ivri;
  const facts = (a) => `<p class="feat__facts">${a.map((f) => `<span>${esc(f)}</span>`).join('')}</p>`;
  return doc(lang, 'Study · Portfolio', lang === 'he' ? 'סקיצה · תיק העבודות' : 'Study · Portfolio section', `
${header(lang, false)}
<section class="wrap pf">
  <div class="pf__head">
    <h2 class="pf__title">${s.pfTitle.map(esc).join('<br>')}</h2>
    <p class="pf__intro">${esc(s.pfIntro)}</p>
  </div>

  <article class="feat">
    <figure class="feat__media feat__photo" style="margin:0"><img src="${P}/img/work/school.webp" alt="${esc(sc.alt)}" width="1600" height="1200"><figcaption class="feat__caption">${esc(sc.cap)}</figcaption></figure>
    <div class="feat__text">
      <span class="badge badge--school"><img src="${P}/img/fields/school.svg" alt="${esc(sc.badge)}" width="304" height="528"></span>
      <p class="feat__rel">${esc(sc.rel)}</p>
      <h3 class="feat__name">${esc(sc.name)}</h3>
      <p class="feat__say">${esc(sc.say)}</p>
      <p class="feat__body">${esc(sc.body)}</p>
      ${facts(sc.facts)}
      <p class="feat__actions"><a class="btn" href="${SCHOOL_URL}">${esc(sc.visit)} ${OUT}</a><a class="link" href="#">${esc(sc.more)} ${ARR}</a></p>
      <p class="feat__note">${esc(sc.note)}</p>
    </div>
  </article>

  <article class="feat feat--flip">
    <figure class="feat__media" style="margin:0"><div class="field-ivri"><img src="${P}/img/fields/ivri.webp" alt="${esc(iv.alt)}" width="900" height="604"></div><figcaption class="feat__caption">${esc(iv.cap)}</figcaption></figure>
    <div class="feat__text">
      <p class="feat__rel">${esc(iv.rel)}</p>
      <h3 class="feat__name">${esc(iv.name)}</h3>
      <div class="ivri-lines" style="margin-top:22px">${iv.lines.map((l) => `<p>${esc(l)}</p>`).join('')}</div>
      <p class="feat__body">${esc(iv.body)}</p>
      ${facts(iv.facts)}
      <p class="feat__actions"><a class="btn btn--line" href="${IVRI_URL}">${esc(iv.visit)} ${OUT}</a><a class="link" href="#">${esc(iv.more)} ${ARR}</a></p>
    </div>
  </article>

  <div class="dev">
    <p class="dev__label">${esc(s.devLabel)}</p>
    <div class="dev__list">
      <article class="dev__item dev__item--plain">
        <h3 class="dev__name">${esc(s.two.name)}</h3>
        <p>${esc(s.two.body)}</p>
        <p class="dev__meta">${esc(s.two.meta)}</p>
        <p><a class="link" href="#">${esc(s.two.more)} ${ARR}</a></p>
      </article>
      <article class="dev__item">
        <img class="dev__thumb" src="${P}/img/work/stage.webp" alt="${esc(s.bama.alt)}" width="1600" height="1200">
        <h3 class="dev__name">${esc(s.bama.name)}</h3>
        <p>${esc(s.bama.body)}</p>
        <p class="dev__meta">${esc(s.bama.meta)}</p>
        <p><a class="link" href="#">${esc(s.bama.more)} ${ARR}</a></p>
      </article>
    </div>
  </div>
  <p class="also"><span class="also__label">${esc(s.alsoLabel)}</span>${s.also.map((a) => `<a href="#">${esc(a)}</a>`).join('')}</p>
</section>`);
}

mkdirSync('studies/out', { recursive: true });
for (const l of ['en', 'he']) {
  writeFileSync(`studies/out/hero-a-${l}.html`, heroA(l));
  writeFileSync(`studies/out/hero-b-${l}.html`, heroB(l));
  writeFileSync(`studies/out/portfolio-${l}.html`, portfolio(l));
}
console.log('studies/out: hero-a, hero-b, portfolio × en, he');
