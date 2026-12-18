# kedem.world

The KDM umbrella site (Theo Landau and Avital Schreiber Levy): Kedem School, Ivri, 2.1, Stage of the Nation (Bamat HaUma) at the ICC Jerusalem, the KDM Institute, KDM at ARC, and adult learning. Hebrew and English.

- All copy: `src/content.mjs` (both languages side by side). Look: `src/styles.css`.
- `npm run dev` builds and serves on :8090. `npm start` (Railway) builds and serves on `$PORT`.
- No dependencies. `build.mjs` writes static pages to `dist/{en,he}/…`; `server.mjs` serves them, sends `/` to Hebrew or English by the browser's language, and 301s bare `kedem.world` to `www`.
- Add an event: append to `events` in both languages in `src/content.mjs`.

## Hooking up kedem.world (Railway)
1. Railway → New → Deploy from GitHub repo → this repo. Settings → Networking → Custom Domain → `www.kedem.world`.
2. At the registrar: `CNAME www → <railway target>`, `TXT _railway-verify.www → <value>`.
3. Bare `kedem.world`: forward (301) to `https://www.kedem.world`, or ALIAS/flattened CNAME to Railway and attach it there too.

## The design (Sculpture, 18 Dec 2026)
Built from the KDM design handoff (board 04 + brand files): cobalt #2445C4, ivory #F6F1E7, stone #E4D9C3, ink #15171F, ochre #E9AE27 (accent only); Frank Ruhl Libre + IBM Plex Sans Hebrew (Google Fonts, OFL).
- Logo: `public/brand/bilingual-horizontal-{cobalt,ivory}.svg`, favicon `public/favicon.svg` — the supplied masters, never retyped or mirrored.
- Pattern: `public/brand/mosaic.svg` (one repeat unit), only in its own bounded zones (the strip under the hero arch, the panel beside the five words).
- Pages per language: home, /work, /ideas (+ article template), /people, /contact, and one page per venture. Old addresses /toldot → /2pt1 and /stage → /bama (301, server.mjs).
- Each institution keeps its own field (`FIELDS` in src/content.mjs): the school's emblem and wordmark on #073B82 (`public/img/fields/school.svg`, from the school's own vector masters); Ivri's mark on #C8E0E0 (`public/img/fields/ivri.webp`, from the Ivri site's logo-ink.png); 2.1 and BAMA as word-only placeholders until their identities arrive. To swap in a real identity, change that entry's `kind` and drop the file in `public/img/fields/`.
- SEO: canonical, hreflang (en / he / x-default), Open Graph images `public/og.png` and `og-he.png`, `sitemap.xml` and `robots.txt` (written by build.mjs).

## Placeholders before publication
- Hero photo (`public/img/ref/place.webp`) and the Ideas engraving (`public/img/ref/engraving-book.webp`) are generated art-direction references, captioned as such. Replace with commissioned photography / a real engraving.
- The Ideas article is a layout study marked “draft copy”.
- Ivri's mark is a 900 px PNG; ask Ivri for its vector master.

## To confirm (drafts)
- Titles for Theo and Avital on KDM (now "Founder" / "מייסד/ת").
- The Institute's name and description.
- How we describe the ICC role ("KDM runs its programming as consultants to the ICC").
- Contact address (now theo@kedem.world and avital@kedem.world; switch to an @kedem.world address).
- Ivri's description (taken from the school site; ivrifellows.com was down when this was written).
- Adult-learning copy.

## Portfolio
Four on home and /work (`PORTFOLIO`): Kedem School, Ivri, 2.1 (was Toldot), Stage of the Nation / במת האומה (Bamat HaUma; was BAMA). Under “Also at KDM” (`ALSO`): KDM Institute, KDM at ARC, Adult learning. Photographs on venture pages: `photo` in `FIELDS`.
