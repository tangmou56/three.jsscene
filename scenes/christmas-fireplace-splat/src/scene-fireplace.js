import {
  clamp, estimateNormal, fbm3, hash3, hexRGB, mixRGB, noise3, opSmoothUnion,
  opSubtract, rotZ, sdBox, sdCapsule, sdCappedConeY, sdCylinderY, sdEllipsoid,
  sdRoundBox, sdSphere, sdTorusY, smoothstep,
} from './sdf.js';

const CENTER_X = 0.65;
const FRONT = -1.03;
const SPRING_Y = 0.88;
const HEARTH_Y = 0.08;
const TAU = 2 * Math.PI;
const BRICK_WIDTH = 0.306;
const COURSE_HEIGHT = 0.158;

const BRICKS = ['#c85226', '#b43e1b', '#db6735', '#963016', '#cf5c2c'].map(hexRGB);
const MORTAR = hexRGB('#3e150a');
const SOOT = hexRGB('#4a1d10');
const HEARTH = hexRGB('#7a3216');
const IRON = hexRGB('#281c18');
const BARK = hexRGB('#4e2610');
const END_GRAIN = hexRGB('#9c5624');
const COAL = hexRGB('#e64710');
const FIRE_RED = hexRGB('#ff4c0a');
const FIRE_GOLD = hexRGB('#ffbf26');
const FIRE_CREAM = hexRGB('#fff6c2');
const PINE = ['#1c4414', '#2f681c', '#5a8e24'].map(hexRGB);
const BERRY = hexRGB('#d82018');
const RED = hexRGB('#c81e1a');
const RIBBON_LIGHT = hexRGB('#e23428');
const GOLD = hexRGB('#f0b830');
const GOLD_SHADE = hexRGB('#c98816');
const SAUCER = hexRGB('#dca428');
const WAX = hexRGB('#f2dfc0');
const FUR = hexRGB('#f2e5d0');
const SNOW = hexRGB('#fff5df');
const CANDLE_CORE = hexRGB('#fff7c8');
const CANDLE_TIP = hexRGB('#ff9a1e');

function material([r, g, b], matId, roughness) {
  return { r, g, b, matId, roughness };
}

function tint([r, g, b], amount) {
  return [r * amount, g * amount, b * amount];
}

function bakePart(builder, center, halfSize, step, sdf, shade, splatMul = 0.82) {
  const padding = step * 0.75;
  builder.bakeSDF({
    min: center.map((value, i) => value - halfSize[i] - padding),
    max: center.map((value, i) => value + halfSize[i] + padding),
    step,
    sdf,
    shade,
    splatMul,
    jitter: 0.24,
    thickness: 0.30,
  });
}

// The lower half of the ellipse continues straight down to the hearth.
// Scaling by the smaller radius keeps the field conservative for marching.
function archSides(x, y, rx, ry) {
  const rise = Math.max(y - SPRING_Y, 0);
  return (Math.sqrt((x / rx) ** 2 + (rise / ry) ** 2) - 1) * ry;
}

function fireboxCut(x, y, z) {
  return Math.max(archSides(x, y, 0.56, 0.36), HEARTH_Y - y, -1.80 - z);
}

function masonryBody(x, y, z, rounded) {
  const box = rounded ? sdRoundBox : sdBox;
  const body = box(x, y - 1.11, z + 1.55, 1.18, 1.11, 0.52, 0.011);
  const plinth = box(x, y - 0.07, z + 1.515, 1.25, 0.07, 0.555, 0.012);
  const trim = box(x, y - 2.05, z + 1.52, 1.24, 0.05, 0.55, 0.014);
  const shelf = box(x, y - 2.22, z + 1.485, 1.31, 0.12, 0.585, 0.019);
  return opSubtract(Math.min(body, plinth, trim, shelf), fireboxCut(x, y, z));
}

export function fireplaceShadowSDF(x, y, z) {
  return masonryBody(x - CENTER_X, y, z, false);
}

