// The dragon's head in profile, facing left, after the heads of Ming carved lacquer: a domed forehead with a
// bump, a short strong snout ending in a big curled nose (如意鼻), jaws wide open with fangs and a curling
// tongue, a large bulging eye under a flaming brow, a cheek curl, antler horns sweeping back, a streaming
// mane, a beard, and two long whiskers. Local units = px at 2×; the snout's tip near x = 0, y down.
// Each part is path data; dragon.mjs carves them in order (back to front).
import { ellipse, flame, ribbon, spiral, spline } from './shapes.mjs';

/** where the neck joins the head (local) */
export const NAPE = [205, 36];

export function head() {
  const P = {};
  // skull and upper jaw
  P.mass = `M196 26 C178 10 150 8 132 18 C122 24 110 30 96 32 C78 34 60 33 46 31 C40 28 36 26 30 28 C18 32 8 40 10 50 C12 58 20 62 30 62 C60 62 100 64 132 68 C150 80 176 90 198 80 C216 70 214 40 196 26 Z`;
  // the lower jaw, wide open
  P.jaw = `M134 68 C118 76 92 86 62 92 C48 94 38 94 34 98 C32 104 44 106 58 104 C92 100 126 92 152 86 C164 82 162 72 150 68 Z`;
  // the open mouth
  P.mouth = `M30 62 C60 63 100 65 134 68 C112 76 82 86 58 90 C46 92 37 90 33 84 C29 76 28 68 30 62 Z`;
  // the tongue, out over the chin and curling up
  P.tongue = ribbon(spline([[116, 74], [84, 82], [52, 88], [24, 86], [8, 76], [5, 64], [11, 57]], 8), (t) => 8.5 * (1 - t * 0.55));
  // teeth: a row along each jaw, a fang above and below
  const teeth = [];
  for (let x = 40; x <= 124; x += 10.5) teeth.push(`M${x} 63L${x + 4} ${(69.5 + (x - 40) * 0.02).toFixed(1)}L${x + 8} 63.5Z`);
  teeth.push('M34 61C35 69 37 76 41 81C42 74 43 67 44 61Z');
  for (let x = 56; x <= 124; x += 11) {
    const y = 90 - (x - 56) * 0.27;
    teeth.push(`M${x} ${y.toFixed(1)}L${x + 4} ${(y - 6).toFixed(1)}L${x + 8} ${(y - 0.5).toFixed(1)}Z`);
  }
  teeth.push('M44 92C45 85 47 79 51 75C52 81 53 87 53 92Z');
  P.teeth = teeth.join(' ');
  // the nose: a big bulb on the snout, a spiral nostril
  P.nose = `M12 36 C8 22 24 12 40 16 C54 20 58 34 50 42 C44 48 28 49 19 46 C14 44 12 40 12 36 Z`;
  P.noseCurl = spiral(34, 31, 11, 1.35, -1, 2.2);
  // the eye: large and bulging, under a heavy brow
  P.eye = ellipse(118, 42, 13, 12);
  P.pupil = ellipse(113, 43, 5, 5.5);
  P.lid = ribbon(spline([[102, 46], [104, 34], [116, 28], [130, 30], [136, 38]], 6), () => 2.4);
  P.brow = [
    ribbon(spline([[96, 32], [112, 22], [134, 16], [156, 14]], 8), (t) => 12 * (1 - t) + 3),
    flame(124, 20, -1.15, 26, 9, 0.7),
    flame(138, 16, -0.95, 30, 9, 0.7),
    flame(152, 14, -0.7, 30, 8, 0.6),
  ].join(' ');
  // the bump on the forehead, the cheek and its curl
  P.bump = ellipse(150, 22, 15, 9);
  P.cheekMass = ellipse(166, 62, 18, 16);
  P.cheek = spiral(166, 62, 13, 1.35, 1, 2.6);
  // antler horns, thick at the root, sweeping back, each with a tine
  const horn = (x, y, s) => {
    const beam = spline([[x, y], [x + 26 * s, y - 10 * s], [x + 62 * s, y - 12 * s], [x + 100 * s, y - 4 * s], [x + 118 * s, y + 6 * s]], 10);
    const tb = beam[Math.floor(beam.length * 0.42)];
    const tine = spline([tb, [tb[0] + 8 * s, tb[1] - 12 * s], [tb[0] + 6 * s, tb[1] - 22 * s]], 8);
    return ribbon(beam, (t) => 15 * s * (1 - t * 0.75) + 1) + ' ' + ribbon(tine, (t) => 8 * s * (1 - t * 0.8) + 0.5);
  };
  P.horns = horn(152, 14, 1) + ' ' + horn(168, 22, 0.85);
  // the mane: big flame locks streaming back from the nape, their tips curling up
  P.mane = [
    flame(196, 24, -0.25, 78, 20, -0.8),
    flame(204, 40, -0.05, 100, 24, -0.9),
    flame(204, 58, 0.15, 104, 24, -1.0),
    flame(196, 74, 0.4, 86, 20, -1.1),
    flame(182, 86, 0.7, 60, 16, -1.2),
  ].join(' ');
  // the beard
  P.beard = [flame(70, 100, 1.35, 28, 10, -1.3), flame(100, 96, 1.15, 34, 12, -1.2), flame(130, 90, 0.95, 34, 12, -1.1)].join(' ');
  // whiskers: long barbels from the upper lip, one over the head, one under the jaw
  P.whiskers = [
    ribbon(spline([[44, 48], [56, 30], [84, 16], [124, 6], [176, 2], [216, 4], [240, 10], [244, 22], [234, 26]], 10), (t) => 4.5 * (1 - t) + 1.6),
    ribbon(spline([[48, 60], [58, 86], [86, 108], [126, 118], [168, 116], [196, 106], [200, 96], [192, 94]], 10), (t) => 4.5 * (1 - t) + 1.6),
  ].join(' ');
  return P;
}
