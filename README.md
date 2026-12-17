# kedem.world

The KDM umbrella site (Theo Landau and Avital Schreiber Levy): Kedem School, the planned middle and high school, the KDM Institute (working name), Ivri, adult learning, and Bamat HaUma at the ICC Jerusalem. Hebrew and English.

- All copy: `src/content.mjs` (both languages side by side). Look: `src/styles.css`.
- `npm run dev` builds and serves on :8090. `npm start` (Railway) builds and serves on `$PORT`.
- No dependencies. `build.mjs` writes static pages to `dist/{en,he}/…`; `server.mjs` serves them, sends `/` to Hebrew or English by the browser's language, and 301s bare `kedem.world` to `www`.
- Add an event: append to `events` in both languages in `src/content.mjs`.

## Hooking up kedem.world (Railway)
1. Railway → New → Deploy from GitHub repo → this repo. Settings → Networking → Custom Domain → `www.kedem.world`.
2. At the registrar: `CNAME www → <railway target>`, `TXT _railway-verify.www → <value>`.
3. Bare `kedem.world`: forward (301) to `https://www.kedem.world`, or ALIAS/flattened CNAME to Railway and attach it there too.

## To confirm (drafts)
- Titles for Theo and Avital on KDM (now "Founder" / "מייסד/ת").
- The Institute's name and description.
- How we describe the ICC role ("KDM runs its programming as consultants to the ICC").
- Contact address (now shalom@kdmjlm.org; switch to an @kedem.world address).
- Ivri's description (taken from the school site; ivrifellows.com was down when this was written).
- Adult-learning copy.

## Portfolio (17 Dec 2026)
The home page opens with the manifesto (no names), then five catalogue plates (`WORK` in src/content.mjs): Kedem School, Ivri, Toldot (working name), ARC, Bamat HaUma. The middle/high school page is gone.
To add a photograph: put it in `public/img/work/<key>.webp` (4:3, ~1600 px) and set `img` on that entry; a logo goes in `public/img/logos/` (`logo`).
Waiting for: the ARC pavilion photo, Kisin and Adiri on stage, logos for ARC, Toldot, and Bamat HaUma.
Drafts: the manifesto, the Toldot and ARC copy, "Partner" for Ivri and ARC.