function masonrySDF(x, y, z) {
  const u = x - CENTER_X;
  const solid = masonryBody(u, y, z, true);
  if (Math.abs(solid) > 0.045) return solid;

  const front = Math.abs(z - FRONT);
  const side = Math.abs(Math.abs(u) - 1.18);
  const top = Math.abs(y - 2.34);
  if (top < 0.035 && Math.abs(u) < 1.29 && z > -2.05 && z < -0.92) {
    return solid + mortarInset(x + 0.53, z + 2.07);
  }
  if (y <= 0.14 || y >= 2.0 || z < -2.068) return solid;
  if (front < 0.032 && front <= side && Math.abs(u) < 1.18 && fireboxCut(u, y, z) > 0.018) {
    return solid + mortarInset(x + 0.53, y - 0.14);
  }
  if (side < 0.032 && z < FRONT) return solid + mortarInset(FRONT - z, y - 0.14);
  return solid;
}

function ringSDF(x, y, z) {
  const u = x - CENTER_X;
  const face = sdRoundBox(u, y - 0.72, z + 1.038, 0.71, 0.64, 0.048, 0.009);
  const profile = Math.max(archSides(u, y, 0.682, 0.475), -archSides(u, y, 0.56, 0.36));
  return Math.max(face, profile);
}

function runningBond(u, v, width = BRICK_WIDTH, height = COURSE_HEIGHT) {
  const row = Math.floor(v / height);
  const offset = u + (row & 1) * width / 2;
  const col = Math.floor(offset / width);
  const across = offset - col * width;
  const up = v - row * height;
  return [col, row, Math.min(across, width - across, up, height - up)];
}

function mortarInset(u, v) {
  const [, , edge] = runningBond(u, v);
  return 0.009 * (1 - smoothstep(0.005, 0.020, edge));
}

function brickShade(x, y, z, col, row, edge, seed, interior = false) {
  const seam = interior ? 0.008 : 0.011;
  const brick = BRICKS[Math.floor(hash3(col, row, seed) * BRICKS.length)];
  const mottling = noise3(x * 53, y * 51, z * 57);
  const bevel = smoothstep(seam, seam + 0.015, edge);
  const color = interior
    ? mixRGB(SOOT, HEARTH, (0.25 + 0.62 * Math.exp(-4 * ((x - CENTER_X) ** 2 + (y - 0.28) ** 2))) * (0.7 + 0.3 * mottling))
    : brick;
  if (edge < seam) {
    return material(tint(MORTAR, 0.78 + mottling * 0.40), 11, 0.98);
  }
  return material(tint(color, 0.72 + 0.20 * bevel + 0.15 * mottling), interior ? 11 : 10, 0.88);
}

