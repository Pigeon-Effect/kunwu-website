// A small relief toolkit for the carved lacquer: shapes (SVG) → masks → rounded carving heights (distance
// transform) → lit cinnabar lacquer, the way light falls on a carved object. Pure JS on top of sharp.
//
// Heights are in "carving units" (about a pixel of depth at 2×): the ground of a field lies near 1, raised
// motifs reach 2–4. Light falls from the upper left.
import sharp from 'sharp';
import { clamp01, rng, smoothstep } from '../ink/lib.mjs';

export { clamp01, rng, smoothstep };

/** Rasterise an SVG fragment (drawn in white) at w × h px → coverage plane 0..1. */
export async function mask(w, h, body) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`;
  const buf = await sharp(Buffer.from(svg)).ensureAlpha().extractChannel(3).raw().toBuffer();
  return Float32Array.from(buf, (v) => v / 255);
}

/** Exact Euclidean distance transform (Felzenszwalb & Huttenlocher): distance of every inside pixel
 *  (plane > 0.5) to the nearest outside pixel; 0 outside. */
export function edt(plane, w, h) {
  const INF = 1e20;
  const f = new Float64Array(Math.max(w, h));
  const d = new Float64Array(Math.max(w, h));
  const v = new Int32Array(Math.max(w, h));
  const z = new Float64Array(Math.max(w, h) + 1);
  const pass = (n) => {
    let k = 0;
    v[0] = 0;
    z[0] = -INF;
    z[1] = INF;
    for (let q = 1; q < n; q++) {
      let s = (f[q] + q * q - (f[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]);
      while (s <= z[k]) {
        k--;
        s = (f[q] + q * q - (f[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]);
      }
      k++;
      v[k] = q;
      z[k] = s;
      z[k + 1] = INF;
    }
    k = 0;
    for (let q = 0; q < n; q++) {
      while (z[k + 1] < q) k++;
      d[q] = (q - v[k]) ** 2 + f[v[k]];
    }
  };
  const g = new Float64Array(w * h);
  for (let x = 0; x < w; x++) {
    for (let y = 0; y < h; y++) f[y] = plane[y * w + x] > 0.5 ? INF : 0;
    pass(h);
    for (let y = 0; y < h; y++) g[y * w + x] = d[y];
  }
  const out = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) f[x] = g[y * w + x];
    pass(w);
    for (let x = 0; x < w; x++) out[y * w + x] = Math.sqrt(d[x]);
  }
  return out;
}

/** A carved form from a coverage plane: rounded like a cushion over `radius` px from its edge
 *  (a quarter circle), 0..1, with anti-aliased edges. */
export function pillow(plane, w, h, radius, profile = 'round') {
  const d = edt(plane, w, h);
  const out = new Float32Array(w * h);
  for (let i = 0; i < out.length; i++) {
    if (plane[i] <= 0) continue;
    // sub-pixel edge: inside pixels get their distance, edge pixels their coverage
    const t = Math.min(1, (d[i] + plane[i] - 0.5) / radius);
    const v = t <= 0 ? 0 : profile === 'round' ? Math.sqrt(1 - (1 - t) ** 2) : profile === 'flat' ? smoothstep(0, 1, t) : t;
    out[i] = Math.max(0, v) * Math.min(1, plane[i] * 2);
  }
  return out;
}

/** separable gaussian blur, optionally wrapping in x */
export function blur(p, w, h, sigma, wrapX = false) {
  if (sigma < 0.3) return p.slice();
  const r = Math.ceil(sigma * 3);
  const k = Array.from({ length: 2 * r + 1 }, (_, i) => Math.exp(-((i - r) ** 2) / (2 * sigma * sigma)));
  const ks = k.reduce((a, b) => a + b, 0);
  const tmp = new Float32Array(w * h);
  const out = new Float32Array(w * h);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      let s = 0;
      for (let i = -r; i <= r; i++) {
        const xx = wrapX ? (x + i + w) % w : Math.min(w - 1, Math.max(0, x + i));
        s += p[y * w + xx] * k[i + r];
      }
      tmp[y * w + x] = s / ks;
    }
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      let s = 0;
      for (let i = -r; i <= r; i++) s += tmp[Math.min(h - 1, Math.max(0, y + i)) * w + x] * k[i + r];
      out[y * w + x] = s / ks;
    }
  return out;
}

/** value noise that can repeat every `cells` cells across x */
export function pnoise(seed, cells = 256) {
  const r = rng(seed);
  const rows = 64;
  const t = new Float32Array(cells * rows).map(() => r());
  const at = (x, y) => t[(((y % rows) + rows) % rows) * cells + (((x % cells) + cells) % cells)];
  const f = (v) => v * v * (3 - 2 * v);
  return (x, y) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const xf = f(x - xi);
    const yf = f(y - yi);
    const a = at(xi, yi);
    const b = at(xi + 1, yi);
    const c = at(xi, yi + 1);
    const d = at(xi + 1, yi + 1);
    return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf;
  };
}

/** Lay a carved form onto the height field: where it covers, it replaces what lies below (it stands in
 *  front of it), its surface at base + amp × cushion. */
export function lay(H, form, cover, base, amp) {
  for (let i = 0; i < H.length; i++) {
    const c = cover[i];
    if (c <= 0) continue;
    H[i] = H[i] * (1 - c) + (base + amp * form[i]) * c;
  }
}
/** Cut into the height field (an incised line or a hollow), `depth` at full coverage. */
export function cut(H, plane, depth) {
  for (let i = 0; i < H.length; i++) if (plane[i] > 0) H[i] -= depth * plane[i];
}

/** cinnabar lacquer */
export const LACQUER = { surface: [0.56, 0.135, 0.09], recess: [0.2, 0.035, 0.025], sheen: [1, 0.84, 0.72] };
const GOLD = { base: [0.86, 0.66, 0.32], deep: [0.42, 0.27, 0.1], sheen: [1, 0.93, 0.72] };

/**
 * Light a carved height field.
 *   H      heights (w × h)
 *   alpha  optional coverage (silhouettes against the page); default opaque
 *   gold   optional 0..1 plane: gilded surfaces (戗金 / 描金)
 *   wrapX  the field repeats sideways (normals and cavities wrap)
 *   seed   lacquer mottling
 * Returns an RGBA (or RGB) Buffer.
 */
export function light(H, w, h, { alpha = null, gold = null, wrapX = false, seed = 11, k = 1.25, mottleCells = 12, rgba = !!alpha } = {}) {
  const cav = blur(H, w, h, 3, wrapX);
  const mottle = pnoise(seed, mottleCells);
  const fine = pnoise(seed + 1, Math.max(8, Math.round(w / 4)));
  const L = [-0.42, -0.72, 0.56];
  const ll = Math.hypot(...L);
  const Lx = L[0] / ll;
  const Ly = L[1] / ll;
  const Lz = L[2] / ll;
  const hl = Math.hypot(Lx, Ly, Lz + 1);
  const ch = rgba ? 4 : 3;
  const out = Buffer.alloc(w * h * ch);
  const at = (x, y) => H[Math.min(h - 1, Math.max(0, y)) * w + (wrapX ? (x + w) % w : Math.min(w - 1, Math.max(0, x)))];
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      const dx = (at(x + 1, y) - at(x - 1, y)) / 2;
      const dy = (at(x, y + 1) - at(x, y - 1)) / 2;
      let nx = -dx * k;
      let ny = -dy * k;
      let nz = 1;
      const nl = Math.hypot(nx, ny, nz);
      nx /= nl;
      ny /= nl;
      nz /= nl;
      const ndl = nx * Lx + ny * Ly + nz * Lz;
      const shade = 0.42 + (0.58 * Math.max(0, ndl)) / Lz;
      const ndh = (nx * Lx + ny * Ly + nz * (Lz + 1)) / hl;
      const high = smoothstep(1.7, 3.0, H[i]);
      const g = gold ? gold[i] : 0;
      const spec =
        Math.pow(Math.max(0, ndh), 38) * (0.3 + 0.35 * g) * (0.35 + 0.65 * Math.max(high, g)) + Math.pow(Math.max(0, ndh), 5) * (0.05 + 0.1 * g);
      const ao = 1 - clamp01((cav[i] - H[i]) * 0.38);
      const depth = smoothstep(0.4, 2.2, H[i]);
      const m = 1 + 0.07 * (mottle((x / w) * mottleCells, y / 40) - 0.5) + 0.035 * (fine((x / w) * Math.max(8, Math.round(w / 4)), y / 3.2) - 0.5);
      for (let c = 0; c < 3; c++) {
        let alb = LACQUER.recess[c] + (LACQUER.surface[c] - LACQUER.recess[c]) * depth;
        alb *= 1 + 0.08 * high * (c === 0 ? 1 : 0.6);
        if (g > 0) alb = alb * (1 - g) + (GOLD.deep[c] + (GOLD.base[c] - GOLD.deep[c]) * depth) * g;
        const sheen = LACQUER.sheen[c] * (1 - g) + GOLD.sheen[c] * g;
        const v = alb * shade * ao * m + sheen * spec;
        out[i * ch + c] = Math.round(clamp01(v) * 255);
      }
      if (rgba) out[i * ch + 3] = Math.round(clamp01(alpha ? alpha[i] : 1) * 255);
    }
  return out;
}

/** Downsample an RGBA/RGB buffer by an integer factor (box filter, alpha-weighted colour). */
export function downsample(buf, w, h, ch, f) {
  const W = Math.floor(w / f);
  const Hh = Math.floor(h / f);
  const out = Buffer.alloc(W * Hh * ch);
  for (let y = 0; y < Hh; y++)
    for (let x = 0; x < W; x++) {
      const acc = [0, 0, 0, 0];
      let wa = 0;
      for (let j = 0; j < f; j++)
        for (let i = 0; i < f; i++) {
          const s = ((y * f + j) * w + (x * f + i)) * ch;
          const a = ch === 4 ? buf[s + 3] / 255 : 1;
          for (let c = 0; c < 3; c++) acc[c] += buf[s + c] * a;
          acc[3] += a;
          wa += a;
        }
      const o = (y * W + x) * ch;
      for (let c = 0; c < 3; c++) out[o + c] = wa > 0 ? Math.round(acc[c] / wa) : 0;
      if (ch === 4) out[o + 3] = Math.round((acc[3] / (f * f)) * 255);
    }
  return { buf: out, w: W, h: Hh };
}
