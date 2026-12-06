// The logo, the favicons, touch / manifest icons and the social preview image.
//
// The logo is the school's emblem – the monk before the taiji in a gold ring – cut out of the school's own
// artwork (src/assets/brand/source/monk-logo-original_AI-WATERMARK.jpg): only the emblem, without the lettering
// below it (坤武功夫, the domain, the generator's mark), its white surround made transparent
// → src/assets/brand/kunwu-logo.png (used by the header) and the icons.
// The social preview: the home page's photograph and the school's name.
// Run: npm run icons   (outputs are committed; re-run when the artwork, the name or the photograph changes)
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import opentype from 'opentype.js';
import sharp from 'sharp';
import subsetFont from 'subset-font';

const root = new URL('../', import.meta.url);
const pub = new URL('public/', root);
const path = (p) => fileURLToPath(new URL(p, root));
const PAPER = '#f7f5f0';
const INK = '#1c1b19';
const SOFT = '#66615a';

// ---- the logo -------------------------------------------------------------------------------------------------
const SOURCE = path('src/assets/brand/source/monk-logo-original_AI-WATERMARK.jpg');
const LETTERING = 1395; // the emblem ends above this row (px in the source), the lettering starts below it

/** The emblem cut out: bounding box of everything above the lettering, the white around it made transparent */
async function cutLogo() {
  const { data, info } = await sharp(SOURCE).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: W } = info;
  const at = (x, y) => (y * W + x) * 3;
  const inked = (x, y) => {
    const i = at(x, y);
    return Math.min(data[i], data[i + 1], data[i + 2]) < 225;
  };
  let x0 = W, x1 = 0, y0 = LETTERING, y1 = 0;
  for (let y = 0; y < LETTERING; y++)
    for (let x = 0; x < W; x++)
      if (inked(x, y)) {
        x0 = Math.min(x0, x); x1 = Math.max(x1, x);
        y0 = Math.min(y0, y); y1 = Math.max(y1, y);
      }
  const pad = 6;
  const left = Math.max(0, x0 - pad), top = Math.max(0, y0 - pad);
  const w = Math.min(W, x1 + pad + 1) - left, h = Math.min(LETTERING, y1 + pad + 1) - top;

  // the background: near-white pixels connected to the crop's edge (flood fill); the white half of the taiji,
  // inside the ring, is not connected and stays
  const white = (x, y) => {
    const i = at(left + x, top + y);
    const lo = Math.min(data[i], data[i + 1], data[i + 2]);
    const hi = Math.max(data[i], data[i + 1], data[i + 2]);
    return lo > 232 && hi - lo < 18;
  };
  const bg = new Uint8Array(w * h);
  const stack = [];
  const push = (x, y) => {
    if (x < 0 || y < 0 || x >= w || y >= h || bg[y * w + x] || !white(x, y)) return;
    bg[y * w + x] = 1;
    stack.push(x, y);
  };
  for (let x = 0; x < w; x++) (push(x, 0), push(x, h - 1));
  for (let y = 0; y < h; y++) (push(0, y), push(w - 1, y));
  while (stack.length) {
    const y = stack.pop(), x = stack.pop();
    push(x + 1, y); push(x - 1, y); push(x, y + 1); push(x, y - 1);
  }

  // RGBA; along the edge the anti-aliased pixels are un-mixed from the white they were drawn on
  const out = Buffer.alloc(w * h * 4);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = at(left + x, top + y), o = (y * w + x) * 4;
      let a = 1;
      if (bg[y * w + x]) a = 0;
      else {
        let edge = false;
        for (let dy = -2; dy <= 2 && !edge; dy++)
          for (let dx = -2; dx <= 2; dx++) {
            const xx = x + dx, yy = y + dy;
            if (xx >= 0 && yy >= 0 && xx < w && yy < h && bg[yy * w + xx]) { edge = true; break; }
          }
        if (edge) a = Math.min(1, Math.max(0, (255 - Math.min(data[i], data[i + 1], data[i + 2])) / 90));
      }
      for (let c = 0; c < 3; c++) out[o + c] = a > 0 ? Math.round(Math.min(255, Math.max(0, (data[i + c] - 255 * (1 - a)) / a))) : 255;
      out[o + 3] = Math.round(a * 255);
    }
  return sharp(out, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer();
}