function bakeMortarJoints(builder) {
  // Narrow surfels follow the joint centerlines so the bond remains legible
  // even when the main masonry grid misses a recessed seam.
  const faces = [
    { u0: 0.016, u1: 2.344, v0: 0.0, v1: 1.85, normal: [0, 0, 1],
      point: (u, v) => [u - 0.53, v + 0.14, FRONT + 0.003] },
    { u0: 0.018, u1: 1.021, v0: 0.0, v1: 1.85, normal: [1, 0, 0],
      point: (u, v) => [1.833, v + 0.14, FRONT - u] },
    { u0: 0.018, u1: 1.021, v0: 0.0, v1: 1.85, normal: [-1, 0, 0],
      point: (u, v) => [-0.533, v + 0.14, FRONT - u] },
    { u0: -0.107, u1: 2.467, v0: 0.026, v1: 1.142, normal: [0, 1, 0],
      point: (u, v) => [u - 0.53, 2.343, v - 2.07] },
  ];
  for (const { u0, u1, v0, v1, normal: [nx, ny, nz], point } of faces) {
    function joint(a0, a1, cross, horizontal) {
      const n = Math.ceil((a1 - a0) / (horizontal ? 0.060 : 0.045));
      const gap = (a1 - a0) / n;
      for (let i = 0; i < n; i++) {
        const along = a0 + (i + 0.5) * gap;
        const [x, y, z] = horizontal ? point(along, cross) : point(cross, along);
        if (nz && (fireboxCut(x - CENTER_X, y, z) < 0.026 || ringSDF(x, y, z) < 0.025)) continue;
        const weight = 0.80 + 0.36 * noise3(x * 48, y * 49, z * 47);
        builder.add({
          x, y, z, nx, ny, nz,
          sx: horizontal ? gap * 0.60 : 0.010,
          sy: horizontal ? 0.010 : gap * 0.60,
          sz: 0.004,
          ...material(tint(MORTAR, weight), 11, 0.98), opacity: 0.85,
        });
      }
    }

    for (let row = Math.floor(v0 / COURSE_HEIGHT); row * COURSE_HEIGHT < v1; row++) {
      const v = row * COURSE_HEIGHT;
      if (v > v0) joint(u0, u1, v, true);
      const offset = (row & 1) * BRICK_WIDTH / 2;
      for (let u = Math.ceil((u0 + offset) / BRICK_WIDTH) * BRICK_WIDTH - offset; u < u1; u += BRICK_WIDTH) {
        joint(Math.max(v, v0), Math.min(v + COURSE_HEIGHT, v1), u, false);
      }
    }
  }
}

function bakeMasonry(builder) {
  bakePart(builder, [CENTER_X, 1.17, -1.485], [1.31, 1.17, 0.585], 0.037,
    masonrySDF, (x, y, z, nx, ny, nz) => {
      if (y < 0.004 && ny < -0.5) return null;
      const interior = y < 1.26 && z > -1.81 && z < FRONT + 0.004
        && Math.abs(x - CENTER_X) < 0.575 && Math.abs(fireboxCut(x - CENTER_X, y, z)) < 0.014;
      // The raised border covers this patch of the front wall.
      if (nz > 0.65 && z > FRONT - 0.015 && ringSDF(x, y, z) < -0.006) return null;
      const rear = nz < -0.85 && z < -2.045;
      if (rear && hash3(x * 83, y * 87, z * 91) > 0.45) return null;
      const horizontal = Math.abs(ny) > 0.72;
      const side = Math.abs(nx) > Math.abs(nz);
      const u = horizontal || !side ? x + 0.53 : FRONT - z;
      const v = horizontal ? z + 2.07 : y - 0.14;
      const [col, row, edge] = runningBond(u, v);
      const shaded = brickShade(x, y, z, col, row, edge, horizontal ? 4 : side ? 7 + Math.sign(nx) : 2, interior);
      return rear ? { ...shaded, scaleMul: (shaded.scaleMul ?? 1) * 1.43 } : shaded;
    });

  bakeMortarJoints(builder);

  bakePart(builder, [CENTER_X, 0.72, -1.038], [0.69, 0.66, 0.048], 0.020,
    ringSDF, (x, y, z, nx, ny, nz) => {
      if (z < FRONT + 0.001 && nz < 0) return null;
      const u = x - CENTER_X;
      if (y <= SPRING_Y) {
        const [col, row, edge] = runningBond(0.11, y - HEARTH_Y, 0.25, 0.132);
        return brickShade(x, y, z, col + Math.sign(u), row, Math.min(edge, SPRING_Y - y), 12);
      }
      const angle = Math.atan2((y - SPRING_Y) / 0.42, u / 0.62);
      const sector = angle * 11 / Math.PI;
      const col = Math.floor(sector);
      const edge = Math.min(sector - col, col + 1 - sector) * 0.145;
      return brickShade(x, y, z, col, 8, edge, 12);
    });
}

