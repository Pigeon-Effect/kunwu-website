// 刻字 – the navigation's words, carved: letters standing in relief on the smooth, sunken ground of a small
// panel (开光) inside a raised rim, cut from the same cinnabar lacquer as the bar. A second, gilded state
// (描金, gold laid on the raised letters) marks the current page and hover.
// English: the outlines of Cormorant Garamond Bold. Chinese: the Kaiti stroke outlines of Make Me a Hanzi
// (hanzi-writer-data), the same hand as the site's calligraphy.
import { readFile } from 'node:fs/promises';
import opentype from 'opentype.js';
import { lay, light, mask, pillow } from './relief.mjs';

const root = new URL('../../', import.meta.url);
const S = 2; // px per CSS px
const H = 30 * S; // a label's height

let latin;
async function latinFont() {
  if (!latin) {
    const b = await readFile(new URL('node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-700-normal.woff', root));
    latin = opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
  }
  return latin;
}
const isHan = (ch) => /[㐀-鿿]/u.test(ch);

/** the words as SVG path data, laid out from x = 0 on a baseline; returns { d, width } in px */
async function words(text) {
  if ([...text].some(isHan)) {
    // Chinese: one em of 26 px per character, a quarter em apart
    const em = 15 * S;
    const gap = em * 0.32;
    let x = 0;
    const parts = [];
    for (const ch of text) {
      const data = JSON.parse(await readFile(new URL(`node_modules/hanzi-writer-data/${ch}.json`, root), 'utf8'));
      const s = em / 1024;
      // Make Me a Hanzi: 1024 units, y up, baseline at 900 → screen: top of the em at y = 0
      parts.push(`<g transform="translate(${x.toFixed(2)} 0) scale(${s} ${-s}) translate(0 -900)"><path d="${data.strokes.join(' ')}" stroke="#fff" stroke-width="22" stroke-linejoin="round"/></g>`);
      x += em + gap;
    }
    return { svg: parts.join(''), width: x - gap, top: 0, height: em };
  }
  // English: small capitals, wide spaced, as cut letters are
  const font = await latinFont();
  const size = 16 * S;
  const track = size * 0.19;
  const up = text.toUpperCase();
  let x = 0;
  const parts = [];
  for (const ch of up) {
    if (ch === ' ') {
      x += size * 0.32 + track;
      continue;
    }
    const g = font.charToGlyph(ch);
    // the glyph's own outline, scaled by hand (opentype.js's getPath() yields NaN for some of these glyphs)
    const k = size / font.unitsPerEm;
    const X = (v) => (x + v * k).toFixed(2);
    const Y = (v) => (-v * k).toFixed(2);
    parts.push(
      g.path.commands
        .map((c) =>
          c.type === 'M' || c.type === 'L'
            ? `${c.type}${X(c.x)} ${Y(c.y)}`
            : c.type === 'Q'
              ? `Q${X(c.x1)} ${Y(c.y1)} ${X(c.x)} ${Y(c.y)}`
              : c.type === 'C'
                ? `C${X(c.x1)} ${Y(c.y1)} ${X(c.x2)} ${Y(c.y2)} ${X(c.x)} ${Y(c.y)}`
                : 'Z',
        )
        .join(''),
    );
    x += (g.advanceWidth / font.unitsPerEm) * size + track;
  }
  const cap = 0.63 * size; // Cormorant's cap height
  return { svg: `<path d="${parts.join('')}"/>`, width: x - track, top: -cap, height: cap };
}

/** a rounded panel with small cut corners (委角) */
const panel = (x, y, w, h, c) => `<path d="M${x + c} ${y}H${x + w - c}L${x + w} ${y + c}V${y + h - c}L${x + w - c} ${y + h}H${x + c}L${x} ${y + h - c}V${y + c}Z"/>`;

/** One label → { buf (RGBA, two rows: plain, gilded), w, h } at 2× */
export async function label(text) {
  const t = await words(text);
  const padX = 11 * S;
  const W = Math.ceil(t.width + 2 * padX);
  // centre the words: Latin on its cap height, Chinese on its em
  const ox = padX;
  const oy = (H - t.height) / 2 - t.top;
  const g = `<g fill="#fff" transform="translate(${ox.toFixed(2)} ${oy.toFixed(2)})">${t.svg}</g>`;
  const outer = await mask(W, H, `<g fill="#fff">${panel(0.5, 0.5, W - 1, H - 1, 7)}</g>`);
  const inner = await mask(W, H, `<g fill="#fff">${panel(4.5, 4.5, W - 9, H - 9, 5)}</g>`);
  const letters = await mask(W, H, g);

  const Hh = new Float32Array(W * H);
  // the rim: a rounded bead round the panel
  const rimForm = pillow(outer, W, H, 4);
  lay(Hh, rimForm, outer, 0.4, 1.5);
  // the sunken ground inside, quiet and smooth, a little hollowed towards the middle
  const ground = pillow(inner, W, H, 10, 'flat');
  lay(Hh, ground.map((v) => 1 - v * 0.3), inner, 0.05, 0.3);
  // the letters, standing up from the ground with rounded shoulders, their tops polished
  const form = pillow(letters, W, H, 2.2);
  lay(Hh, form, letters, 0.4, 2.9);

  // worn gilding: the gold rubbed thin, the red showing through – the gilded state is the gold fresh
  const plain = light(Hh, W, H, { alpha: outer, seed: 31, mottleCells: 3, k: 1.8, gold: form.map((v) => Math.min(1, v * 3) * 0.5) });
  const gilded = light(Hh, W, H, { alpha: outer, seed: 31, mottleCells: 3, k: 1.6, gold: form.map((v) => Math.min(1, v * 3)) });
  const buf = Buffer.concat([plain, gilded]);
  return { buf, w: W, h: H * 2 };
}

export const LABEL_SCALE = S;
export const LABEL_HEIGHT = H / S;