const logo = await cutLogo();
// square, 1024 px, the emblem centred
const LOGO = 1024;
const logoSquare = await sharp(logo)
  .resize(LOGO, LOGO, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png({ compressionLevel: 9 })
  .toBuffer();
await writeFile(path('src/assets/brand/kunwu-logo.png'), logoSquare);

/** the logo on the paper, `scale` = its size as a share of the square */
const onPaper = async (size, scale) => {
  const inner = await sharp(logoSquare).resize(Math.round(size * scale)).png().toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background: PAPER } })
    .composite([{ input: inner, gravity: 'centre' }])
    .png()
    .toBuffer();
};
/** the logo alone, transparent around it */
const bare = (size) => sharp(logoSquare).resize(size).png().toBuffer();

/** Minimal ICO writer: PNG-compressed entries (supported by all current browsers). */
function ico(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  const entries = [];
  let offset = 6 + 16 * images.length;
  for (const { size, data } of images) {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0);
    e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(data.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += data.length;
    entries.push(e);
  }
  return Buffer.concat([header, ...entries, ...images.map((i) => i.data)]);
}

await writeFile(new URL('favicon.ico', pub), ico(await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await bare(size) })))));
await writeFile(new URL('favicon.png', pub), await bare(96));
await writeFile(new URL('apple-touch-icon.png', pub), await onPaper(180, 0.84));
await writeFile(new URL('icon-192.png', pub), await onPaper(192, 0.9));
await writeFile(new URL('icon-512.png', pub), await onPaper(512, 0.9));
await writeFile(new URL('icon-maskable-512.png', pub), await onPaper(512, 0.7));

// ---- social preview -------------------------------------------------------------------------------------------
const W = 1200;
const H = 630;

const loadFont = async (file, text) => {
  const sfnt = await subsetFont(await readFile(path(file)), text, { targetFormat: 'sfnt' });
  return opentype.parse(sfnt.buffer.slice(sfnt.byteOffset, sfnt.byteOffset + sfnt.length));
};

/** SVG path data of an opentype.js path (its own toPathData writes NaN for some coordinates) */
const pathData = (p) =>
  p.commands
    .map((c) => {
      const n = (v) => v.toFixed(2);
      if (c.type === 'M' || c.type === 'L') return `${c.type}${n(c.x)} ${n(c.y)}`;
      if (c.type === 'Q') return `Q${n(c.x1)} ${n(c.y1)} ${n(c.x)} ${n(c.y)}`;
      if (c.type === 'C') return `C${n(c.x1)} ${n(c.y1)} ${n(c.x2)} ${n(c.y2)} ${n(c.x)} ${n(c.y)}`;
      return 'Z';
    })
    .join('');

/** `text` as an SVG path, glyph by glyph (with kerning), `tracking` in em */
const line = (font, text, x, y, size, tracking = 0) => {
  let d = '';
  const glyphs = font.stringToGlyphs(text);
  glyphs.forEach((g, i) => {
    d += pathData(g.getPath(x, y, size));
    const kern = glyphs[i + 1] ? font.getKerningValue(g, glyphs[i + 1]) : 0;
    x += ((g.advanceWidth + kern) / font.unitsPerEm) * size + tracking * size;
  });
  return d;
};

const han = '坤武功夫';
const latin = ['Kunwu International', 'Shaolin Kung Fu Training Center', 'Heze, Shandong, China'];
const hanFont = await loadFont('node_modules/@fontsource/noto-serif-sc/files/noto-serif-sc-chinese-simplified-400-normal.woff2', han);
const latinFont = await loadFont('node_modules/@fontsource/source-serif-4/files/source-serif-4-latin-400-normal.woff2', latin.join(''));

const PHOTO_W = 504; // 4 : 5
const X = PHOTO_W + 84;
const text = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <path fill="${INK}" d="${line(hanFont, han, X, 268, 80, 0.3)}"/>
  <path fill="${INK}" d="${line(latinFont, latin[0], X, 352, 34)}"/>
  <path fill="${INK}" d="${line(latinFont, latin[1], X, 398, 34)}"/>
  <path fill="${SOFT}" d="${line(latinFont, latin[2], X, 462, 24)}"/>
</svg>`;

// the home photograph: everyone on the temple steps, cut around the monk in the middle
const photo = await sharp(path('src/assets/photos/gallery/others/Weixin Image_20261206004646_2362_4.jpg'))
  .resize(PHOTO_W, H, { fit: 'cover', position: 'centre' })
  .toBuffer();

await sharp({ create: { width: W, height: H, channels: 3, background: PAPER } })
  .composite([
    { input: photo, left: 0, top: 0 },
    { input: Buffer.from(text), left: 0, top: 0 },
  ])
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile(path('public/og-image.jpg'));

console.log('✓ icons: src/assets/brand/kunwu-logo.png, favicon.ico/.png, apple-touch-icon.png, icon-192/512, icon-maskable-512, og-image.jpg');
