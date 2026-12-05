// 龙 – a long dragon carved along the edge of a lacquer panel (the navigation bar's lower edge, the footer's
// upper edge), in the manner of Ming carved lacquer: a serpentine body clad in overlapping scales, a
// segmented belly, a flame-like crest along the spine, four legs with flames at the elbows and hooked claws,
// a mighty head (dragon-head.mjs) – chasing the flaming pearl (龙戏珠).
//
// Everything is a height field (relief.mjs), lit like the rest of the lacquer. Coordinates are px at 2×;
// the dragon faces left (the footer's is mirrored before it is lit, so its light still falls from the
// upper left).
import { blur, cut, lay, mask, pillow, pnoise, rng, smoothstep } from './relief.mjs';
import { claw, ellipse, f2, flame, ribbon, spiral, spline } from './shapes.mjs';
import { NAPE, head } from './dragon-head.mjs';

/**
 * Carve one dragon frieze into a W × Hc canvas.
 *   x0        where the neck leaves the head (the head lies to its left, the pearl before it)
 *   yc        the body's mean line
 *   length    from the nape to the tail's tip (px)
 *   amp       swing of the coils [at the neck, at the tail]
 *   wave      length of one coil [at the neck, at the tail]
 *   seed      varies the crest and the pearl's flames
 *   ground    the panel the dragon is carved from: { side: 'above', from } – the panel lies above the dragon
 *             (the navigation bar), from row `from` down to the dragon's spine; { side: 'below', to } – the
 *             panel lies below it (the footer), from the spine down to row `to`. Either way the panel's edge
 *             follows the dragon; past the tail it settles at `level`. `height`: the ground's surface (1.25).
 * Returns { H, alpha }.
 */
