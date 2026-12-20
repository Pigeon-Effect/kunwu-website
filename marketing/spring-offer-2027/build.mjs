// Spring offer 2027 – three Instagram posters (1080 × 1350, portrait), in the site's look: warm paper, black ink,
// Source Serif 4 and Noto Serif SC, the logo and the brush calligraphy of 坤武功夫.
//
//   node marketing/spring-offer-2027/build.mjs
//
// Writes poster-a-photo.html / poster-b-calligraphy.html / poster-c-one-price.html next to this file and renders
// each to a PNG with the headless Chromium that Playwright installed (%LOCALAPPDATA%/ms-playwright). The prices are
// read from src/config/booking.ts (offer and usual price, euro), so they stay in step with the site.
import { readFile, writeFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { homedir } from 'node:os';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..', '..');
const url = (p) => pathToFileURL(join(root, p)).href;

// ---- prices from the site's config -------------------------------------------------------------------------------
const booking = await readFile(join(root, 'src/config/booking.ts'), 'utf8');
const stays = [...booking.matchAll(/\{ id: 'stay-(\w+)',.*?count: (\d+) \}.*?price: \{ EUR: (\d+).*?offer: \{ EUR: (\d+)/g)].map(
  ([, id, count, usual, offer]) => {
    const unit = id.endsWith('w') ? 'week' : 'month';
    const n = Number(count);
    const days = unit === 'week' ? n * 7 : n * 30;
    return {
      length: `${n} ${unit}${n > 1 ? 's' : ''}`,
      usual: Number(usual),
      offer: Number(offer),
      week: Math.round((Number(offer) * 7) / days),
    };
  },
);
if (stays.length !== 6) throw new Error(`expected six stays with an offer in booking.ts, found ${stays.length}`);
const eur = (n) => `€${n.toLocaleString('en-US')}`;

// ---- the calligraphy, finished (no writing) ----------------------------------------------------------------------
const ink = JSON.parse(await readFile(join(root, 'src/data/calligraphy.json'), 'utf8'));
let inkId = 0;
const brush = (text, size, { vertical = false, gap = 0 } = {}) => {
  const chars = [...text].map((ch) => {
    const c = ink[ch];
    if (!c) throw new Error(`"${ch}" is not painted`);
    const id = `ink${inkId++}`;
    const strokes = c.strokes
      .map((s) => `<svg x="${s.x}" y="${s.y}" width="${s.w}" height="${s.h}" viewBox="${s.sx} ${s.sy} ${s.w} ${s.h}"><use href="#${id}"/></svg>`)
      .join('');
    return `<svg class="ch" viewBox="0 0 256 256" width="${size}" height="${size}"><defs><image id="${id}" href="${url(`src/assets/calligraphy/${c.file}`)}" width="${c.w}" height="${c.h}"/></defs>${strokes}</svg>`;
  });
  return `<span class="brush" style="display:inline-flex;flex-direction:${vertical ? 'column' : 'row'};gap:${gap}px">${chars.join('')}</span>`;
};

// ---- shared look ----------------------------------------------------------------------------------------------
const fonts = (f) => url(`node_modules/@fontsource/${f}`);
const base = `
@font-face { font-family: 'Source Serif 4'; src: url('${fonts('source-serif-4/files/source-serif-4-latin-400-normal.woff2')}') format('woff2'); }
@font-face { font-family: 'Source Serif 4'; src: url('${fonts('source-serif-4/files/source-serif-4-latin-ext-400-normal.woff2')}') format('woff2'); unicode-range: U+0100-024F, U+20AC; }
@font-face { font-family: 'Noto Serif SC'; src: url('${fonts('noto-serif-sc/files/noto-serif-sc-chinese-simplified-400-normal.woff2')}') format('woff2'); }
:root { --paper:#F7F5F0; --card:#FDFCFA; --ink:#1C1B19; --soft:#66615A; --line:rgb(28 27 25 / .12); --track:rgb(28 27 25 / .055); }
* { box-sizing: border-box; margin: 0; }
html, body { width: 1080px; height: 1350px; overflow: hidden; }
body { background: var(--paper); color: var(--ink); font-family: 'Source Serif 4', 'Noto Serif SC', serif; font-weight: 400;
  -webkit-font-smoothing: antialiased; font-variant-numeric: lining-nums tabular-nums; }
.zh { font-family: 'Noto Serif SC', serif; letter-spacing: .08em; }
.soft { color: var(--soft); }
.brush { line-height: 0; mix-blend-mode: multiply; }
.logo { display: block; border-radius: 50%; }
s { text-decoration-thickness: 1.5px; }
`;
const logo = (size) => `<img class="logo" src="${url('src/assets/brand/kunwu-logo.png')}" width="${size}" height="${size}" alt="">`;
const photo = url('src/assets/photos/gallery/others/Weixin Image_20261206004646_2362_4.jpg');
const name = 'Kunwu International Shaolin Kung Fu Training Center';
const nameZh = '坤武国际功夫文化中心';
const domain = 'kungwukongfu.com'; // the site's domain to come (2026-12-20)
const until = 'Register by 31 March 2027';
const included = 'Training, three meals a day and a room – all included.';

const page = (title, css, body) =>
  `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${title}</title><style>${base}${css}</style></head><body>${body}</body></html>`;

// ---- A: the photograph ---------------------------------------------------------------------------------------
const a = page(
  'Spring offer – A, photograph',
  `
body { padding: 64px; display: flex; flex-direction: column; }
.photo { width: 100%; height: 560px; border-radius: 28px; object-fit: cover; object-position: 50% 60%; }
.head { display: flex; justify-content: space-between; align-items: flex-end; margin-top: 52px; }
h1 { font-size: 76px; font-weight: 400; line-height: 1; letter-spacing: -.01em; }
.until { font-size: 30px; margin-top: 18px; }
.prices { display: grid; grid-template-columns: 1fr 1fr; column-gap: 56px; margin-top: 44px; }
.row { display: flex; align-items: baseline; justify-content: space-between; padding: 18px 0; border-top: 1px solid var(--line); font-size: 30px; }
.row .usual { font-size: 22px; margin-right: 14px; }
.foot { margin-top: auto; display: flex; justify-content: space-between; align-items: flex-end; font-size: 22px; line-height: 1.5; padding-top: 22px; border-top: 1px solid var(--line); }
`,
  `
<img class="photo" src="${photo}" alt="">
<div class="head">
  <div>
    <h1>Spring offer</h1>
    <p class="until soft">${until}, China time</p>
  </div>
  ${logo(118)}
</div>
<div class="prices">
  ${stays
    .map((s) => `<div class="row"><span>${s.length}</span><span><s class="usual soft">${eur(s.usual)}</s>${eur(s.offer)}</span></div>`)
    .join('')}
</div>
<p class="soft" style="font-size:24px;margin-top:26px">${included}</p>
<div class="foot"><span>${name}<br><span class="zh soft">${nameZh}</span></span><span>${domain}</span></div>
`,
);

// ---- B: the calligraphy -------------------------------------------------------------------------------------
const b = page(
  'Spring offer – B, calligraphy',
  `
body { padding: 72px 72px 64px; display: grid; grid-template-columns: 236px 1fr; column-gap: 72px; }
.left { display: flex; flex-direction: column; align-items: center; }
.right { display: flex; flex-direction: column; }
.top { display: flex; justify-content: flex-end; }
h1 { font-size: 92px; font-weight: 400; line-height: 1; letter-spacing: -.015em; margin-top: 64px; }
.until { font-size: 32px; margin-top: 22px; }
table { border-collapse: collapse; width: 100%; margin-top: 48px; font-size: 30px; }
td { padding: 15px 0; border-top: 1px solid var(--line); }
tr:last-child td { border-bottom: 1px solid var(--line); }
td.week { font-size: 22px; }
td.price { text-align: right; }
.usual { display: block; font-size: 20px; margin-top: 2px; }
.inc { font-size: 24px; margin-top: 26px; line-height: 1.45; }
.foot { margin-top: auto; padding-top: 22px; border-top: 1px solid var(--line); font-size: 22px; line-height: 1.5; }
`,
  `
<div class="left">${brush('坤武功夫', 236, { vertical: true, gap: 34 })}</div>
<div class="right">
  <div class="top">${logo(112)}</div>
  <h1>Spring offer</h1>
  <p class="until soft">${until}, China time.</p>
  <table>
    ${stays
      .map(
        (s) =>
          `<tr><td>${s.length}</td><td class="week soft">${eur(s.week)} a week</td><td class="price">${eur(s.offer)}<s class="usual soft">${eur(s.usual)}</s></td></tr>`,
      )
      .join('')}
  </table>
  <p class="inc soft">${included} The longer you stay, the less a week costs.</p>
  <div class="foot"><p>${name}</p><p class="zh soft">${nameZh} · Heze, China</p><p>${domain}</p></div>
</div>
`,
);

// ---- C: one price -------------------------------------------------------------------------------------------
const first = stays[0];
const last = stays[stays.length - 1];
const c = page(
  'Spring offer – C, one price',
  `
body { padding: 56px; }
.card { height: 100%; background: var(--card); border: 1px solid var(--line); border-radius: 40px; padding: 72px 76px 64px;
  display: flex; flex-direction: column; }
.top { display: flex; align-items: center; justify-content: space-between; }
.label { font-size: 30px; margin-top: 120px; }
.big { font-size: 250px; line-height: .9; letter-spacing: -.03em; margin-top: 26px; }
.for { font-size: 40px; line-height: 1.3; margin-top: 34px; }
.down { font-size: 30px; line-height: 1.45; margin-top: 30px; }
.pill { align-self: flex-start; margin-top: 56px; padding: 14px 30px; border-radius: 999px; background: var(--track); font-size: 28px; }
.foot { margin-top: auto; padding-top: 24px; border-top: 1px solid var(--line); font-size: 22px; line-height: 1.5; }
`,
  `
<div class="card">
  <div class="top">${brush('坤武功夫', 92, { gap: 4 })}${logo(104)}</div>
  <p class="label soft">Spring offer</p>
  <p class="big">${eur(first.offer)}</p>
  <p class="for">for ${first.length} of Shaolin kung fu –<br>training, meals and a room.</p>
  <p class="down soft">Stay longer and pay less: down to ${eur(last.week)} a week<br>for ${last.length} (${eur(last.offer)} instead of ${eur(last.usual)}).</p>
  <p class="pill">${until}, China time</p>
  <div class="foot" style="display:flex;justify-content:space-between;align-items:flex-end"><div><p>${name}</p><p class="zh soft">${nameZh} · Heze, China</p></div><p>${domain}</p></div>
</div>
`,
);

// ---- write and render ---------------------------------------------------------------------------------------
const posters = { 'poster-a-photo': a, 'poster-b-calligraphy': b, 'poster-c-one-price': c };

const shells = join(process.env.LOCALAPPDATA ?? join(homedir(), 'AppData', 'Local'), 'ms-playwright');
const shellDir = existsSync(shells) ? (await readdir(shells)).filter((d) => d.startsWith('chromium_headless_shell')).sort().pop() : null;
const chrome = shellDir && join(shells, shellDir, 'chrome-headless-shell-win64', 'chrome-headless-shell.exe');

for (const [file, html] of Object.entries(posters)) {
  const htmlPath = join(here, `${file}.html`);
  await writeFile(htmlPath, html);
  if (!chrome || !existsSync(chrome)) {
    console.log(`✓ ${file}.html (no headless Chromium found – open it in a browser at 1080 × 1350)`);
    continue;
  }
  const r = spawnSync(chrome, [
    '--headless',
    '--hide-scrollbars',
    '--allow-file-access-from-files',
    '--force-device-scale-factor=1',
    '--window-size=1080,1350',
    '--virtual-time-budget=4000',
    `--screenshot=${join(here, `${file}.png`)}`,
    pathToFileURL(htmlPath).href,
  ]);
  if (r.status !== 0) throw new Error(`rendering ${file} failed: ${r.stderr}`);
  console.log(`✓ ${file}.png`);
}
