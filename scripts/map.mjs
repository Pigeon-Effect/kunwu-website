// The map on /contact, self-hosted: `npm run map`.
//
// Downloads OpenStreetMap tiles for a small area once – zoom 10–14 around Heze, and zoom 15–16 around the school
// as soon as its coordinates are set in src/config/site.ts (`coordinates: [lat, lon]`) – tones them to the site's
// paper and ink, and writes
//   public/map/{z}/{x}/{y}.webp   the tiles (shown by Leaflet, bundled with the site – nothing loads from elsewhere)
//   src/assets/map/overview.png   the opening view as one picture (shown without JavaScript, and until the map loads)
//   src/data/map.json             centre, pin, zoom levels and the tiles of each level
// Raw tiles are cached in node_modules/.cache/kunwu-map, so re-running only fetches what is new.
//
// Map data © OpenStreetMap contributors (ODbL) – credited under the map and on /legal. Fetched as the tile usage
// policy asks: one at a time, with a user agent, cached, nothing above zoom 16 – and never more than 250 tiles at
// zoom 13 or above (the policy's limit for keeping tiles; with a pin: 133). Re-run after changing the coordinates.
import { mkdir, readFile, writeFile, access, rm } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const cache = join(root, 'node_modules/.cache/kunwu-map');
const out = join(root, 'public/map');

// Heze (OpenStreetMap: 菏泽市), the centre while the school's own point is not known
const HEZE = [35.2477, 115.4465];

// the school's coordinates, if set: src/config/site.ts → contact.coordinates
const site = await readFile(join(root, 'src/config/site.ts'), 'utf8');
const m = site.match(/^\s*coordinates:\s*\[\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\]/m);
const pin = m ? [Number(m[1]), Number(m[2])] : null;
const focus = pin ?? HEZE;

// zoom → tiles across (square): the city around the focus, and – with a pin – the streets around the school
const plan = [
  [10, 3],
  [11, 3],
  [12, 4],
  [13, 5],
  [14, 6],
  ...(pin
    ? [
        [15, 6],
        [16, 6],
      ]
    : []),
];

const tileX = (lon, z) => ((lon + 180) / 360) * 2 ** z;
const tileY = (lat, z) => {
  const r = (lat * Math.PI) / 180;
  return ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * 2 ** z;
};
const lonOf = (x, z) => (x / 2 ** z) * 360 - 180;
const latOf = (y, z) => {
  const n = Math.PI - (2 * Math.PI * y) / 2 ** z;
  return (180 / Math.PI) * Math.atan(Math.sinh(n));
};

const levels = plan.map(([z, n]) => {
  const x0 = Math.floor(tileX(focus[1], z) - n / 2 + 0.5);
  const y0 = Math.floor(tileY(focus[0], z) - n / 2 + 0.5);
  return {
    z,
    x: [x0, x0 + n - 1],
    y: [y0, y0 + n - 1],
    // [[south, west], [north, east]] – what this level covers
    bounds: [
      [latOf(y0 + n, z), lonOf(x0, z)],
      [latOf(y0, z), lonOf(x0 + n, z)],
    ],
  };
});

// the tile usage policy: no more than 250 tiles at zoom 13 or above, kept for later use
const close = levels.filter((l) => l.z >= 13).reduce((sum, l) => sum + (l.x[1] - l.x[0] + 1) * (l.y[1] - l.y[0] + 1), 0);
if (close > 250) throw new Error(`map: ${close} tiles at zoom 13 or above – the OpenStreetMap tile policy allows 250`);

const exists = (p) => access(p).then(() => true, () => false);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function raw(z, x, y) {
  const file = join(cache, `${z}-${x}-${y}.png`);
  if (await exists(file)) return readFile(file);
  const res = await fetch(`https://tile.openstreetmap.org/${z}/${x}/${y}.png`, {
    headers: { 'User-Agent': 'kunwu-website-map/1.0 (static site, small self-hosted locator map)' },
  });
  if (!res.ok) throw new Error(`tile ${z}/${x}/${y}: HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await mkdir(cache, { recursive: true });
  await writeFile(file, buf);
  await sleep(250);
  return buf;
}

// paper and ink: colours kept, but quiet (a third of their saturation), white turned to the paper's tone
const PAPER = [247, 245, 240];
const tone = (img) =>
  img
    .removeAlpha()
    .modulate({ saturation: 0.35 })
    .linear(
      PAPER.map((c) => c / 255),
      [0, 0, 0],
    );

await rm(out, { recursive: true, force: true });
let count = 0;
let bytes = 0;
for (const { z, x, y } of levels) {
  for (let tx = x[0]; tx <= x[1]; tx++) {
    for (let ty = y[0]; ty <= y[1]; ty++) {
      const webp = await tone(sharp(await raw(z, tx, ty)))
        .webp({ quality: 78 })
        .toBuffer();
      await mkdir(join(out, String(z), String(tx)), { recursive: true });
      await writeFile(join(out, String(z), String(tx), `${ty}.webp`), webp);
      count++;
      bytes += webp.length;
    }
  }
}

// the opening view as one picture: 960 × 640 around the focus, at the opening zoom
const view = { zoom: pin ? 14 : 12, width: 960, height: 640 };
const lv = levels.find((l) => l.z === view.zoom);
const n = lv.x[1] - lv.x[0] + 1;
const tiles = [];
for (let tx = lv.x[0]; tx <= lv.x[1]; tx++)
  for (let ty = lv.y[0]; ty <= lv.y[1]; ty++)
    tiles.push({ input: await raw(view.zoom, tx, ty), left: (tx - lv.x[0]) * 256, top: (ty - lv.y[0]) * 256 });
const sheet = await sharp({ create: { width: n * 256, height: n * 256, channels: 3, background: '#fff' } })
  .composite(tiles)
  .png()
  .toBuffer();
const fx = Math.round((tileX(focus[1], view.zoom) - lv.x[0]) * 256);
const fy = Math.round((tileY(focus[0], view.zoom) - lv.y[0]) * 256);
const left = Math.max(0, Math.min(n * 256 - view.width, fx - view.width / 2));
const top = Math.max(0, Math.min(n * 256 - view.height, fy - view.height / 2));
let picture = tone(sharp(sheet).extract({ left, top, width: view.width, height: view.height }));
if (pin) {
  const px = fx - left;
  const py = fy - top;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${view.width}" height="${view.height}"><circle cx="${px}" cy="${py}" r="11" fill="#1c1b19" stroke="#f7f5f0" stroke-width="4"/></svg>`;
  picture = sharp(await picture.png().toBuffer()).composite([{ input: Buffer.from(svg) }]);
}
await mkdir(join(root, 'src/assets/map'), { recursive: true });
await writeFile(join(root, 'src/assets/map/overview.png'), await picture.png().toBuffer());

const config = {
  note: 'Written by scripts/map.mjs (npm run map) – do not edit by hand.',
  centre: focus,
  pin,
  zoom: view.zoom,
  minZoom: levels[0].z,
  // one step past the last level: its tiles, enlarged
  maxZoom: levels.at(-1).z + 1,
  levels,
};
await writeFile(join(root, 'src/data/map.json'), JSON.stringify(config, null, 2) + '\n');

console.log(
  `✓ map: ${count} tiles (${(bytes / 1024).toFixed(0)} KB), zoom ${config.minZoom}–${levels.at(-1).z}, ` +
    (pin ? `pin at ${pin.join(', ')}` : 'no pin yet (set contact.coordinates in src/config/site.ts and re-run)'),
);
