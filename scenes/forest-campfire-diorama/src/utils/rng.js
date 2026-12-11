// Deterministic seeded PRNG + 2D value noise / fBM helpers

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hash2D(ix, iy, seed = 1337) {
  let n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(seed, 1442695041);
  n = (n ^ (n >>> 13)) | 0;
  n = Math.imul(n, 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

function smoothstep(t) {
  return t * t * (3 - 2 * t);
}

export function valueNoise2D(x, y, seed = 1337) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = smoothstep(x - ix);
  const fy = smoothstep(y - iy);

  const v00 = hash2D(ix, iy, seed);
  const v10 = hash2D(ix + 1, iy, seed);
  const v01 = hash2D(ix, iy + 1, seed);
  const v11 = hash2D(ix + 1, iy + 1, seed);

  const a = v00 + (v10 - v00) * fx;
  const b = v01 + (v11 - v01) * fx;
  return a + (b - a) * fy;
}

export function fbm2D(x, y, octaves = 4, seed = 1337) {
  let sum = 0;
  let amp = 0.5;
  let freq = 1;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    sum += valueNoise2D(x * freq, y * freq, seed + i * 97) * amp;
    norm += amp;
    amp *= 0.5;
    freq *= 2.02;
  }
  return sum / norm;
}

export function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function smoothRange(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

// Distance from point (x, z) to the curving dirt path leading out to the back-right
const PATH_POINTS = [
  [2.5, -2.4],
  [3.4, -3.5],
  [3.9, -4.8],
  [3.7, -6.2],
  [3.3, -7.6],
  [3.4, -9.2],
  [3.6, -10.5],
];

export function distanceToPath(x, z) {
  let minD = 999;
  for (let i = 0; i < PATH_POINTS.length - 1; i++) {
    const [ax, az] = PATH_POINTS[i];
    const [bx, bz] = PATH_POINTS[i + 1];
    const dx = bx - ax;
    const dz = bz - az;
    const lenSq = dx * dx + dz * dz;
    let t = ((x - ax) * dx + (z - az) * dz) / (lenSq || 1);
    t = clamp(t, 0, 1);
    const px = ax + dx * t;
    const pz = az + dz * t;
    const d = Math.hypot(x - px, z - pz);
    if (d < minD) minD = d;
  }
  return minD;
}

export function getGroundHeight(x, z) {
  // Gently concave meadow clearing with slightly raised forest rim & boulders
  const rCenter = Math.hypot(x * 0.95, (z - 0.3) * 0.95);
  const rimRise = smoothRange(4.4, 9.6, rCenter) * 0.42;

  // Extra gentle mounding on the back-left & back-right forest walls
  const backLeftMound = smoothRange(2.0, 9.5, -x * 0.65 - z * 0.55) * 0.48;
  const backRightMound = smoothRange(3.5, 9.5, -z * 0.8 + x * 0.15) * 0.36;

  // Subtle organic rolling undulation
  const undul = (fbm2D(x * 0.24 + 5.1, z * 0.24 - 3.2, 3, 409) - 0.5) * 0.34;
  const micro = (fbm2D(x * 0.85, z * 0.85, 2, 811) - 0.5) * 0.08;

  // Slightly flatten near the campfire center
  const fireFlat = smoothRange(0.9, 3.2, Math.hypot(x, z - 0.2));

  // Slightly depress along the dirt path
  const pathDip = (1 - smoothRange(0.45, 1.55, distanceToPath(x, z))) * 0.14;

  // Keep perimeter cliff edge gently varied but grounded
  const edgeDamp = 1 - smoothRange(8.5, 10.2, Math.max(Math.abs(x), Math.abs(z))) * 0.32;

  let h = (rimRise + backLeftMound + backRightMound + undul + micro) * fireFlat * edgeDamp - pathDip;

  // Raised corner mound near the front-bottom rock outcrop
  const frontCorner = Math.hypot(x - 8.7, z - 8.5);
  h += (1 - smoothRange(1.2, 2.8, frontCorner)) * 0.25;

  return h;
}