function bakeGrate(builder) {
  const z = -1.08;
  const shade = (x, y, pz, nx, ny) =>
    material(tint(IRON, 0.84 + 0.44 * Math.max(0, nx * 0.56 + ny * 0.83)), 12, 0.45);
  for (const y of [0.18, 0.50]) {
    bakePart(builder, [CENTER_X, y, z], [0.49, 0.020, 0.023], 0.018,
      (x, py, pz) => sdRoundBox(x - CENTER_X, py - y, pz - z, 0.49, 0.020, 0.023, 0.007), shade);
  }
  for (let i = 0; i < 9; i++) {
    const x = CENTER_X + (i - 4) * 0.098;
    bakePart(builder, [x, 0.34, z], [0.013, 0.164, 0.013], 0.013,
      (px, y, pz) => sdCylinderY(px - x, y - 0.34, pz - z, 0.011, 0.164), shade);
  }
  for (const x of [0.183, 1.117]) {
    bakePart(builder, [x, 0.336, z], [0.030, 0.255, 0.030], 0.014, (px, y, pz) =>
      Math.min(sdCylinderY(px - x, y - 0.32, pz - z, 0.021, 0.24),
        sdSphere(px - x, y - 0.56, pz - z, 0.028)), shade);
  }
}

function bakeLog(builder, center, yaw, tilt, halfLength, radius, seed) {
  const [cx, cy, cz] = center;
  const ux = Math.cos(yaw) * Math.cos(tilt);
  const uy = Math.sin(tilt);
  const uz = Math.sin(yaw) * Math.cos(tilt);
  const along = (x, y, z) => x * ux + y * uy + z * uz;
  const radial = (x, y, z, a) => Math.hypot(x - ux * a, y - uy * a, z - uz * a);
  const halfSize = [ux, uy, uz].map(axis => Math.abs(axis) * halfLength + radius + 0.006);
  bakePart(builder, center, halfSize, 0.020, (x, y, z) => {
    const dx = x - cx, dy = y - cy, dz = z - cz;
    const a = along(dx, dy, dz);
    const end = Math.abs(a) - halfLength + 0.005;
    const side = radial(dx, dy, dz, a) - radius + 0.005
      + 0.010 * (noise3(x * 15 + seed, y * 38, z * 40) - 0.5);
    return Math.hypot(Math.max(0, end), Math.max(0, side)) + Math.min(0, Math.max(end, side)) - 0.005;
  }, (x, y, z, nx, ny, nz) => {
    const a = along(x - cx, y - cy, z - cz);
    const grain = noise3(a * 9 + seed, (y - cy - uy * a) * 68, (z - cz - uz * a) * 74);
    if (Math.abs(along(nx, ny, nz)) > 0.72) {
      const r = radial(x - cx, y - cy, z - cz, a);
      const rings = 0.5 + 0.5 * Math.cos(r * 440 + grain * 2.6);
      const rim = smoothstep(radius * 0.76, radius * 0.98, r);
      return material(mixRGB(tint(END_GRAIN, 0.73 + rings * 0.36), BARK, rim), 13, 0.89);
    }
    const underside = cy + a * uy - y;
    const coals = noise3(a * 27 + seed, y * 70, z * 61);
    const glowing = underside > radius * 0.28 && grain < 0.49 && coals > 0.43
      || Math.abs(grain - 0.35) < 0.07 && coals > 0.50;
    const color = glowing ? mixRGB(BARK, COAL, 0.60 + 0.40 * coals) : tint(BARK, 0.30 + grain * 0.98);
    return { ...material(color, 13, 0.94), emissive: glowing ? 0.95 : 0 };
  });
}

function bakeLogs(builder) {
  bakeLog(builder, [0.65, 0.240, -1.31], -0.11, 0.01, 0.375, 0.075, 1);
  bakeLog(builder, [0.64, 0.238, -1.51], 0.14, -0.01, 0.360, 0.071, 2);
  bakeLog(builder, [0.66, 0.363, -1.41], -0.29, 0.12, 0.322, 0.077, 3);
}

