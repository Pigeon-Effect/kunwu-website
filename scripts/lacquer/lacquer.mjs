// 剔红 – carved cinnabar lacquer for the navigation bar and the footer: npm run lacquer
//   npm run lacquer                       everything
//   npm run lacquer -- nav foot labels    only these
//   npm run lacquer -- --proof out/       also write PNG proofs into out/
//
// Carved lacquer is built up from many thin coats of cinnabar lacquer and then cut back into relief. Every
// piece here is modelled as such a carving – a height field lit like a real object (relief.mjs):
//   nav-field     the bar's ground: a rounded lip, ruyi clouds scattered over a polished field (field.mjs);
//                 one long tile (1200 CSS px) that repeats without a seam
//   nav-dragon    the bar's lower edge: a long dragon chasing the flaming pearl (dragon.mjs); the panel's
//                 edge runs along its body. One piece, 2600 CSS px, in three crops (phone / desktop / wide)
//   foot-field    the footer's ground, clouds again
//   foot-dragon   the footer's upper edge: a second dragon, facing the other way, rising from the panel
//   labels        the navigation's words carved in relief (labels.mjs), a plain and a gilded state
// Output: src/assets/lacquer/*.{avif,webp}, src/data/carved.json (the labels' files and sizes).
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';
import { light } from './relief.mjs';
import { bead, clouds, ground } from './field.mjs';
import { carveDragon } from './dragon.mjs';
import { label, LABEL_SCALE } from './labels.mjs';

const root = new URL('../../', import.meta.url);
const outDir = new URL('src/assets/lacquer/', root);
const args = process.argv.slice(2);
const proofAt = args.indexOf('--proof');
const proofDir = proofAt >= 0 ? args[proofAt + 1] : null;
const only = args.filter((a, i) => !a.startsWith('--') && (proofAt < 0 || i !== proofAt + 1));
const want = (k) => !only.length || only.includes(k);
await mkdir(outDir, { recursive: true });

const kb = (b) => `${(b.length / 1024).toFixed(0)} KB`;
/** write AVIF + WebP of a raw buffer (or a crop of it) */
async function save(name, buf, w, h, ch, crop = null, q = { avif: 52, webp: 76 }) {
  let img = sharp(buf, { raw: { width: w, height: h, channels: ch } });
  if (crop) img = img.extract(crop);
  const png = await img.png().toBuffer();
  const avif = await sharp(png).avif({ quality: q.avif, effort: 6 }).toBuffer();
  const webp = await sharp(png).webp({ quality: q.webp, effort: 6, alphaQuality: 90 }).toBuffer();
  await writeFile(new URL(`${name}.avif`, outDir), avif);
  await writeFile(new URL(`${name}.webp`, outDir), webp);
  if (proofDir) await writeFile(`${proofDir}/${name}.png`, png);
  console.log(`✓ lacquer/${name} ${crop ? crop.width : w}×${crop ? crop.height : h}  avif ${kb(avif)}  webp ${kb(webp)}`);
}

const S = 2; // px per CSS px
const TILE = 1200 * S;
const LONG = 2600 * S;

/* ------------------------------------------------------------------ navigation bar (5.25rem = 84 CSS px) */
// The field tile covers the bar down to 62 CSS px; the dragon overlay, from 36 CSS px down to 124, carries
// the ground below the field and the dragon whose body forms the bar's lower edge.
const NAV_FIELD_H = 62 * S;
const NAV_DRAGON_TOP = 36 * S;
const NAV_DRAGON_H = 88 * S;
const BAND_FROM = 110; // bar px where the band ground begins (below the field's fillet)

