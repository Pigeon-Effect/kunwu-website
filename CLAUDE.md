# Kunwu Kung Fu – Website

Website for **坤武功夫国际交流中心 / Kunwu International Shaolin Kung Fu Training Center** (English name with "Shaolin" since Dec 2026, at the school's request; the Chinese name is unchanged).
Masters: **释延淞 (Shi Yansong)** and **释延涛 (Shi Yantao)**, Meihua Quan successors and lay disciples of the Shaolin Temple.
Location: Heze, Shandong, China.

## Goals
- Simple, clear, fast. Mobile first, works equally well on desktop.
- Bilingual: English (`/en/`) and Simplified Chinese (`/zh/`). Every page exists in both languages.
- Visitors can sign up and pay directly (Stripe Payment Links, no own backend).
- Strong insight into life at the school: photos, short video clips (a daily schedule once the school confirms one).
- Must load fast in mainland China AND abroad.

## Stack
- Astro (static output), Tailwind CSS, TypeScript
- Astro i18n routing: `defaultLocale: 'en'`, `locales: ['en', 'zh']`, `prefixDefaultLocale: true`
- Content in Astro content collections (Markdown/MDX), one file per language
- UI strings in `src/i18n/{en,zh}.json`
- Deployment: GitHub Pages via `withastro/action` (GitHub Actions). Base path from `SITE_BASE` (default `/kunwu-website/`, `/` for a domain root)
- Custom domain via `public/CNAME`; `site` set in `astro.config.mjs`

## Hard rules (China compatibility)
- NO Google services: no Google Fonts, Maps, Analytics, reCAPTCHA, YouTube embeds.
- NO external CDNs for JS/CSS. Everything self-hosted and bundled.
- One typeface, in its two scripts: Source Serif 4 for Latin (@fontsource, latin + latin-ext for pinyin, regular only) and Noto Serif SC (Source Han Serif) for Chinese. No other fonts. English pages: Source Serif first; Chinese pages: Noto Serif SC first (full-width punctuation).
- Chinese font = never the full font: after `astro build`, `scripts/fonts.mjs` subsets Noto Serif SC per language to exactly the characters the built pages show (`dist/fonts/han-en.woff2`, `han-zh.woff2`, plus `-extra` for rare characters the "chinese-simplified" cut lacks, e.g. 黐), hashed. Part of `npm run build`.
- Images via Astro `<Picture>` (`Photo`: AVIF + WebP, lazy loading, never wider than the original).
- Videos: short compressed MP4 (H.264, <5 MB each), self-hosted, `preload="none"` with poster image. External links to YouTube / Bilibili allowed as plain links only.
- Maps: no embeds from map services. The one map (/contact) is Leaflet, bundled, on OpenStreetMap tiles fetched once by `npm run map` (`scripts/map.mjs`: zoom 10–14 around Heze, + 15–16 around the school once `contact.coordinates` is set in `src/config/site.ts`; toned to paper and ink) and served from `public/map/` – the site itself. OSM tile policy: never more than 250 tiles at zoom 13 or above. Credit "© OpenStreetMap contributors" under the map and on /legal.
- Minimal JavaScript, and every page works without it. Small scripts only for: the menu bar (hides while scrolling down, back on scrolling up), the language switch's knob, the calligraphy writing itself, the gallery's photo viewer, the map on /contact (Leaflet, fetched only after the page has loaded; until then and without JS a picture of the same view), and the online forms (pdf-lib, loaded only when a PDF is made). The logo's move between pages is CSS only (cross-document view transitions).

## Pages (both languages)
1. Home – one screen, no scrolling (Base `fit`): the logo beside the name 坤武功夫 (in the brush), the full name and place in one card, and one photograph (`grpTempleSteps`: a monk and some twenty students on the steps of a temple hall) in the rest of the height – at most square on phones (cut at the sides around the monk), whole on wider screens. It is also the social preview image (`npm run icons`). Nothing else: no sections, no buttons, no tagline. If a screen is too short, it scrolls rather than cut anything off.
2. Masters – three: 释延朋 (first), 释延淞, 释延涛, names in the brush (data in `src/data/masters.ts`)
3. Gallery (`/gallery/`) – photo gallery (Shi Yanpeng's photos and the masters; students – training with the masters, group photos and partner drills; the school), video clips (hidden until there are some). There is no daily schedule page: the schedule was a draft and has been removed.
4. Training – ONE program (not several): the branches of kung fu (Shaolin Kung Fu, Tai Chi, MMA, Wing Chun) in one card, then Neigong 内功 – the inner, spiritual side – in its own card, then lengths of stay and prices. The only thing a visitor chooses is how long they stay (and so the price). Prices (`src/config/booking.ts`, set 2026-12-06 in euro, replacing the school's yuan list of the day before): the shorter the stay, the more a week costs – 1/2/3 weeks €450/800/1,100, 1 month €1,400, 2 months €2,600, 3 months €3,600 (€1,200 a month, the cheapest); beside every price what a week of it costs (`perWeek`, a month = 30 days; on /training and /apply); dollar and yuan fixed alongside at roughly $1.08 / ¥7.5 to the euro, rounded – not converted at the day's rate. Visitors switch € $ ¥ on /training and /apply (`CurrencySwitch.astro`, radio buttons + CSS `:has()`, no JS, not remembered between pages; default € on English pages, ¥ on Chinese ones; `Money.astro` renders all three, CSS shows one). Every stay includes training, three meals and a shared double room (own bathroom, Wi-Fi); registration fee €200 paid separately (clothes, study materials, letter of invitation); single room €800 (¥6,000) a month on top; private lessons Sat/Sun €40 (¥300) an hour. Content: `src/content/training/{en,zh}/*.md` (`part: kungfu | neigong`; the slug is the anchor)
5. Apply (`/apply/`) – 1 application form, 2 medical confirmation (each: fill in online → download the school's PDF with the answers on its lines, or download the blank PDF), 3 send the forms and pay (the registration fee, and one Stripe Payment Link per length of stay)
6. FAQ – content in `src/content/faq/`, no page yet
7. Contact – address with a small map (`SchoolMap.astro`: drag, + / −, the wheel only after a click; Heze without a pin until the school's coordinates are known – OpenStreetMap does not know the hotel or the industrial park), the Chinese address large (for a taxi driver); WeChat QR code, email, phone each appear only once filled in in `src/config/site.ts`
8. Legal notice (`/legal/`) – privacy, fonts, calligraphy and map; site operator, booking terms, photo credits appear once their texts exist (`legal.operatorText`, `termsText`, `photosText`)

## Forms (LaTeX)
- One definition for both the PDF and the online form: `src/data/forms.ts` (sections, fields, texts in en + zh).
- `npm run forms` (`scripts/forms/build.mjs` + `kunwu-form.sty`, XeLaTeX with fontspec/xeCJK/hyperref) writes fillable PDFs `public/forms/kunwu-{application,medical}-form-{en,zh}.pdf` – the same two typefaces as the site, subset. Needs a TeX distribution (MiKTeX/TeX Live) with xelatex; outputs are committed. Re-run after changing forms.ts.
- On the site, `FormFill.astro` renders the same fields; `src/lib/fill-pdf.ts` writes the answers onto the PDF's lines in the browser (Latin in Helvetica, Chinese drawn through a canvas) and removes the form fields. Nothing is sent anywhere. Field names: camelCase (hyperref drops `_`); a choice's box is `name + Value` (`pdfName`).
- Signatures and the doctor's part stay handwritten on the printed form.

## Design direction (clarity and simplicity, Dec 2026)
- The spirit is Chan: nothing that is not needed. Warm white paper, black ink, one typeface, one column of rounded cards, hairlines. No ornaments, no paintings, no textures, no carved or decorated bars, no seals, no coloured accents. The only images besides photographs: the logo, and the brush calligraphy of 坤武功夫 and the master names.
- One centred column (`.col`, `--col` 42rem) for everything – header, cards, photos, footer. Nothing runs the full width of the screen.
- Cards: every part of a page stands in its own `.card` (card colour, 1px `line` edge, radius `--r-card` 1.125rem, gap `--gap`); the page head is a card too. Photos are rounded (`--r-inner` 0.75rem). Buttons and controls are pills. Lists: round points (`disc`, in `ink-soft`), no dashes.
- Header: the logo (`src/assets/brand/kunwu-logo.png`, the monk in the taiji without lettering; home link, 56/64 px) on the left; the five pages (Masters, Gallery, Training, Apply, Contact) in one rounded groove that fills the space up to the language switch, pages spread evenly, current page raised as a white key; the language switch on the right (a groove with EN | 中文 and a knob on the current language – a link to the same page in the other language; with JS the knob slides first). A hairline under the header sets it off from the page. On phones: logo and switch on one line, the pages below, spread over the width. With JS the bar sticks to the top: it slides away while scrolling down (and on jumps to anchors) and comes back on scrolling up or when focused. While the page passes under it (`.is-floating`) it is frosted paper (78 %, blur) without the hairline and fades out over 2rem below, so nothing looks cut off.
- The logo in the bar: on the home page it stands large beside the name and is not in the bar at all – the groove reaches to the left edge (desktop; the bar keeps the logo's height, so only the groove's length changes), on phones the switch stands alone on the first line. On every other page the logo is in the bar and the groove is shorter. Between pages the logo moves from one place to the other while the groove draws back (or reaches out) and its pages and the switch glide along: cross-document view transitions, `@view-transition { navigation: auto }` in global.css, off with reduced motion; names: `kunwu-logo` (`.vt-logo`), `menu` (the groove), `menu-<page>` (each page, so they slide instead of scaling), `lang-switch`. All groups 0.6 s, the page itself cross-fades in 0.3 s. Both logo places use the same image file (`Logo.astro`, 288 px WebP) so it is cached when it moves.
- Calligraphy: `Calligraphy.astro` writes painted strokes (sprites in `src/assets/calligraphy/`, `src/data/calligraphy.json`) when they scroll into view; decorative (`aria-hidden`), the real text always beside it (sr-only). Only the characters of 坤武功夫 and the three master names are painted: new ones → `SITE` in `scripts/ink/calligraphy.mjs`, `npm run calligraphy` (keeps the old characters byte-identical by replaying the historical order). Credit + Arphic Public License on /legal (`public/licenses/ARPHICPL.TXT`).
- Footer: one hairline, then the logo on the left (small, a link home except on the home page), © year and the school's name in the page's language centred, the legal notice on the right. Phones: name and legal notice one above the other in the middle, the logo beside them.
- No buttons or calls to action that lead to other pages – the menu is the only way between pages. The only framed elements are actions within a page (open the online form, download the PDF).
- Tokens (`src/styles/global.css`): `paper` #F7F5F0 · `card` #FDFCFA · `ink` #1C1B19 · `ink-soft` #66615A secondary text · `line` card edges and hairlines (ink at 12 %) · `track` the grooves (ink at 5.5 %). Headings regular weight, set by size and space alone; Chinese headings slightly tracked.
- Photos: untoned, rounded; master portraits 4:5, gallery tiles 3:4 in an even grid (3 / 2 columns), one card per gallery group. Keep the number of photos per gallery group a multiple of 6 so the rows close on phones and desktops.
- Logo, favicons and touch icons: `npm run icons` (`scripts/icons.mjs`) cuts the logo out of `src/assets/brand/source/monk-logo-original_AI-WATERMARK.jpg` (above the lettering, so neither the lettering nor the watermark) and makes `favicon.ico`, `favicon.png`, the touch icons and the social image (the home photograph and the name).
- Placeholders: nothing unknown is shown on the site except the payment details (Stripe links, payment methods, cancellation policy). Everything else that is not known yet is left out until it is.
- Motion: hover colour changes, the knob of the language switch, the brush writing, the menu bar sliding, the logo moving between pages; all off with `prefers-reduced-motion`.
- Weight: keep every page ≥ 95 in Lighthouse mobile. The home photograph, the logo (one file, also in the footer) and the map's picture on /contact (its largest paint on phones) are the only eager images.
- The previous design (lacquer nav bar, paintings, seals) is kept on the branch `archive/lacquer-design`, not in `main`.

## Conventions
- Accessible: semantic HTML, alt text in both languages, visible focus, `prefers-reduced-motion` respected.
- `lang` attribute set per page (`en`, `zh-Hans`).
- Language switch keeps the current page (e.g. `/en/master/` ↔ `/zh/master/`).
- Payment Link URLs live in one config file (`src/config/booking.ts`), never hard-coded in pages.
- Keep Lighthouse performance ≥ 95 on mobile.

## Open questions (do not invent answers)
- Final domain (logo shows `yanpengshaolin.com`)
- Accepted payment methods (card? WeChat Pay? Alipay?), cancellation policy; accommodation details beyond the room (heating, laundry); what exactly neigong covers (the list on /training is a first draft from what the site already shows: breathing, 站桩, 静坐, 八段锦)
- Who receives payments (Stripe account owner)
- Exact address spelling and contact details (WeChat ID, email); the school's coordinates for the pin on the map (a link from Amap / Baidu / Google Maps would do)
