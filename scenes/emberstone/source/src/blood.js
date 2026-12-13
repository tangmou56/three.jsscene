// Coverage is stored as one bit per sample, 32 x 32 samples per floor cell.
// Shapes are drawn in world space before storage is split into cells.
const N = 32,
  TAU = Math.PI * 2;
export const maskSize = N;
export const pack = (bits) => btoa(String.fromCharCode(...bits));
export const unpack = (raw) =>
  raw
    ? Uint8Array.from(atob(raw), (v) => v.charCodeAt(0))
    : new Uint8Array(128);
function random(seed) {
  return () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
}
function spot(map, level, x, z, a, b, theta) {
  const cs = Math.cos(theta),
    sn = Math.sin(theta);
  const w = Math.hypot(a * cs, b * sn),
    h = Math.hypot(a * sn, b * cs);
  const x0 = Math.floor((x - w + 0.5) * N),
    x1 = Math.ceil((x + w + 0.5) * N);
  const z0 = Math.floor((z - h + 0.5) * N),
    z1 = Math.ceil((z + h + 0.5) * N);
  for (let j = z0; j < z1; j++) {
    const dz = (j + 0.5) / N - 0.5 - z,
      v = Math.floor(j / N);
    let last, buf;
    for (let i = x0; i < x1; i++) {
      const dx = (i + 0.5) / N - 0.5 - x;
      if (((dx * cs + dz * sn) / a) ** 2 + ((dz * cs - dx * sn) / b) ** 2 > 1)
        continue;
      const u = Math.floor(i / N);
      if (u !== last) {
        last = u;
        const k = u + "," + v;
        buf = map.get(k);
        if (
          !buf &&
          level.core.has(k) &&
          !level.water.has(k) &&
          !level.grate.has(k)
        ) {
          buf = new Uint8Array(128);
          map.set(k, buf);
        }
      }
      if (!buf) continue;
      const bit = (j & 31) * 32 + (i & 31);
      buf[bit >> 3] |= 1 << (bit & 7);
    }
  }
}
export function spray(level, points, radius, seed) {
  const map = new Map(),
    rand = random(seed);
  const reach = Math.max(1.12, radius);
  function impact(x, z, angle, scale) {
    const r = reach * scale,
      cs = Math.cos(angle),
      sn = Math.sin(angle);
    function drop(dx, dz, a, b, dir = 0) {
      spot(
        map,
        level,
        x + r * (dx * cs - dz * sn),
        z + r * (dx * sn + dz * cs),
        Math.max(0.025, a * r),
        Math.max(0.022, b * r),
        angle + dir,
      );
    }
    // Central pool with overlapping asymmetric lobes and uneven perimeter.
    const main = 0.23 + rand() * 0.115;
    drop(0, 0, main, main * 0.62);
    for (let i = 0; i < 35; i++) {
      const t = rand() * TAU,
        len = main * (0.39 + rand() * 0.78),
        w = 0.023 + rand() ** 2 * 0.122;
      drop(len * Math.cos(t), 0.66 * len * Math.sin(t), w * (1 + rand()), w, t);
    }
    // Narrow radial spurs break into a chain of shrinking, detached drops.
    for (let i = 0; i < 17; i++) {
      const t = i < 8 ? (rand() - 0.5) * 1.55 : rand() * TAU;
      const l = i < 8 ? 0.5 + rand() * 0.82 : 0.28 + rand() * 0.61;
      const dx = Math.cos(t),
        dz = Math.sin(t);
      const base = main * (0.62 + 0.28 * Math.abs(dx));
      const len = (l - base) * rand() * 0.69;
      const width = 0.012 + rand() * 0.027;
      if (len > 0)
        drop(
          (base + len * 0.4) * dx,
          (base + len * 0.4) * dz,
          len * 0.66,
          width,
          t,
        );
      for (let n = 0; n < 4; n++) {
        const d = base + rand() * (l - base),
          w = 0.008 + rand() ** 2 * 0.043;
        const side = (rand() - 0.5) * 0.108;
        drop(
          dx * d - dz * side,
          dz * d + dx * side,
          w * (1 + rand() * 1.9),
          w,
          t,
        );
      }
    }
    for (let i = 0; i < 65; i++) {
      const a = rand() * TAU,
        d = 0.23 + rand() ** 1.7 * 0.93,
        w = 0.004 + rand() ** 3 * 0.032;
      drop(
        Math.cos(a) * d,
        Math.sin(a) * d * 0.87,
        w * (1 + rand() * 0.74),
        w,
        a,
      );
    }
  }
  const [x0, z0] = points[0],
    next = points[1];
  const startAngle = next
    ? Math.atan2(next[1] - z0, next[0] - x0)
    : rand() * TAU;
  impact(x0, z0, startAngle, 1);
  let remaining = reach * 0.6;
  for (let i = 1; i < points.length; i++) {
    const [x, z] = points[i - 1],
      [u, v] = points[i],
      dx = u - x,
      dz = v - z;
    const distance = Math.hypot(dx, dz),
      angle = Math.atan2(dz, dx);
    while (remaining <= distance) {
      const t = remaining / distance,
        wobble = (rand() - 0.5) * 0.23 * reach;
      impact(
        x + dx * t - wobble * Math.sin(angle),
        z + dz * t + wobble * Math.cos(angle),
        angle + (rand() - 0.5) * 0.55,
        0.34 + rand() ** 1.3 * 0.59,
      );
      remaining += reach * (0.34 + rand() * 0.51);
    }
    remaining -= distance;
  }
  return map;
}

export function applySpray(level, map, changed) {
  for (const [k, mask] of map) {
    const old = unpack(level.blood.get(k));
    for (let i = 0; i < old.length; i++) old[i] |= mask[i];
    const data = pack(old);
    if (level.blood.get(k) === data) continue;
    level.stain.add(k);
    level.blood.set(k, data);
    changed?.(k);
  }
}
// Reproject older cell-only maps once. The splatter can extend onto neighbours.
export function upgradeBlood(level) {
  const missing = [...level.stain].filter((k) => !level.blood.has(k));
  for (const k of missing) {
    const [x, z] = k.split(",").map(Number);
    if (level.water.has(k) || level.grate.has(k)) {
      level.stain.delete(k);
      continue;
    }
    const seed = Math.imul(x, 83492791) ^ Math.imul(z, 73856093) ^ 12341;
    const rng = random(seed);
    applySpray(
      level,
      spray(
        level,
        [[x + rng() * 0.27 - 0.135, z + rng() * 0.27 - 0.135]],
        1.12,
        seed,
      ),
    );
  }
}