if (want('nav')) {
  const W = TILE;
  const Hh = NAV_FIELD_H;
  const H = new Float32Array(W * Hh);
  bead(H, W, 0, 12, 1.6, 2.2);
  for (let y = 12; y < 16; y++) for (let x = 0; x < W; x++) H[y * W + x] = 0.55;
  ground(H, W, Hh, 16, 106, 1.5, 5);
  await clouds(H, W, Hh, { band: [22, 100], size: [13, 22], spacing: 220, seed: 7, base: 1.5, amp: 1.1 });
  for (let y = 106; y < 110; y++) for (let x = 0; x < W; x++) H[y * W + x] = 0.55;
  ground(H, W, Hh, 110, 120, 1.25, 6);
  bead(H, W, 120, 124, 0.8, 1.0);
  await save('nav-field', light(H, W, Hh, { wrapX: true, seed: 9 }), W, Hh, 3);

  const d = await carveDragon({
    W: LONG,
    Hc: NAV_DRAGON_H,
    x0: 300,
    yc: 70,
    length: LONG - 520,
    amp: [26, 18],
    wave: [560, 760],
    seed: 3,
    ground: { side: 'above', from: BAND_FROM - NAV_DRAGON_TOP, level: 118 - NAV_DRAGON_TOP },
  });
  const lit = light(d.H, LONG, NAV_DRAGON_H, { alpha: d.alpha, seed: 21 });
  for (const [k, w] of [['s', 480], ['m', 1440], ['l', 2600]])
    await save(`nav-dragon-${k}`, lit, LONG, NAV_DRAGON_H, 4, { left: 0, top: 0, width: w * S, height: NAV_DRAGON_H });
}

/* ------------------------------------------------------------------ footer */
// The dragon rises from the footer's upper edge (its head on the panel, its back against the page); the field
// below carries the footer's content.
const FOOT_DRAGON_H = 88 * S;
const FOOT_FIELD_H = 180 * S;

if (want('foot')) {
  const d = await carveDragon({
    W: LONG,
    Hc: FOOT_DRAGON_H,
    x0: 300,
    yc: 74,
    length: LONG - 560,
    amp: [24, 17],
    wave: [600, 720],
    phase: 1.9,
    seed: 5,
    ground: { side: 'below', to: FOOT_DRAGON_H, level: 74, height: 1.5 },
  });
  // mirrored: the head at the right, facing right – mirrored before it is lit, so the light still falls from
  // the upper left
  const mir = (p) => {
    const o = new Float32Array(p.length);
    for (let y = 0; y < FOOT_DRAGON_H; y++) for (let x = 0; x < LONG; x++) o[y * LONG + x] = p[y * LONG + (LONG - 1 - x)];
    return o;
  };
  const lit = light(mir(d.H), LONG, FOOT_DRAGON_H, { alpha: mir(d.alpha), seed: 23 });
  for (const [k, w] of [['s', 480], ['m', 1440], ['l', 2600]])
    await save(`foot-dragon-${k}`, lit, LONG, FOOT_DRAGON_H, 4, { left: LONG - w * S, top: 0, width: w * S, height: FOOT_DRAGON_H });

  const W = TILE;
  const Hh = FOOT_FIELD_H;
  const H = new Float32Array(W * Hh);
  ground(H, W, Hh, 0, Hh, 1.5, 8);
  await clouds(H, W, Hh, { band: [16, Hh - 30], size: [14, 24], spacing: 150, seed: 13, base: 1.5, amp: 1.1 });
  await clouds(H, W, Hh, { band: [90, Hh - 20], size: [12, 20], spacing: 260, seed: 17, base: 1.5, amp: 1.0 });
  await save('foot-field', light(H, W, Hh, { wrapX: true, seed: 19 }), W, Hh, 3);
}

/* ------------------------------------------------------------------ carved labels */
if (want('labels')) {
  const i18n = {
    en: JSON.parse(await readFile(new URL('src/i18n/en.json', root), 'utf8')),
    zh: JSON.parse(await readFile(new URL('src/i18n/zh.json', root), 'utf8')),
  };
  const texts = new Set(['EN', '中文']);
  for (const t of Object.values(i18n)) for (const k of ['home', 'masters', 'dailyLife', 'programs', 'contact']) texts.add(t.nav[k]);
  for (const t of Object.values(i18n)) texts.add(t.footer.legal);
  const manifest = {};
  let n = 0;
  for (const text of texts) {
    const l = await label(text);
    const file = `label-${++n}`;
    await save(file, l.buf, l.w, l.h, 4, null, { avif: 60, webp: 82 });
    manifest[text] = { file, w: l.w / LABEL_SCALE, h: l.h / 2 / LABEL_SCALE };
  }
  await writeFile(new URL('src/data/carved.json', root), JSON.stringify(manifest, null, 2) + '\n');
  console.log(`✓ src/data/carved.json (${n} labels)`);
}
