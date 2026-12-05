// After the build: cuts Noto Serif SC down to exactly the Chinese characters each language's pages show, so a
// page loads only the hanzi it needs (English pages a few dozen, Chinese pages all of theirs).
//
// Run by `npm run build` after `astro build`. For every page in dist/ it reads which font it asks for
// (fonts/han-en.woff2 or fonts/han-zh.woff2, see Base.astro), collects the characters in the page's text and
// in the attributes the browser shows (placeholder, value, alt, title, aria-label, data-*), and writes:
//   dist/fonts/han-<lang>.woff2         from the "chinese-simplified" cut of @fontsource/noto-serif-sc
//   dist/fonts/han-<lang>-extra.woff2   characters that cut lacks (e.g. 黐), from the font's numbered chunks
// Then it adds a content hash to every reference (…woff2?v=…), and drops the @font-face of an extra file
// that was not needed.
import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import subsetFont from 'subset-font';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = join(root, 'dist');
const files = join(root, 'node_modules', '@fontsource', 'noto-serif-sc', 'files');
const HAN = /[·—‘’“”…⺀-⿟　-〿㐀-䶿一-鿿豈-﫿︰-﹏＀-￯]/u;

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else if (entry.name.endsWith('.html')) yield path;
  }
}

const decode = (s) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&(amp|lt|gt|quot|apos|nbsp);/g, (_, n) => ({ amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' })[n]);

/** The text a page shows: its text nodes and the attributes that are rendered as text */
const visibleText = (html) => {
  const body = html.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ' ');
  const attrs = [...body.matchAll(/\s(?:placeholder|value|alt|title|aria-label|data-[\w-]+)="([^"]*)"/gi)].map((m) => m[1]);
  return decode(body.replace(/<[^>]*>/g, ' ') + ' ' + attrs.join(' '));
};

// ---- collect ---------------------------------------------------------------------------------------------------
const chars = { en: new Set(), zh: new Set() };
const pages = [];
for await (const file of walk(dist)) {
  const html = await readFile(file, 'utf8');
  const lang = html.match(/fonts\/han-(en|zh)\.woff2/)?.[1];
  if (!lang) continue;
  pages.push({ file, html });
  for (const c of visibleText(html)) if (HAN.test(c)) chars[lang].add(c);
}

// ---- the numbered chunks of the font, to find rare characters -------------------------------------------------
const css = await readFile(join(root, 'node_modules', '@fontsource', 'noto-serif-sc', '400.css'), 'utf8');
const chunks = [...css.matchAll(/url\(\.\/files\/(noto-serif-sc-\d+-400-normal\.woff2)\)[^}]*?unicode-range:\s*([^;]+);/g)].map((m) => ({
  file: m[1],
  ranges: m[2].split(',').map((r) => {
    const [a, b] = r.trim().replace(/^U\+/i, '').split('-');
    return [parseInt(a, 16), parseInt(b ?? a, 16)];
  }),
}));
const chunkOf = (c) => {
  const cp = c.codePointAt(0);
  return chunks.find((ch) => ch.ranges.some(([a, b]) => cp >= a && cp <= b))?.file;
};

/** Characters of `text` that `font` has no glyph for (subset-font drops them silently) */
const covered = async (font, text) => {
  const { default: opentype } = await import('opentype.js');
  const sfnt = await subsetFont(font, text, { targetFormat: 'sfnt' });
  const parsed = opentype.parse(sfnt.buffer.slice(sfnt.byteOffset, sfnt.byteOffset + sfnt.length));
  return new Set([...text].filter((c) => parsed.charToGlyph(c).index !== 0));
};

// ---- write -----------------------------------------------------------------------------------------------------
await mkdir(join(dist, 'fonts'), { recursive: true });
const main = await readFile(join(files, 'noto-serif-sc-chinese-simplified-400-normal.woff2'));
const hashes = {};
const written = new Set();
let missingAnywhere = [];

for (const lang of ['en', 'zh']) {
  const text = [...chars[lang]].sort().join('');
  if (!text) continue;
  const have = await covered(main, text);
  const woff2 = await subsetFont(main, text, { targetFormat: 'woff2' });
  const name = `han-${lang}.woff2`;
  await writeFile(join(dist, 'fonts', name), woff2);
  hashes[name] = createHash('sha256').update(woff2).digest('hex').slice(0, 10);
  written.add(name);
  let report = `${name}: ${chars[lang].size} characters, ${(woff2.length / 1024).toFixed(1)} KB`;

  // rare characters, from the chunk that has them (one extra file; characters from other chunks are reported)
  const rare = [...text].filter((c) => !have.has(c) && c.trim());
  if (rare.length) {
    const byChunk = Map.groupBy(rare, (c) => chunkOf(c) ?? '');
    const [file, list] = [...byChunk].filter(([f]) => f).sort((a, b) => b[1].length - a[1].length)[0] ?? [];
    if (file) {
      const extra = await subsetFont(await readFile(join(files, file)), list.join(''), { targetFormat: 'woff2' });
      const extraName = `han-${lang}-extra.woff2`;
      await writeFile(join(dist, 'fonts', extraName), extra);
      hashes[extraName] = createHash('sha256').update(extra).digest('hex').slice(0, 10);
      written.add(extraName);
      report += `; ${extraName}: ${list.join('')} (${(extra.length / 1024).toFixed(1)} KB)`;
    }
    missingAnywhere.push(...rare.filter((c) => !(file && byChunk.get(file)?.includes(c))));
  }
  console.log(`✓ fonts: ${report}`);
}

// ---- point the pages at the files ------------------------------------------------------------------------------
for (const { file, html } of pages) {
  let out = html;
  // an extra file that was not needed: drop its @font-face
  out = out.replace(/@font-face\{[^}]*fonts\/(han-(?:en|zh)-extra\.woff2)[^}]*\}/g, (rule, name) => (written.has(name) ? rule : ''));
  out = out.replace(/fonts\/(han-(?:en|zh)(?:-extra)?\.woff2)/g, (m, name) => (hashes[name] ? `${m}?v=${hashes[name]}` : m));
  if (out !== html) await writeFile(file, out);
}

if (missingAnywhere.length) console.warn(`! fonts: no glyph anywhere in Noto Serif SC for: ${[...new Set(missingAnywhere)].join('')}`);
console.log(`✓ fonts: ${pages.length} pages point at their subset (${relative(root, join(dist, 'fonts'))}/)`);