// Each tongue narrows toward its tip and curves independently in X and Z.
function bakeFire(builder) {
  const tongues = [
    // X, Z, foot, tip, half-width, half-depth, lean, heat
    [0.32, -1.43, 0.29, 0.82, 0.096, 0.056, -0.047, 0.22],
    [0.47, -1.50, 0.28, 1.00, 0.119, 0.059, -0.103, 0.36],
    [0.64, -1.48, 0.28, 1.035, 0.121, 0.063, 0.078, 0.40],
    [0.82, -1.47, 0.29, 1.12, 0.121, 0.065, 0.078, 0.34],
    [0.94, -1.39, 0.30, 0.85, 0.109, 0.057, 0.044, 0.19],
    [0.48, -1.29, 0.27, 0.79, 0.101, 0.054, -0.060, 0.72],
    [0.64, -1.25, 0.26, 0.91, 0.125, 0.048, 0.038, 1.00],
    [0.80, -1.30, 0.27, 0.70, 0.104, 0.054, -0.041, 0.84],
  ];
  tongues.forEach(([cx, cz, foot, tip, rx, rz, lean, heat], i) => {
    const ry = (tip - foot) / 2;
    const cy = foot + ry;
    bakePart(builder, [cx + lean / 2, cy, cz], [rx + Math.abs(lean) + 0.016, ry, rz + 0.027], 0.023,
      (x, y, z) => {
        const t = clamp((y - foot) / (tip - foot), 0, 1);
        const curl = lean * t * t + 0.026 * Math.sin(t * TAU + i) * t;
        const bend = 0.023 * Math.sin(t * 4.4 + i) * t;
        const taper = 1.16 - 0.80 * t;
        return sdEllipsoid((x - cx - curl) / taper, y - cy, z - cz - bend, rx, ry, rz)
          * Math.min(taper, 1);
      }, (x, y, z, nx, ny, nz) => {
        const t = clamp((y - foot) / (tip - foot), 0, 1);
        const detail = noise3(x * 19, y * 22, z * 24);
        const heatAtSurface = heat * (1.23 - 1.05 * t) + nz * 0.04 + detail * 0.09;
        const color = mixRGB(
          mixRGB(FIRE_RED, FIRE_GOLD, smoothstep(0.05, 0.66, heatAtSurface)),
          FIRE_CREAM, smoothstep(0.61, 1.19, heatAtSurface),
        );
        return {
          ...material(color, 14, 1),
          opacity: 0.92,
          emissive: 1.7 + 0.6 * clamp(heatAtSurface, 0, 1),
          animTag: 1,
          animPhase: i * 0.73 + t * 0.49,
        };
      });
  });
}

function bakeSparks(builder) {
  for (let i = 0; i < 160; i++) {
    const t = hash3(i, 9, 5);
    const x = CENTER_X + (hash3(i, 5, 1) - 0.5) * (0.72 - 0.30 * t);
    const y = 0.33 + 0.81 * t ** 0.75;
    const z = -1.51 + 0.32 * hash3(i, 12, 8);
    builder.add({
      x, y, z, nx: 0, ny: 0, nz: 1, sx: 0.010, sy: 0.011 + 0.006 * t, sz: 0.008,
      ...material(mixRGB(FIRE_RED, FIRE_CREAM, hash3(i, 21, 3)), 14, 1),
      opacity: 0.55 + 0.42 * hash3(i, 8, 3), emissive: 2, animTag: 5,
      animPhase: TAU * hash3(i, 3, 7),
    });
  }
}

