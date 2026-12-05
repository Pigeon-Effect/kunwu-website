# Kunwu Kung Fu – Website

Website for **坤武功夫国际交流中心 / Kunwu International Kung Fu Training Center**.
Masters: **释延淞 (Shi Yansong)** and **释延涛 (Shi Yantao)**, Meihua Quan successors and lay disciples of the Shaolin Temple.
Location: Heze, Shandong, China.

## Goals
- Simple, clear, fast. Mobile first, works equally well on desktop.
- Bilingual: English (`/en/`) and Simplified Chinese (`/zh/`). Every page exists in both languages.
- Visitors can sign up and pay directly (Stripe Payment Links, no own backend).
- Strong insight into daily life at the school: daily schedule, photos, short video clips.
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
- Maps: static image or OpenStreetMap link, no embed.
- Minimal JavaScript. Zero-JS pages except: the gallery's photo viewer, and the online forms (pdf-lib, loaded only when a PDF is made).

## Pages (both languages)
1. Home – only the name 坤武功夫, the full name and place, one photograph (Shi Yanpeng in meditation) and one line. Nothing else: no sections, no buttons.
2. Masters – 释延淞 and 释延涛 (data in `src/data/masters.ts`; 释延朋 kept there with `visible: false`)
3. Daily life – daily schedule (table), living / food / rest, photo gallery (Shi Yanpeng's photos, the masters, the school), video clips (hidden until there are some)
4. Training – what every stay includes, then the programs (Shaolin Kung Fu, Tai Chi, MMA, Wing Chun): description, what you train, durations and prices
5. Apply (`/apply/`) – 1 application form, 2 medical confirmation (each: fill in online → download the school's PDF with the answers on its lines, or download the blank PDF), 3 send the forms and pay (Stripe Payment Link per program/duration)
6. FAQ – content in `src/content/faq/`, no page yet
7. Contact – address (the Chinese address large, for a taxi driver), WeChat QR code, email, phone
8. Legal notice (`/legal/`) – site operator, privacy, booking terms, photographs, fonts

## Forms (LaTeX)
- One definition for both the PDF and the online form: `src/data/forms.ts` (sections, fields, texts in en + zh).
- `npm run forms` (`scripts/forms/build.mjs` + `kunwu-form.sty`, XeLaTeX with fontspec/xeCJK/hyperref) writes fillable PDFs `public/forms/kunwu-{application,medical}-form-{en,zh}.pdf` – the same two typefaces as the site, subset. Needs a TeX distribution (MiKTeX/TeX Live) with xelatex; outputs are committed. Re-run after changing forms.ts.
- On the site, `FormFill.astro` renders the same fields; `src/lib/fill-pdf.ts` writes the answers onto the PDF's lines in the browser (Latin in Helvetica, Chinese drawn through a canvas) and removes the form fields. Nothing is sent anywhere. Field names: camelCase (hyperref drops `_`); a choice's box is `name + Value` (`pdfName`).
- Signatures and the doctor's part stay handwritten on the printed form.

## Design direction (clarity and simplicity, Dec 2026)
- The spirit is Chan: nothing that is not needed. Warm white paper, black ink, one typeface, one column, hairlines. No logo, no ornaments, no paintings, no textures, no carved or decorated bars, no seals, no calligraphy images, no coloured accents.
- One centred column (`.col`, `--col` 38rem) for everything – header, text, photos, footer. Nothing runs the full width of the screen.
- Header: the name as plain text (home link) on the left, the five pages (Masters, Daily life, Training, Apply, Contact) and the other language on the right; on phones the pages on their own line below, spread evenly. Current page: ink with a thin underline. On the home page the name's place stays empty (the page itself is the name). Zero JS.
- Footer: one hairline, one line of small print (© year, the school's names) and the link to the legal notice.
- No buttons or calls to action that lead to other pages – the menu is the only way between pages. The only framed elements are actions within a page (open the online form, download the PDF).
- Tokens (`src/styles/global.css`): `paper` #F7F5F0 · `ink` #1C1B19 · `ink-soft` #66615A secondary text · `line` hairlines (ink at 14 %). Headings regular weight, set by size and space alone; Chinese headings slightly tracked.
- Photos: plain, unframed, untoned; master portraits 4:5, gallery tiles 3:4 in an even grid (3 / 2 columns). Keep the number of photos per gallery group a multiple of 6 so the rows close on phones and desktops.
- Favicon / touch icons: ☷, the trigram kun (坤), three broken ink bars on paper. Social image: the home photograph and the name. Both made by `npm run icons` (`scripts/icons.mjs`).
- Motion: none beyond hover colour changes; respect `prefers-reduced-motion`.
- Weight: keep every page ≥ 95 in Lighthouse mobile. The home photo is the only eager image.
- The previous design (lacquer nav bar, paintings, calligraphy, seals) is kept on the branch `archive/lacquer-design`, not in `main`.

## Conventions
- Accessible: semantic HTML, alt text in both languages, visible focus, `prefers-reduced-motion` respected.
- `lang` attribute set per page (`en`, `zh-Hans`).
- Language switch keeps the current page (e.g. `/en/master/` ↔ `/zh/master/`).
- Payment Link URLs live in one config file (`src/config/booking.ts`), never hard-coded in pages.
- Keep Lighthouse performance ≥ 95 on mobile.

## Open questions (do not invent answers)
- Final domain (logo shows `yanpengshaolin.com`)
- Programs, durations, prices, accommodation details
- Who receives payments (Stripe account owner)
- Exact address spelling and contact details (WeChat ID, email)
