import {
  clamp, fbm3, hash3, hexRGB, mixRGB, noise3, opSmoothUnion, opUnion, rotY,
  sdCappedConeY, sdCylinderY, sdRoundCone, sdSphere, sdTorusZ, smoothstep,
} from './sdf.js';

const TREE_X = -1.95;
const TREE_Z = -0.45;
const TURN = 2 * Math.PI;
const FRONT = Math.PI / 4;
const STAR_Y = 3.86;

const bark = ['#4e2a14', '#6c3d1e'].map(hexRGB);
const needles = ['#143210', '#1f4a16', '#336e1c', '#488622', '#7cb028', '#a6c838'].map(hexRGB);
const crimson = ['#d41e18', '#ff4a32'].map(hexRGB);
const gold = ['#f4b828', '#ffe678'].map(hexRGB);
const topper = ['#e69c1c', '#ffd248', '#fff098'].map(hexRGB);
const crown = hexRGB('#e8b42c');

// Each row gives the tip height, radius, number of boughs and angular offset (10 dense overlapping tiers).
const tiers = [
  [0.68, 1.50, 13, 0.12],
  [0.98, 1.38, 12, 0.39],
  [1.29, 1.24, 12, 0.11],
  [1.60, 1.10, 11, 0.44],
  [1.91, 0.96, 11, 0.18],
  [2.22, 0.82, 10, 0.51],
  [2.53, 0.68, 10, 0.24],
  [2.83, 0.54, 9, 0.56],
  [3.12, 0.39, 8, 0.29],
  [3.42, 0.24, 7, 0.07],
].map(([y, radius, count, offset], tierIndex) => ({
  y, radius, count, offset,
  spacing: TURN / count,
  height: Math.min(0.32, (3.65 - y + 0.20) * 0.5),
  boughs: Array.from({ length: count }, (_, index) => {
    const angle = offset + index * TURN / count;
    const length = radius * (0.92 + 0.08 * hash3(tierIndex, index, 7));
    return {
      dx: Math.sin(angle),
      dz: Math.cos(angle),
      length,
      bend: 0.16 + 0.14 * radius,
      tipY: (hash3(tierIndex, index, 3) - 0.5) * 0.068,
    };
  }),
}));

function foliageSDF(x, y, z) {
  const radial = Math.sqrt(x * x + z * z);
  const angle = Math.atan2(x, z);
  let distance = 1;

  for (const tier of tiers) {
    const dy = y - tier.y;
    if (dy < -0.36 || dy > tier.height * 2) continue;

    const turn = (angle - tier.offset) / tier.spacing;
    const nearest = Math.round(turn);
    const flute = Math.cos((turn - nearest) * TURN);
    const coreRadius = tier.radius * (0.74 + 0.06 * flute);
    const core = sdCappedConeY(
      radial, dy - tier.height + 0.23, 0, tier.height, coreRadius, tier.radius * 0.11,
    );
    let branch = 1;
    for (let neighbor = -1; neighbor <= 1; neighbor++) {
      const index = (nearest + neighbor + tier.count) % tier.count;
      const { dx, dz, length, bend, tipY } = tier.boughs[index];
      const along = x * dx + z * dz;
      const across = x * dz - z * dx;
      const outward = clamp(along / length, 0, 1);
      // Warping the vertical coordinate bends the branch down toward its tip.
      const lift = bend * (1 - outward * outward);
      const frond = sdRoundCone(
        along, (dy - lift) * 1.28, across,
        length * 0.23, -0.026, 0, length, tipY * 1.28, 0,
        0.17 * tier.radius + 0.066, 0.024 + 0.016 * tier.radius,
      ) / 1.28;
      branch = opUnion(branch, frond);
    }
    distance = opSmoothUnion(distance, opSmoothUnion(core, branch, 0.085), 0.045);
  }

  if (Math.abs(distance) > 0.14) return distance;
  const clusters = noise3(x * 24, y * 30, z * 24);
  const needlesFine = noise3(x * 62, y * 74, z * 62);
  return distance - (clusters - 0.5) * 0.056 - (needlesFine - 0.5) * 0.024;
}

function pineMaterial(x, y, z, nx, ny, nz) {
  const radial = Math.hypot(x, z);
  const envelope = Math.max(0.22, 1.50 - (y - 0.68) * 0.45);
  const clusters = fbm3(x * 14, y * 17, z * 14, 3);
  const fineNeedles = noise3(x * 48, y * 58, z * 48);
  const tip = smoothstep(0.46, 1.00, radial / envelope);
  const upper = smoothstep(-0.55, 0.7, ny);
  const outward = (nx * x + nz * z) / Math.max(0.01, radial);
  const tone = clamp(
    0.01 + 0.28 * upper + 0.34 * tip + 0.34 * clusters + 0.14 * fineNeedles
      + 0.20 * tip * upper + 0.07 * outward,
    0, 1,
  ) * (needles.length - 1);
  const index = Math.min(needles.length - 2, Math.floor(tone));
  return material(mixRGB(needles[index], needles[index + 1], tone - index), 21, 0.83);
}

