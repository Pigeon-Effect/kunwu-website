// Shape helpers for the carvings: smooth curves and the strokes a carver's knife follows – tapering ribbons,
// flame tongues, hooked claws, spirals – all as SVG path data (px at 2×).

/** Catmull-Rom through control points → dense polyline */
export function spline(ctrl, per = 12) {
  const out = [];
  const P = [ctrl[0], ...ctrl, ctrl[ctrl.length - 1]];
  for (let i = 1; i < P.length - 2; i++)
    for (let k = 0; k < per; k++) {
      const t = k / per;
      const t2 = t * t;
      const t3 = t2 * t;
      const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      out.push([f(P[i - 1][0], P[i][0], P[i + 1][0], P[i + 2][0]), f(P[i - 1][1], P[i][1], P[i + 1][1], P[i + 2][1])]);
    }
  out.push(ctrl[ctrl.length - 1]);
  return out;
}

export const f2 = (v) => v.toFixed(2);

/** a ribbon along a polyline, full width w(t) for t = 0 … 1, as a closed path */
export function ribbon(pts, w) {
  const L = [];
  const R = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[Math.max(0, i - 1)];
    const b = pts[Math.min(pts.length - 1, i + 1)];
    let tx = b[0] - a[0];
    let ty = b[1] - a[1];
    const tl = Math.hypot(tx, ty) || 1;
    tx /= tl;
    ty /= tl;
    const hw = w(i / (pts.length - 1)) / 2;
    L.push(`${f2(pts[i][0] - ty * hw)} ${f2(pts[i][1] + tx * hw)}`);
    R.push(`${f2(pts[i][0] + ty * hw)} ${f2(pts[i][1] - tx * hw)}`);
  }
  return `M${L.join('L')}L${R.reverse().join('L')}Z`;
}

/** a flame tongue or a lock of hair: from (x, y) along angle a (radians, y down), length len, root width wd,
 *  bending more and more towards its tip by `curl` (positive turns clockwise on screen) */
export function flame(x, y, a, len, wd, curl = 0.6) {
  const pts = [[x, y]];
  const n = 18;
  for (let i = 1; i <= n; i++) {
    const t = i / n;
    const ang = a + curl * t * t * 1.6;
    pts.push([pts[i - 1][0] + Math.cos(ang) * (len / n), pts[i - 1][1] + Math.sin(ang) * (len / n)]);
  }
  return ribbon(pts, (t) => wd * (1 - t) ** 0.9 + 0.3);
}

/** a hooked claw */
export const claw = (x, y, a, len, wd = 4, hook = 1.2) => flame(x, y, a, len, wd, hook);

/** a spiral line centred at (x, y), radius r, as a thin ribbon */
export function spiral(x, y, r, turns = 1.4, dir = 1, wd = 1.3, a0 = -Math.PI / 2) {
  const pts = [];
  for (let i = 0; i <= 56; i++) {
    const t = i / 56;
    const a = a0 + dir * t * turns * 2 * Math.PI;
    const rr = r * (0.12 + 0.82 * t);
    pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]);
  }
  return ribbon(pts, () => wd);
}

/** an ellipse as path data */
export const ellipse = (cx, cy, rx, ry) => `M${f2(cx - rx)} ${f2(cy)}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`;