export async function carveDragon({ W, Hc, x0 = 300, yc = 70, length = 3000, amp = [20, 15], wave = [520, 700], phase = 0, seed = 1, ground = null }) {
  const rand = rng(seed);
  const H = new Float32Array(W * Hc);
  const A = new Float32Array(W * Hc);
  const cover = (m) => {
    for (let i = 0; i < A.length; i++) A[i] = Math.max(A[i], m[i]);
  };
  const el = (svg) => (svg.trim().startsWith('<') ? svg : `<path d="${svg}"/>`);
  /** a form standing in front of what is behind it */
  const carve = async (svg, base, amp, radius, profile) => {
    const m = await mask(W, Hc, `<g fill="#fff">${el(svg)}</g>`);
    lay(H, pillow(m, W, Hc, radius, profile), m, base, amp);
    cover(m);
  };
  /** a raised detail on a form */
  const raise = async (svg, amp, radius) => {
    const m = await mask(W, Hc, `<g fill="#fff">${el(svg)}</g>`);
    const f = pillow(m, W, Hc, radius);
    for (let i = 0; i < H.length; i++) H[i] += amp * f[i];
    cover(m);
  };
  /** an incision or a hollow */
  const incise = async (svg, depth, soft = 0.5) => {
    const m = await mask(W, Hc, `<g fill="#fff">${el(svg)}</g>`);
    cut(H, blur(m, W, Hc, soft), depth);
  };

  /* --- the spine: from the nape to the tail's tip --- */
  const spine = [];
  {
    let ph = phase;
    let s = 0;
    let prev = null;
    for (let x = x0; x <= x0 + length; x += 1) {
      const t = (x - x0) / length;
      ph += (2 * Math.PI) / (wave[0] + (wave[1] - wave[0]) * t);
      const a = amp[0] + (amp[1] - amp[0]) * t;
      const y = yc + a * Math.sin(ph) * smoothstep(0, 0.07, t);
      // thick at the chest, slimmer at the waist, tapering to the tail
      const r = 13 + 5 * smoothstep(0, 0.1, t) - 2 * smoothstep(0.1, 0.4, t) - 13 * smoothstep(0.42, 1, t) ** 0.85;
      if (prev) s += Math.hypot(x - prev[0], y - prev[1]);
      spine.push({ x, y, r: Math.max(2.6, r), s, t });
      prev = [x, y];
    }
    for (let i = 0; i < spine.length; i++) {
      const a = spine[Math.max(0, i - 2)];
      const b = spine[Math.min(spine.length - 1, i + 2)];
      const l = Math.hypot(b.x - a.x, b.y - a.y);
      Object.assign(spine[i], { tx: (b.x - a.x) / l, ty: (b.y - a.y) / l });
      // the normal towards the back (up)
      spine[i].nx = spine[i].ty;
      spine[i].ny = -spine[i].tx;
    }
  }
  const total = spine[spine.length - 1].s;
  const at = (sv) => {
    let lo = 0;
    let hi = spine.length - 1;
    while (lo < hi) {
      const m = (lo + hi) >> 1;
      if (spine[m].s < sv) lo = m + 1;
      else hi = m;
    }
    return spine[lo];
  };

  /* --- the panel's ground, its edge running along the dragon --- */
  if (ground) {
    const tail = spine[spine.length - 1];
    const edge = (x) => {
      if (x < x0) return yc - 4 + (spine[0].y - (yc - 4)) * smoothstep(x0 - 60, x0, x);
      if (x <= tail.x) return spine[Math.round(x - x0)].y;
      return tail.y + (ground.level - tail.y) * smoothstep(tail.x, tail.x + 160, x);
    };
    const g = new Float32Array(W * Hc);
    for (let x = 0; x < W; x++) {
      const e = edge(x + 0.5);
      for (let y = 0; y < Hc; y++) {
        const c = ground.side === 'above' ? Math.min(1, Math.max(0, e - y)) * (y >= ground.from ? 1 : 0) : Math.min(1, Math.max(0, y + 1 - e)) * (y < ground.to ? 1 : 0);
        g[y * W + x] = c;
      }
    }
    const n = pnoise(seed + 40, 40);
    // only the edge along the dragon rolls away; where the panel goes on (above / below the canvas) it is flat
    const open = g.map((v, i) => {
      const y = (i / W) | 0;
      return ground.side === 'above' ? (y < ground.from ? 1 : v) : y >= ground.to ? 1 : v;
    });
    const roll = pillow(open, W, Hc, 7);
    for (let i = 0; i < H.length; i++) {
      if (g[i] <= 0) continue;
      const x = i % W;
      const y = (i / W) | 0;
      H[i] = 0.5 + ((ground.height ?? 1.25) - 0.5) * roll[i] + 0.1 * (n((x / W) * 40, y / 30) - 0.5);
    }
    cover(g);
  }

  /* --- legs: thigh, elbow with flames, forearm, a foot with four hooked claws --- */
  const leg = (p, side, reach, dir) => {
    const rx = p.x + p.nx * p.r * side * 0.45;
    const ry = p.y + p.ny * p.r * side * 0.45;
    const ex = rx + reach[0];
    const ey = ry + reach[1];
    const wx = ex + reach[2];
    const wy = ey + reach[3];
    const limb =
      ribbon(spline([[rx, ry], [(rx + ex) / 2 + dir * 3, (ry + ey) / 2], [ex, ey]], 8), (t) => 21 - 7 * t) +
      ' ' +
      ribbon(spline([[ex, ey], [(ex + wx) / 2, (ey + wy) / 2 - 2], [wx, wy]], 8), (t) => 14 - 4 * t);
    const back = Math.atan2(ry - ey, rx - ex);
    const flames = [0.45, 0.95, 1.45].map((d, i) => flame(ex, ey, back + d * dir, 26 - i * 5, 8 - i, -0.9 * dir)).join(' ');
    const fa = Math.atan2(wy - ey, wx - ex);
    const foot =
      ellipse(wx, wy, 8, 7) +
      ' ' +
      [-0.85, -0.3, 0.25, 0.8].map((d, i) => claw(wx + Math.cos(fa + d) * 6, wy + Math.sin(fa + d) * 6, fa + d, i === 0 ? 12 : 17, 4.6, 1.3 * dir)).join(' ');
    return { limb, flames, foot };
  };
  const farLegs = [leg(at(0.085 * total), 1, [-26, -24, -28, -10], -1), leg(at(0.405 * total), 1, [30, -22, 28, -10], 1)];
  const nearLegs = [leg(at(0.06 * total), -1, [-24, 28, -30, 8], -1), leg(at(0.38 * total), -1, [26, 28, 32, 6], 1)];

  for (const l of farLegs) {
    await carve(l.limb, 0.5, 1.4, 5);
    await carve(l.flames, 0.7, 1.0, 3);
    await carve(l.foot, 0.8, 1.2, 2.5);
  }

  /* --- the crest: flame-like fins along the back, leaning towards the tail, never two alike --- */
  {
    const fins = [];
    for (let sv = 24; sv < total - 30; sv += 15 + rand() * 6) {
      const p = at(sv);
      const q = at(sv + 13);
      const h = (8 + 5 * rand()) * (1 - 0.65 * p.t) + 2;
      const bx = p.x + p.nx * p.r * 0.7;
      const by = p.y + p.ny * p.r * 0.7;
      const ex = q.x + q.nx * q.r * 0.7;
      const ey = q.y + q.ny * q.r * 0.7;
      const tip = [q.x + q.nx * (q.r + h) + q.tx * (6 + 4 * rand()), q.y + q.ny * (q.r + h) + q.ty * (6 + 4 * rand())];
      fins.push(`M${f2(bx)} ${f2(by)}Q${f2(bx + p.nx * h)} ${f2(by + p.ny * h)} ${f2(tip[0])} ${f2(tip[1])}Q${f2(ex + q.nx * 2)} ${f2(ey + q.ny * 2)} ${f2(ex)} ${f2(ey)}Z`);
    }
    await carve(fins.join(' '), 0.7, 1.3, 3.5);
  }

  /* --- the body: a scaled cylinder along the spine --- */
  {
    const best = new Float32Array(W * Hc).fill(1e9);
    const S = new Float32Array(W * Hc);
    const T = new Float32Array(W * Hc);
    const R = new Float32Array(W * Hc);
    for (const p of spine) {
      const rr = p.r + 1.5;
      for (let y = Math.floor(p.y - rr); y <= Math.ceil(p.y + rr); y++) {
        if (y < 0 || y >= Hc) continue;
        for (let x = Math.floor(p.x - rr); x <= Math.ceil(p.x + rr); x++) {
          if (x < 0 || x >= W) continue;
          const dx = x + 0.5 - p.x;
          const dy = y + 0.5 - p.y;
          const along = dx * p.tx + dy * p.ty;
          const across = dx * p.nx + dy * p.ny;
          const i = y * W + x;
          if (Math.abs(across) <= rr && along * along < best[i]) {
            best[i] = along * along;
            S[i] = p.s + along;
            T[i] = across / p.r;
            R[i] = p.r;
          }
        }
      }
    }
    const scaleLen = 9;
    const cov = new Float32Array(W * Hc);
    for (let i = 0; i < H.length; i++) {
      if (best[i] > 4) continue;
      const t = T[i];
      const c = Math.min(1, Math.max(0, (1 - Math.abs(t)) * R[i] + 0.5));
      if (c <= 0) continue;
      const tt = Math.min(1, Math.abs(t));
      let h = 0.9 + 2.3 * Math.sqrt(1 - tt * tt);
      const sv = S[i];
      if (t > -0.45) {
        // scales overlapping like roof tiles, their free edges towards the tail, in rows along the body
        const rows = 4;
        const v = ((1 - t) / 1.45) * rows;
        const row = Math.floor(v);
        const vv = v - row;
        const u = sv / scaleLen + (row % 2) * 0.5;
        const a = u - Math.floor(u);
        const edge = 0.5 + 0.48 * Math.sqrt(Math.max(0, 1 - (2 * vv - 1) ** 2));
        h += a < edge ? 0.42 * Math.pow(a / edge, 0.8) : -0.12 * smoothstep(edge, edge + 0.08, a);
      } else {
        // the belly: smooth plates across the body
        const p = sv / 8 - Math.floor(sv / 8);
        h += 0.22 * smoothstep(0, 0.18, p) * (1 - smoothstep(0.82, 1, p));
      }
      H[i] = H[i] * (1 - c) + h * c;
      cov[i] = c;
    }
    cover(cov);
  }

  /* --- the tail's end: a fan of flames --- */
  {
    const p = spine[spine.length - 1];
    const a = Math.atan2(p.ty, p.tx);
    await carve([flame(p.x - 4, p.y, a - 0.55, 34, 9, 1.0), flame(p.x - 4, p.y, a, 42, 9, 0.6), flame(p.x - 4, p.y, a + 0.55, 32, 8, -0.6)].join(' '), 0.8, 1.2, 3);
  }

  /* --- near legs, in front of the body --- */
  for (const l of nearLegs) {
    await carve(l.limb, 1.6, 1.6, 5);
    await carve(l.flames, 1.9, 1.0, 3);
    await carve(l.foot, 1.8, 1.3, 2.5);
  }

  /* --- the head, hanging from the neck --- */
  {
    const P = head();
    const g = (d) => `<g transform="translate(${x0 - NAPE[0]} ${yc - NAPE[1]})"><path d="${d}"/></g>`;
    await carve(g(P.mane), 1.2, 1.3, 4);
    await carve(g(P.horns), 1.4, 1.4, 5);
    await carve(g(P.jaw), 1.2, 1.9, 7);
    await carve(g(P.beard), 1.5, 1.0, 3);
    await carve(g(P.mass + ' ' + P.cheekMass), 1.3, 2.6, 14);
    await raise(g(P.bump), 0.8, 7);
    await incise(g(P.mouth), 2.0, 1);
    await carve(g(P.tongue), 1.4, 1.1, 3);
    await raise(g(P.teeth), 0.9, 1.6);
    await raise(g(P.nose), 1.0, 6);
    await incise(g(P.noseCurl), 0.7);
    await raise(g(P.brow), 1.0, 3);
    await raise(g(P.eye), 1.4, 8);
    await incise(g(P.pupil), 1.0, 0.6);
    await incise(g(P.lid), 0.5);
    await incise(g(P.cheek), 0.6);
    await carve(g(P.whiskers), 3.6, 0.6, 1.6);
  }

  /* --- the flaming pearl before the jaws --- */
  {
    const px = x0 - NAPE[0] - 30;
    const py = yc - NAPE[1] + 70;
    const flames = [];
    for (let k = 0; k < 7; k++) {
      const a = -Math.PI / 2 + (k - 3) * 0.55 + (rand() - 0.5) * 0.2;
      flames.push(flame(px + Math.cos(a) * 14, py + Math.sin(a) * 14, a, 18 + rand() * 10, 8, k < 3 ? -0.9 : 0.9));
    }
    await carve(flames.join(' '), 0.8, 1.0, 2.5);
    await carve(ellipse(px, py, 17, 17), 1.0, 3.0, 17);
    await incise(spiral(px, py, 12, 1.25, 1, 2), 0.7);
  }

  // the knife leaves crisp but not razor edges
  return { H: blur(H, W, Hc, 0.55), alpha: A };
}
