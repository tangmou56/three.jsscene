// Core Signed Distance Field (SDF) sculpting primitives, CSG ops,
// procedural noise, and material/color helpers (Ink Studio / @JungleSilicon style)

export function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

export function mix(a, b, t) {
  return a + (b - a) * t;
}

export function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

export function mixRGB(a, b, t) {
  return [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
  ];
}

export function scaleRGB(c, s) {
  return [c[0] * s, c[1] * s, c[2] * s];
}

export function hexRGB(hex) {
  const n = typeof hex === 'string' ? parseInt(hex.replace('#', ''), 16) : hex;
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

// Deterministic 3D hash & value noise for procedural textures (fur, wood, brick, pine)
export function hash3(x, y, z) {
  let h = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453123;
  return h - Math.floor(h);
}

export function noise3(x, y, z) {
  const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z);
  const fx = x - ix, fy = y - iy, fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const uz = fz * fz * (3 - 2 * fz);

  const n000 = hash3(ix, iy, iz);
  const n100 = hash3(ix + 1, iy, iz);
  const n010 = hash3(ix, iy + 1, iz);
  const n110 = hash3(ix + 1, iy + 1, iz);
  const n001 = hash3(ix, iy, iz + 1);
  const n101 = hash3(ix + 1, iy, iz + 1);
  const n011 = hash3(ix, iy + 1, iz + 1);
  const n111 = hash3(ix + 1, iy + 1, iz + 1);

  const nx00 = mix(n000, n100, ux);
  const nx10 = mix(n010, n110, ux);
  const nx01 = mix(n001, n101, ux);
  const nx11 = mix(n011, n111, ux);

  const nxy0 = mix(nx00, nx10, uy);
  const nxy1 = mix(nx01, nx11, uy);
  return mix(nxy0, nxy1, uz);
}

export function fbm3(x, y, z, octaves = 3) {
  let val = 0, amp = 0.5, freq = 1;
  for (let i = 0; i < octaves; i++) {
    val += amp * noise3(x * freq, y * freq, z * freq);
    freq *= 2.03;
    amp *= 0.5;
  }
  return val;
}

// --- SDF Primitives (all centered at origin unless noted) ---

export function sdSphere(px, py, pz, r) {
  return Math.hypot(px, py, pz) - r;
}

export function sdEllipsoid(px, py, pz, rx, ry, rz) {
  const k0 = Math.hypot(px / rx, py / ry, pz / rz);
  if (k0 < 1e-6) return -Math.min(rx, ry, rz);
  const k1 = Math.hypot(px / (rx * rx), py / (ry * ry), pz / (rz * rz));
  return (k0 * (k0 - 1.0)) / k1;
}

export function sdBox(px, py, pz, bx, by, bz) {
  const qx = Math.abs(px) - bx;
  const qy = Math.abs(py) - by;
  const qz = Math.abs(pz) - bz;
  const ox = Math.max(qx, 0);
  const oy = Math.max(qy, 0);
  const oz = Math.max(qz, 0);
  return Math.hypot(ox, oy, oz) + Math.min(Math.max(qx, qy, qz), 0);
}

export function sdRoundBox(px, py, pz, bx, by, bz, r) {
  return sdBox(px, py, pz, bx - r, by - r, bz - r) - r;
}

// Vertical cylinder centered at origin, radius r, half-height h
export function sdCylinderY(px, py, pz, r, h) {
  const dx = Math.hypot(px, pz) - r;
  const dy = Math.abs(py) - h;
  return Math.min(Math.max(dx, dy), 0) + Math.hypot(Math.max(dx, 0), Math.max(dy, 0));
}

// Capsule from (ax,ay,az) to (bx,by,bz) with radius r
export function sdCapsule(px, py, pz, ax, ay, az, bx, by, bz, r) {
  const pax = px - ax, pay = py - ay, paz = pz - az;
  const bax = bx - ax, bay = by - ay, baz = bz - az;
  const denom = bax * bax + bay * bay + baz * baz;
  const h = denom > 1e-8 ? clamp((pax * bax + pay * bay + paz * baz) / denom, 0, 1) : 0;
  return Math.hypot(pax - bax * h, pay - bay * h, paz - baz * h) - r;
}