function material([r, g, b], matId, roughness) {
  return { r, g, b, matId, roughness };
}

// Keep the sculpting coordinates local while appending world-space surfels.
function bakePart(builder, [x, y, z], min, max, options) {
  const toWorld = ([px, py, pz]) => [px + x, py + y, pz + z];
  builder.bakeSDF({
    ...options,
    min: toWorld(min),
    max: toWorld(max),
    sdf: (px, py, pz) => options.sdf(px - x, py - y, pz - z),
    shade: (px, py, pz, nx, ny, nz) => options.shade(px - x, py - y, pz - z, nx, ny, nz),
  });
}

const STAR_SECTOR = TURN / 10;
const starEdges = Array.from({ length: 10 }, (_, i) => {
  const a = i * STAR_SECTOR;
  const b = a + STAR_SECTOR;
  const ra = i % 2 === 0 ? 0.38 : 0.16;
  const rb = i % 2 === 0 ? 0.16 : 0.38;
  const ax = Math.sin(a) * ra, ay = Math.cos(a) * ra;
  const bx = Math.sin(b) * rb, by = Math.cos(b) * rb;
  const length = Math.hypot(bx - ax, by - ay);
  const nx = (ay - by) / length, ny = (bx - ax) / length;
  const edge = nx * ax + ny * ay;
  const slope = edge / 0.06;
  return { nx, ny, edge, slope, inverseLength: 1 / Math.hypot(1, slope) };
});

function starSDF(x, y, z) {
  // The two sets of triangles meet at the outline, with peaks at z = +/-0.06.
  const sector = Math.floor((Math.atan2(x, y) + TURN) / STAR_SECTOR) % 10;
  const { nx, ny, edge, slope, inverseLength } = starEdges[sector];
  return (nx * x + ny * y + slope * Math.abs(z) - edge) * inverseLength;
}

// Azimuths are relative to the camera. Positive angles move toward screen right.
// Each bauble hangs near the rim of its selected tier.
const ornaments = [
  [7, 0.72, 0.130, 22],
  [5, -0.79, 0.135, 23],
  [4, -0.99, 0.146, 22],
  [4, 0.84, 0.137, 23],
  [1, -1.03, 0.150, 22],
  [1, 0.02, 0.150, 23],
  [0, 0.91, 0.155, 22],
  [6, 2.55, 0.125, 23],
  [4, -2.34, 0.142, 22],
  [2, 2.23, 0.147, 23],
  [0, 3.02, 0.153, 22],
];

function ornamentClear(dx, dz, radial, y, radius, viewAngle) {
  const vx = Math.sin(viewAngle), vz = Math.cos(viewAngle);
  // Check the center and four points near the rim in the elevated orbit view.
  const viewY = 0.76 / Math.sqrt(2);
  const edge = radius * 0.76;
  const samples = [[0, 0], [-edge, 0], [edge, 0], [0, -edge], [0, edge]];
  for (const [right, up] of samples) {
    const x = dx * radial + right * vz - up * vx * 0.47;
    const z = dz * radial - right * vx - up * vz * 0.47;
    for (let ray = radius * 0.55; ray < 2.4; ray += 0.06) {
      if (foliageSDF(x + vx * ray, y + up * 0.88 + viewY * ray, z + vz * ray) < 0.027) {
        return false;
      }
    }
  }
  return true;
}

