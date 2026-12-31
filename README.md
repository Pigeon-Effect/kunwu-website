# Kunwu Kung Fu – website

Static, bilingual (English / 简体中文) site for 坤武国际功夫文化中心 in Heze, Shandong.
Astro 7 · Tailwind CSS 4 · TypeScript (strict). Zero external requests – see `CLAUDE.md` for the rules.

## Commands

| | |
|---|---|
| `npm install` | install dependencies |
| `npm run dev` | dev server at http://localhost:4321 |
| `npm run build` | `astro check` + `astro build` + `scripts/fonts.mjs` (subsets the Chinese font per language to the characters in use) + `verify-dist` (fails on any external script/style/font/image or Google/CDN host) |
| `npm run preview` | serve `dist/` |
| `npm run placeholders` | list all missing content (`[PLACEHOLDER: …]`) |
| `npm run forms` | rebuild the two fillable PDF forms in English and Chinese from `src/data/forms.ts` (XeLaTeX; needs MiKTeX or TeX Live) → `public/forms/` |
| `npm run icons` | cut the logo out of its source image and make the favicons, touch icons and the social image |
| `npm run map` | fetch the OpenStreetMap tiles for the map on /contact once, toned to the site's colours (`scripts/map.mjs`) → `public/map/`, `src/data/map.json`; re-run after setting the school's coordinates |
| `npm run calligraphy` | paint the brush characters for 坤武功夫 and the master names (`scripts/ink/calligraphy.mjs`) → `src/assets/calligraphy/` |

### Windows with Smart App Control

Windows may block Astro's native compiler (`astro.win32-x64-msvc.node`, "An Application Control policy has blocked this file").
Install the WebAssembly build of the compiler locally – Astro falls back to it automatically:

```
npm install --no-save --force @astrojs/compiler-binding-wasm32-wasi@0.5.3
```

(Match the version to `node_modules/@astrojs/compiler-binding/package.json`. Re-run after every `npm install`. CI on Linux does not need it.)

## Where things live

| What | Where |
|---|---|
| Prices, lengths of stay, **Stripe Payment Links** (one program, one link per length of stay) | `src/config/booking.ts` (only place) |
| Address, email, WeChat, phone, map coordinates | `src/config/site.ts` |
| Masters (biographies, credentials, portraits; Shi Yanpeng first) | `src/data/masters.ts` |
| Photos (alt texts, replace flags) / gallery order | `src/data/photos.ts` / `src/data/gallery.ts` – inventory in `images.todo.md` |
| The application and medical forms (fields and texts for PDF and website) | `src/data/forms.ts` → `npm run forms` |
| The program: branches of kung fu, and neigong | `src/content/training/{en,zh}/*.md` |
| FAQ (no page yet) | `src/content/faq/{en,zh}/*.md` |
| UI text | `src/i18n/{en,zh}.json` (zh is type-checked against en) |
| Video clips | `public/videos/` + `src/data/videos.ts` |
| Colours, type, layout | `src/styles/global.css` |

Anything written as `[PLACEHOLDER: …]` is highlighted on the page automatically – only the payment methods and terms
still are (and the Stripe links show "not open yet"). Everything else that is not known yet is simply not shown: the contact page shows WeChat, email and phone
only once they are filled in in `src/config/site.ts`, the legal notice shows the operator, booking terms and photo
credits only once their texts exist (`legal.*Text` in the i18n files), and the video section stays hidden until there
are clips.

## Design

Clarity and simplicity: warm white paper, black ink, one typeface, one column of rounded cards. No ornaments, no
buttons that lead to other pages – the menu is the way between pages.

| | | |
|---|---|---|
| paper | `#F7F5F0` | the page |
| ink | `#1C1B19` | text |
| ink-soft | `#66615A` | secondary text, labels, the menu |
| card | `#FDFCFA` | the cards, a shade lighter than the paper |
| line | ink at 12 % | the cards' edges, hairlines, table rows |
| track | ink at 5.5 % | the groove of the menu and the language switch |

**Type** – one typeface in its two scripts: Source Serif 4 (Latin) and Noto Serif SC / Source Han Serif (Chinese),
regular weight only; headings are set by size and space alone. English pages put Source Serif first, Chinese pages
Noto Serif SC (so punctuation is full-width). The Chinese font is cut after every build to exactly the characters each
language's pages show (`scripts/fonts.mjs`: ~16 KB for the English pages, ~140 KB for the Chinese ones).