function bakeGarland(builder) {
  const shade = (x, y, z, nx, ny) => {
    const grain = fbm3(x * 92, y * 110, z * 101, 2);
    const light = clamp(0.32 + ny * 0.25 + grain * 0.83, 0, 1);
    return material(light < 0.55
      ? mixRGB(PINE[0], PINE[1], light / 0.55)
      : mixRGB(PINE[1], PINE[2], (light - 0.55) / 0.45), 15, 0.91);
  };
  for (let i = 0; i < 27; i++) {
    const t = i / 26;
    const x = -0.38 + 2.06 * t;
    const y = 2.401 + 0.045 * Math.cos(t * TAU * 2) + 0.012 * Math.sin(i * 2.7);
    const z = -0.972 + 0.020 * Math.sin(i * 1.9);
    const angle = i % 2 ? -0.48 : 0.48;
    bakePart(builder, [x, y, z], [0.112, 0.082, 0.073], 0.025, (px, py, pz) => {
      const [u, v, w] = rotZ(px - x, py - y, pz - z, angle);
      const frond = sdEllipsoid(u, v, w, 0.105, 0.039, 0.061);
      const lobe = sdEllipsoid(u + 0.032, v - 0.031, w - 0.020, 0.051, 0.026, 0.038);
      const tip = sdEllipsoid(u - 0.055, v + 0.030, w - 0.021, 0.048, 0.023, 0.041);
      return Math.min(frond, lobe, tip);
    }, shade);
  }
  for (let i = 0; i < 9; i++) {
    const x = -0.34 + i * 0.247 + 0.018 * Math.sin(i * 4);
    const y = 2.424 + 0.036 * Math.cos(i * 2.7);
    for (let j = 0; j < 3; j++) {
      const angle = j * TAU / 3 + i;
      const bx = x + 0.028 * Math.cos(angle);
      const by = y + 0.026 * Math.sin(angle);
      const bz = -0.906 + 0.013 * Math.sin(i + j);
      const r = 0.018 + 0.006 * hash3(i, j, 14);
      bakePart(builder, [bx, by, bz], [r, r, r], 0.015,
        (px, py, pz) => sdSphere(px - bx, py - by, pz - bz, r),
        () => material(BERRY, 16, 0.25));
    }
  }
}

function bakeBow(builder) {
  const x = CENTER_X;
  const y = 2.42;
  const z = -0.88;
  const satin = (px, py, pz, nx, ny) => {
    const sheen = clamp(0.44 + ny * 0.23 + 0.22 * Math.cos((py - y) * 58 + nx), 0, 1);
    return material(mixRGB(RED, RIBBON_LIGHT, sheen), 17, 0.47);
  };
  for (const side of [-1, 1]) {
    const cx = x + side * 0.132;
    bakePart(builder, [cx, y + 0.033, z], [0.126, 0.098, 0.063], 0.017, (px, py, pz) => {
      const [u, v, w] = rotZ(px - cx, py - y - 0.033, pz - z, -side * 0.31);
      const loop = sdEllipsoid(u, v, w, 0.134, 0.070, 0.056);
      const fold = sdEllipsoid(u - side * 0.033, v, w - 0.055, 0.067, 0.026, 0.027);
      return opSubtract(loop, fold);
    }, satin);
    bakePart(builder, [x + side * 0.11, y - 0.145, z + 0.012], [0.111, 0.150, 0.050], 0.016,
      (px, py, pz) => {
        const v = py - y;
        const t = clamp(-v / 0.27, 0, 1);
        const u = px - x - side * (0.027 + 0.15 * t ** 1.36);
        const w = pz - z - 0.012 - 0.016 * Math.sin(t * 7 + u * 19);
        const ribbon = sdRoundBox(u, v + 0.139, w, 0.043 + 0.015 * t, 0.131, 0.014, 0.008);
        return Math.max(ribbon, -0.256 - v - Math.abs(u) * 0.63);
      }, satin);
  }
  bakePart(builder, [x, y, z + 0.045], [0.060, 0.051, 0.042], 0.014,
    (px, py, pz) => sdRoundBox(px - x, py - y, pz - z - 0.045, 0.060, 0.051, 0.042, 0.024), satin);
}