// Tapered capsule (round cone) from a (radius r1) to b (radius r2)
export function sdRoundCone(px, py, pz, ax, ay, az, bx, by, bz, r1, r2) {
  const pax = px - ax, pay = py - ay, paz = pz - az;
  const bax = bx - ax, bay = by - ay, baz = bz - az;
  const l2 = bax * bax + bay * bay + baz * baz;
  if (l2 < 1e-8) return Math.hypot(pax, pay, paz) - Math.max(r1, r2);
  const h = clamp((pax * bax + pay * bay + paz * baz) / l2, 0, 1);
  const r = r1 + (r2 - r1) * h;
  return Math.hypot(pax - bax * h, pay - bay * h, paz - baz * h) - r;
}

// Torus in XZ plane (axis along Y), major radius R, tube radius r
export function sdTorusY(px, py, pz, R, r) {
  const qx = Math.hypot(px, pz) - R;
  return Math.hypot(qx, py) - r;
}

// Torus in XY plane (axis along Z)
export function sdTorusZ(px, py, pz, R, r) {
  const qx = Math.hypot(px, py) - R;
  return Math.hypot(qx, pz) - r;
}

// Capped vertical cone: base at y=0 radius r1, top at y=h radius r2
export function sdCappedConeY(px, py, pz, h, r1, r2) {
  const qx = Math.hypot(px, pz);
  const k1x = r2, k1y = h;
  const k2x = r2 - r1, k2y = 2.0 * h;
  const cax = qx - Math.min(qx, py < 0 ? r1 : r2);
  const cay = Math.abs(py) - h;
  const t = clamp(((k1x - qx) * k2x + (k1y - py) * k2y) / (k2x * k2x + k2y * k2y), 0, 1);
  const cbx = qx - k1x + k2x * t;
  const cby = py - k1y + k2y * t;
  const s = (cbx < 0 && cay < 0) ? -1 : 1;
  return s * Math.sqrt(Math.min(cax * cax + cay * cay, cbx * cbx + cby * cby));
}

// --- CSG Operations ---

export function opUnion(d1, d2) {
  return d1 < d2 ? d1 : d2;
}

export function opSubtract(dMain, dCut) {
  return Math.max(dMain, -dCut);
}

export function opIntersect(d1, d2) {
  return Math.max(d1, d2);
}

export function opSmoothUnion(d1, d2, k) {
  const h = clamp(0.5 + (0.5 * (d2 - d1)) / k, 0, 1);
  return mix(d2, d1, h) - k * h * (1 - h);
}

export function opSmoothSubtract(dMain, dCut, k) {
  const h = clamp(0.5 - (0.5 * (dMain + dCut)) / k, 0, 1);
  return mix(dMain, -dCut, h) + k * h * (1 - h);
}

// 2D rotation helpers
export function rotY(x, y, z, angle) {
  const c = Math.cos(angle), s = Math.sin(angle);
  return [x * c + z * s, y, -x * s + z * c];
}

export function rotX(x, y, z, angle) {
  const c = Math.cos(angle), s = Math.sin(angle);
  return [x, y * c - z * s, y * s + z * c];
}

export function rotZ(x, y, z, angle) {
  const c = Math.cos(angle), s = Math.sin(angle);
  return [x * c - y * s, x * s + y * c, z];
}

// Estimate surface normal via tetrahedron finite differences
export function estimateNormal(sdfFn, x, y, z, eps = 0.004) {
  const d1 = sdfFn(x + eps, y - eps, z - eps);
  const d2 = sdfFn(x - eps, y - eps, z + eps);
  const d3 = sdfFn(x - eps, y + eps, z - eps);
  const d4 = sdfFn(x + eps, y + eps, z + eps);
  let nx = d1 - d2 - d3 + d4;
  let ny = -d1 - d2 + d3 + d4;
  let nz = -d1 + d2 - d3 + d4;
  const len = Math.hypot(nx, ny, nz) || 1;
  return [nx / len, ny / len, nz / len];
}

// Compute quaternion (x, y, z, w) rotating +Z (0,0,1) to unit normal (nx,ny,nz)
export function normalToQuat(nx, ny, nz) {
  if (nz < -0.9999) return [1, 0, 0, 0];
  const s = Math.sqrt(2 * (1 + nz));
  return [-ny / s, nx / s, 0, s * 0.5];
}