function bakeOrnament(builder, tierIndex, azimuth, radius, matId) {
  const tier = tiers[tierIndex];
  const angle = FRONT + azimuth;
  const dx = Math.sin(angle), dz = Math.cos(angle);
  const y = tier.y - radius * 0.38;
  const viewAngle = Math.abs(azimuth) < Math.PI / 2 ? FRONT : FRONT + Math.PI;
  let radial = tier.radius * 0.80;
  const maxRadial = tier.radius * 0.96 + radius * 0.42;
  while (radial < maxRadial && !ornamentClear(dx, dz, radial, y, radius, viewAngle)) {
    radial += 0.018;
  }
  const center = [TREE_X + dx * radial, y, TREE_Z + dz * radial];
  const loopTop = radius + 0.072;
  let inset = 0.036;
  while (inset < 0.18 && foliageSDF(
    dx * (radial - inset), y + loopTop + inset * 0.25, dz * (radial - inset),
  ) > -0.024) {
    inset += 0.018;
  }
  // Short, textured pine sprig tucked right above the ornament loop (never a long bare stick)
  const ax = -dx * inset, ay = loopTop + inset * 0.25, az = -dz * inset;
  const twigPad = 0.085;
  bakePart(builder, center, [
    Math.min(ax, 0) - twigPad, loopTop - twigPad, Math.min(az, 0) - twigPad,
  ], [
    Math.max(ax, 0) + twigPad, ay + twigPad, Math.max(az, 0) + twigPad,
  ], {
    step: 0.020, splatMul: 0.80, thickness: 0.27,
    sdf: (x, y, z) => {
      const base = sdRoundCone(x, y, z, ax, ay, az, 0, loopTop + 0.012, 0, 0.056, 0.015);
      return base - (noise3(x * 38, y * 38, z * 38) - 0.5) * 0.026;
    },
    shade: (x, py, z, nx, ny, nz) => {
      const px = x + dx * radial, pz = z + dz * radial;
      if (foliageSDF(px, py + y, pz) < -0.016) return null;
      return pineMaterial(px, py + y, pz, nx, ny, nz);
    },
  });

  const limit = radius + 0.025;
  const colors = matId === 22 ? crimson : gold;
  bakePart(builder, center, [-limit, -limit, -limit], [limit, limit, limit], {
    step: 0.021, splatMul: 0.82, thickness: 0.26,
    sdf: (x, y, z) => sdSphere(x, y, z, radius),
    shade: (x, y, z, nx, ny, nz) => {
      const light = smoothstep(-0.6, 0.98, -0.32 * nx + 0.83 * ny + 0.45 * nz);
      return material(mixRGB(colors[0], colors[1], light), matId, 0.14);
    },
  });

  bakePart(builder, center, [-0.071, radius - 0.023, -0.071], [0.071, radius + 0.092, 0.071], {
    step: 0.011, splatMul: 0.75, thickness: 0.25,
    sdf: (x, y, z) => {
      const cap = sdCylinderY(x, y - radius - 0.009, z, 0.039, 0.016);
      const loop = sdTorusZ(x * dz - z * dx, y - radius - 0.045, x * dx + z * dz, 0.027, 0.009);
      return opUnion(cap, loop);
    },
    shade: () => material(crown, 23, 0.14),
  });
}

export function bakeTree(builder) {
  bakePart(builder, [TREE_X, 0, TREE_Z], [-0.33, -0.055, -0.33], [0.33, 0.77, 0.33], {
    step: 0.024, splatMul: 0.82,
    sdf: (x, y, z) => {
      const grain = noise3(x * 27, y * 5, z * 27) - 0.5;
      const radius = 0.26 - 0.08 * clamp(y / 0.72, 0, 1) + grain * 0.021;
      return sdCylinderY(x, y - 0.36, z, radius, 0.36);
    },
    shade: (x, y, z) => material(mixRGB(bark[0], bark[1], noise3(x * 31, y * 6, z * 31)), 20, 0.89),
  });

  bakePart(builder, [TREE_X, 0, TREE_Z], [-1.58, 0.38, -1.58], [1.58, 3.74, 1.58], {
    step: 0.036, splatMul: 0.86, thickness: 0.30,
    sdf: foliageSDF,
    shade: pineMaterial,
  });

  for (const ornament of ornaments) bakeOrnament(builder, ...ornament);

  bakePart(builder, [TREE_X, STAR_Y, TREE_Z], [-0.32, -0.34, -0.32], [0.32, 0.41, 0.32], {
    step: 0.013, splatMul: 0.82, thickness: 0.24,
    sdf: (x, y, z) => {
      const [u, v, w] = rotY(x, y, z, -FRONT);
      const stem = sdCylinderY(u, v + 0.179, w, 0.026, 0.075);
      return opUnion(starSDF(u, v, w), stem);
    },
    shade: (x, y, z, nx, ny, nz) => {
      const light = clamp(0.46 + 0.52 * ny - 0.29 * nx + 0.30 * nz, 0, 1);
      const color = mixRGB(topper[0], topper[1], light);
      const glint = 0.68 * smoothstep(0.64, 0.99, light);
      return {
        ...material(mixRGB(color, topper[2], glint), 24, 0.2),
        emissive: 0.35,
        animTag: 6,
        animPhase: 0,
      };
    },
  });
}

export function treeShadowSDF(x, y, z) {
  const localX = x - TREE_X, localZ = z - TREE_Z;
  const trunk = sdCylinderY(localX, y - 0.36, localZ, 0.24, 0.36);
  const canopy = sdCappedConeY(localX, y - 2.09, localZ, 1.50, 1.42, 0.16);
  return opUnion(trunk, canopy);
}
