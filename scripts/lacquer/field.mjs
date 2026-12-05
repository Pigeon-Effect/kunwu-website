// 云纹 – the ground of the lacquer panels: ruyi clouds (如意云) carved in low relief, scattered by hand – each
// a different size, turned this way or that, a curl cut into every lobe and a tail streaming after it –
// on a polished ground. One long tile (1200 CSS px) that repeats sideways without a seam; no two clouds
// alike, so the eye finds no pattern.
import { blur, cut, lay, mask, pillow, pnoise, rng } from './relief.mjs';

/** SVG for one ruyi cloud at (cx, cy), head radius r, facing dir (1: tail to the right), tilt in radians */
function cloud(cx, cy, r, dir, tilt, rand) {
  const lobes = [
    [0, 0, r],
    [-1.02 * r, 0.28 * r, 0.64 * r],
    [0.98 * r, 0.32 * r, 0.6 * r],
  ];
  if (rand() < 0.5) lobes.push([-0.45 * r, -0.72 * r, 0.5 * r]);
  // the tail: from under the head, a tapering ribbon that swings and thins to a point
  const len = (3 + rand() * 2.2) * r;
  const sw = (0.5 + rand() * 0.6) * r;
  const tail = [];
  const N = 24;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const x = 0.6 * r + t * len;
    const y = 0.55 * r + Math.sin(t * Math.PI * 1.15) * sw * (1 - t * 0.3);
    const w = 0.55 * r * (1 - t) ** 1.2 + 0.4;
    tail.push([x, y, w]);
  }
  const up = tail.map(([x, y, w]) => `${x.toFixed(2)} ${(y - w).toFixed(2)}`);
  const down = tail.map(([x, y, w]) => `${x.toFixed(2)} ${(y + w).toFixed(2)}`).reverse();
  const tailPath = `M${up.join('L')}L${down.join('L')}Z`;
  const body = lobes.map(([x, y, rr]) => `<circle cx="${x}" cy="${y}" r="${rr}"/>`).join('') + `<path d="${tailPath}"/>`;
  // curls: a spiral cut into each lobe, turning towards the tail
  const spirals = lobes
    .map(([x, y, rr], i) => {
      const pts = [];
      const turns = i === 0 ? 1.45 : 1.15;
      for (let k = 0; k <= 40; k++) {
        const t = k / 40;
        const a = -Math.PI / 2 + t * turns * 2 * Math.PI * (i % 2 ? -1 : 1);
        const rad = rr * (0.12 + 0.62 * t);
        pts.push(`${(x + Math.cos(a) * rad).toFixed(2)} ${(y + Math.sin(a) * rad).toFixed(2)}`);
      }
      return `<path d="M${pts.join('L')}" fill="none" stroke="#fff" stroke-width="${(0.11 * rr).toFixed(2)}" stroke-linecap="round"/>`;
    })
    .join('');
  // the line along the tail
  const mid = tail.slice(2, -3).map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`);
  const vein = `<path d="M${mid.join('L')}" fill="none" stroke="#fff" stroke-width="${(0.08 * r).toFixed(2)}" stroke-linecap="round"/>`;
  const tf = `translate(${cx.toFixed(2)} ${cy.toFixed(2)}) rotate(${((tilt * 180) / Math.PI).toFixed(2)}) scale(${dir} 1)`;
  return { body: `<g transform="${tf}">${body}</g>`, lines: `<g transform="${tf}">${spirals}${vein}</g>` };
}

/**
 * Scatter clouds over a band of a height field.
 *   H        heights (W × Hh), modified in place
 *   band     [y0, y1] px where cloud heads may sit
 *   size     [rmin, rmax] head radius px
 *   spacing  mean distance between clouds (px)
 */
export async function clouds(H, W, Hh, { band, size, spacing, seed, base = 1, amp = 1.1, wrap = true }) {
  const rand = rng(seed);
  const bodies = [];
  const lines = [];
  let x = rand() * spacing;
  while (x < W) {
    const r = size[0] + rand() * (size[1] - size[0]);
    const y = band[0] + r + rand() * Math.max(0, band[1] - band[0] - 2 * r);
    const dir = rand() < 0.5 ? 1 : -1;
    const tilt = (rand() - 0.5) * 0.35;
    for (const dx of wrap ? [-W, 0, W] : [0]) {
      const c = cloud(x + dx, y, r, dir, tilt, rand);
      bodies.push(c.body);
      lines.push(c.lines);
    }
    x += spacing * (0.7 + rand() * 0.6);
  }
  const body = await mask(W, Hh, `<g fill="#fff">${bodies.join('')}</g>`);
  const curl = await mask(W, Hh, lines.join(''));
  lay(H, pillow(body, W, Hh, 5), body, base, amp);
  cut(H, blur(curl, W, Hh, 0.5), 0.75);
}

/** a polished ground with the faint unevenness of hand work */
export function ground(H, W, _Hh, y0, y1, level, seed) {
  const n = pnoise(seed, 20);
  for (let y = y0; y < y1; y++) for (let x = 0; x < W; x++) H[y * W + x] = level + 0.12 * (n((x / W) * 20, y / 30) - 0.5);
}

/** a rounded bead running along the panel between y0 and y1 */
export function bead(H, W, y0, y1, base, amp) {
  for (let y = y0; y < y1; y++) {
    const t = (y + 0.5 - (y0 + y1) / 2) / ((y1 - y0) / 2 + 0.4);
    const v = base + amp * Math.sqrt(Math.max(0, 1 - t * t));
    for (let x = 0; x < W; x++) H[y * W + x] = v;
  }
}