function bakeBells(builder) {
  for (const side of [-1, 1]) {
    const x = CENTER_X + side * 0.08;
    const y = 2.24;
    const z = -0.818;
    const step = 0.016;
    const gold = (px, py, pz, nx, ny) =>
      material(mixRGB(GOLD_SHADE, GOLD, clamp(0.60 + 0.45 * ny + 0.22 * nx, 0, 1)), 18, 0.22);
    bakePart(builder, [x, y, z], [0.092, 0.114, 0.074], step, (px, py, pz) => {
      const [u, v, w] = rotZ(px - x, py - y, pz - z, -side * 0.26);
      const cup = sdCappedConeY(u, v, w, 0.064, 0.070, 0.030);
      const hollow = sdCappedConeY(u, v + 0.038, w, 0.057, 0.070, 0.024);
      const lip = sdTorusY(u, v + 0.059, w, 0.064, 0.010);
      const crown = sdSphere(u, v - 0.064, w, 0.031);
      const hanger = sdCapsule(u, v, w, 0, 0.075, 0, 0, 0.102, 0, 0.010);
      const clapper = sdSphere(u, v + 0.067, w, 0.021);
      return Math.min(opSubtract(cup, hollow), lip, crown, hanger, clapper);
    }, gold);
  }
}

function bakeCandles(builder) {
  for (const x of [-0.15, 1.45]) {
    const z = -1.24;
    bakePart(builder, [x, 2.3625, z], [0.19, 0.023, 0.19], 0.020, (px, y, pz) => {
      const plate = sdCylinderY(px - x, y - 2.355, pz - z, 0.183, 0.015);
      const rim = sdTorusY(px - x, y - 2.372, pz - z, 0.176, 0.013);
      return Math.min(plate, rim);
    }, () => material(SAUCER, 18, 0.25));

    bakePart(builder, [x, 2.593, z], [0.149, 0.213, 0.147], 0.019, (px, y, pz) => {
      const u = px - x, w = pz - z;
      const pillar = sdCylinderY(u, y - 2.59, w, 0.125, 0.21);
      const drip1 = sdCapsule(u, y, w, -0.041, 2.77, 0.108, -0.039, 2.61, 0.124, 0.020);
      const drip2 = sdCapsule(u, y, w, 0.103, 2.77, 0.059, 0.113, 2.68, 0.059, 0.021);
      const drip3 = sdCapsule(u, y, w, 0.030, 2.78, 0.118, 0.026, 2.72, 0.125, 0.015);
      const wax = opSmoothUnion(pillar, Math.min(drip1, drip2, drip3), 0.014);
      return opSubtract(wax, sdSphere(u, y - 2.854, w, 0.078));
    }, (px, y, pz) => material(tint(WAX, 0.93 + 0.10 * noise3(px * 31, y * 21, pz * 37)), 19, 0.72));

    bakePart(builder, [x, 2.817, z], [0.019, 0.040, 0.012], 0.011,
      (px, y, pz) => sdCapsule(px - x, y, pz - z, 0, 2.785, 0, 0.008, 2.845, 0, 0.009),
      () => material(IRON, 12, 0.91));

    bakePart(builder, [x, 2.94, z], [0.057, 0.10, 0.042], 0.013, (px, y, pz) => {
      const t = clamp((y - 2.84) / 0.20, 0, 1);
      const taper = 1.26 - 0.77 * t;
      return sdEllipsoid((px - x - 0.025 * t * t) / taper, y - 2.94, pz - z, 0.043, 0.10, 0.037) * taper;
    }, (px, y) => ({
      ...material(mixRGB(CANDLE_CORE, CANDLE_TIP, smoothstep(2.885, 3.038, y)), 14, 1),
      opacity: 0.94, emissive: 2.3, animTag: 2,
    }));
  }
}