**Layout** – everything in one centred column (`.col`, 42rem), and every part of a page in its own card (`.card`:
rounded 18 px, hairline edge); photos inside are rounded 12 px. The home page is exactly one screen: the logo beside
the brush name, the full name, and one photograph – masters and students on the steps of a temple hall – in the rest of the height. The header holds the logo (the monk in the taiji, home
link), the five pages in one rounded groove (the current one raised) and the language switch (EN | 中文, a knob that
slides to the other language), set off from the page by a hairline; on phones the pages sit on their own line. The
footer, without a card: the logo and the school's name in both languages, centred, place and phone below; under a
hairline © and the legal notice. On the home page the logo stands beside the name instead of in the bar, and the groove reaches to the left
edge; on the way to any other page the logo moves up into the bar while the groove draws back to make room for it
(CSS view transitions, names in `Header.astro` and `.vt-logo`); with JavaScript the bar hides while you scroll down
and returns when you scroll up.

**Calligraphy** – 坤武功夫 on the home page and the masters' names are written with the brush stroke by stroke as they
come into view (`Calligraphy.astro`; the real text is always there for screen readers and search). The characters are
painted by `npm run calligraphy` from Make Me a Hanzi's stroke data and Arphic PL KaitiM GB outlines (licence in
`public/licenses/`); new characters: add them to `SITE` in `scripts/ink/calligraphy.mjs`.

**Map** – /contact shows a small map: Leaflet, bundled with the site, on OpenStreetMap tiles that `npm run map` fetched
once and serves from the site itself (nothing is loaded from a map service – fast in China too). Without JavaScript,
and until the map is ready, a picture of the same view stands in its place. It shows Heze until the school's
coordinates are set (`contact.coordinates` in `src/config/site.ts`, then `npm run map`), and then a pin.

**Forms** – `src/data/forms.ts` defines both forms once. `npm run forms` sets them with XeLaTeX
(`scripts/forms/kunwu-form.sty`) as fillable A4 PDFs in English and Chinese. On /apply visitors can fill them in on the
page; `src/lib/fill-pdf.ts` (pdf-lib) writes the answers onto the PDF's lines in the browser and downloads it – nothing
is sent anywhere. Or they download the blank PDF and fill it in on screen or by hand.

The previous design (lacquer nav bar, paintings, seals) is on the branch `archive/lacquer-design`.

## Deployment

The site runs on Cloudflare as a Worker with static files (`wrangler.jsonc`), at https://kunwukungfu.com. A push to
`main` builds and deploys it (Workers Builds, connected to this repository: build command `npm run build`, deploy
command `npx wrangler deploy`). A Worker and not Cloudflare Pages, because only a Worker can send email.

- `dist/` is served as plain files; cache rules in `public/_headers` (which also keeps the `workers.dev` address out of search engines).
- `worker/index.ts` answers two addresses: `/` (to `/en/` or `/zh/`, by the browser's language) and `/api/signup`.
- To try it with the form: `npm run build && npx wrangler dev`. Emails are not sent, but written to `.wrangler/tmp/`.
- The old address, https://pigeon-effect.github.io/kunwu-website/, keeps the last version deployed there until
  Actions → "Redirect the old address" → **Run workflow** is run once; then every page there leads to the new one.

**Sign-up form** – `SignUp.astro` on /apply → `/api/signup` → one email to the school's mailbox, with the visitor's
address as reply-to. The mailbox is not in the code: it is the
secret `MAIL_TO` of the Worker (Cloudflare dashboard → the Worker → Settings → Variables and Secrets), and must be a
verified address there (Email Service → Email Routing → Destination Addresses). Changing it needs no commit –
except when sign-ups start going straight to the school: until then they go to whoever looks after the website, who passes
them on, and the privacy texts say so (`legal.privacy` and `signup.privacy` in `src/i18n/`). Locally:
a file `.dev.vars` with `MAIL_TO=test@example.com` (not committed). The address shown on the site is separate:
`contact.email` in `src/config/site.ts`, `null` until the school's mailbox is confirmed.
