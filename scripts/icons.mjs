// Favicons, touch / manifest icons and the social preview image.
// The icon is ☷, the trigram kun (坤) – the school's first character: three broken lines in ink on the paper.
// The social preview: the home page's photograph and the school's name.
// Run: npm run icons   (outputs are committed; re-run when the name or the photograph changes)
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

// ---- the trigram ----------------------------------------------------------------------------------------------
/** ☷ in a square of side `size`; `scale` = the trigram's width as a share of the square */
const trigram = (size, scale, background = true) => {
  const w = size * scale;
  const bar = w * 0.15; // thickness
  const step = w * 0.32; // from one line to the next
  const gap = w * 0.16; // the break in each line
  const x0 = (size - w) / 2;
  const y0 = (size - (2 * step + bar)) / 2;
  const half = (w - gap) / 2;
  const bars = [0, 1, 2]
    .flatMap((i) => [
      `<rect x="${x0}" y="${y0 + i * step}" width="${half}" height="${bar}"/>`,
      `<rect x="${x0 + half + gap}" y="${y0 + i * step}" width="${half}" height="${bar}"/>`,
    ])
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">${
    background ? `<rect width="${size}" height="${size}" fill="${PAPER}"/>` : ''
  }<g fill="${INK}">${bars}</g></svg>`;
};

const png = (svg) => sharp(Buffer.from(svg)).png().toBuffer();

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

await writeFile(new URL('favicon.svg', pub), trigram(32, 0.72));
await writeFile(
  new URL('favicon.ico', pub),
  ico(await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await png(trigram(size, size === 16 ? 0.82 : 0.72)) })))),
);
await writeFile(new URL('apple-touch-icon.png', pub), await png(trigram(180, 0.56)));
await writeFile(new URL('icon-192.png', pub), await png(trigram(192, 0.6)));
await writeFile(new URL('icon-512.png', pub), await png(trigram(512, 0.6)));
await writeFile(new URL('icon-maskable-512.png', pub), await png(trigram(512, 0.46)));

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
const latin = ['Kunwu International', 'Kung Fu Training Center', 'Heze, Shandong, China'];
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

const photo = await sharp(path('src/assets/photos/gallery/shi_yanpeng/meditation_hd.jpg'))
  .resize(PHOTO_W, H, { fit: 'cover', position: 'centre' })
  .toBuffer();

await sharp({ create: { width: W, height: H, channels: 3, background: PAPER } })
  .composite([
    { input: photo, left: 0, top: 0 },
    { input: Buffer.from(text), left: 0, top: 0 },
  ])
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile(path('public/og-image.jpg'));

console.log('✓ icons: favicon.svg, favicon.ico, apple-touch-icon.png, icon-192/512, icon-maskable-512, og-image.jpg');