function bakeSnowflake(builder, sdf, x, y, z, phase) {
  // Project the six branches and their forks onto the front of the sock.
  function stroke(ax, ay, bx, by) {
    const n = Math.ceil(Math.hypot(bx - ax, by - ay) / 0.004);
    for (let i = 0; i <= n; i++) {
      const px = x + ax + (bx - ax) * i / n;
      const py = y + ay + (by - ay) * i / n;
      let inside = z, outside = z + 0.14;
      if (sdf(px, py, inside) > 0) continue;
      for (let j = 0; j < 10; j++) {
        const mid = (inside + outside) / 2;
        if (sdf(px, py, mid) < 0) inside = mid;
        else outside = mid;
      }
      const [nx, ny, nz] = estimateNormal(sdf, px, py, outside, 0.002);
      builder.add({
        x: px + nx * 0.008, y: py + ny * 0.008, z: outside + nz * 0.008,
        nx, ny, nz, sx: 0.0046, sy: 0.0046, sz: 0.003,
        ...material(SNOW, 19, 0.88), animTag: 4, animPhase: phase,
      });
    }
  }
  for (let i = 0; i < 6; i++) {
    const a = Math.PI / 6 + i * TAU / 6;
    const dx = Math.cos(a), dy = Math.sin(a);
    stroke(0, 0, dx * 0.072, dy * 0.072);
    for (const side of [-1, 1]) {
      const fork = a + side * Math.PI / 3.2;
      stroke(dx * 0.040, dy * 0.040,
        dx * 0.040 + Math.cos(fork) * 0.026, dy * 0.040 + Math.sin(fork) * 0.026);
    }
  }
}

function bakeStockings(builder) {
  for (const [i, x] of [-0.16, 0.62, 1.38].entries()) {
    const z = -0.893 - 0.013 * i;
    const tilt = [0.18, -0.11, 0.13][i];
    const phase = 0.8 + i * 1.7;
    const animated = (color, matId, roughness) => ({
      ...material(color, matId, roughness), animTag: 4, animPhase: phase,
    });
    const sock = (px, py, pz) => {
      const [u, v, w] = rotZ(px - x, py - 1.96, pz - z, -tilt);
      const leg = sdEllipsoid(u, v + 0.151, w, 0.124, 0.227, 0.076);
      const heel = sdEllipsoid(u - 0.018, v + 0.321, w, 0.113, 0.131, 0.083);
      const toe = sdEllipsoid(u + 0.104, v + 0.387, w - 0.009, 0.171, 0.108, 0.086);
      return opSmoothUnion(opSmoothUnion(leg, heel, 0.052), toe, 0.067);
    };
    bakePart(builder, [x - 0.068, 1.73, z], [0.27, 0.27, 0.104], 0.018, sock,
      (px, y, pz, nx, ny) => {
        const knit = noise3(px * 102, y * 140, pz * 93);
        const color = tint(mixRGB(RED, RIBBON_LIGHT, 0.18 + 0.21 * Math.max(0, ny)),
          0.78 + knit * 0.24 + 0.07 * nx);
        return animated(color, 17, 0.90);
      });
    bakePart(builder, [x, 2.044, z], [0.163, 0.095, 0.103], 0.017,
      (px, y, pz) => {
        const [u, v, w] = rotZ(px - x, y - 2.044, pz - z, -tilt);
        const puff = sdRoundBox(u, v, w, 0.147, 0.076, 0.094, 0.045);
        return puff - 0.012 * (noise3(px * 54, y * 67, pz * 56) - 0.5);
      }, (px, y, pz, nx, ny) => {
        const fleece = noise3(px * 91, y * 106, pz * 98);
        return animated(tint(FUR, 0.91 + 0.11 * fleece + 0.04 * ny), 19, 0.95);
      });
    bakeSnowflake(builder, sock, x + Math.sin(tilt) * 0.16, 1.80, z, phase);
  }
}

/** @param {import('./baker.js').SplatBuilder} builder */
export function bakeFireplace(builder) {
  bakeMasonry(builder);
  bakeGrate(builder);
  bakeLogs(builder);
  bakeFire(builder);
  bakeSparks(builder);
  bakeGarland(builder);
  bakeBow(builder);
  bakeBells(builder);
  bakeCandles(builder);
  bakeStockings(builder);
}
