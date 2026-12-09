import {
  clamp, hash3, hexRGB, mixRGB, noise3, opSmoothUnion, opSubtract,
  sdBox, sdEllipsoid, sdRoundBox, sdRoundCone, sdSphere, smoothstep,
} from './sdf.js';

const TAU = 2 * Math.PI;
const OCHRE = hexRGB('#d69244');
const AMBER = hexRGB('#8f4c1a');
const BLACK = hexRGB('#000000');
const SILVER = hexRGB('#9ea3ac');
const LIGHT_FUR = hexRGB('#c8ccd2');
const STRIPE = hexRGB('#25272d');
const PAWS = hexRGB('#d5d8de');
const MUZZLE = hexRGB('#d8dbe0');
const EAR = hexRGB('#8c9098');
const INNER_EAR = hexRGB('#d6928c');
const NOSE = hexRGB('#df8b88');
const SCARF_RED = hexRGB('#c62018');
const CREAM = hexRGB('#efe1c6');

function material([r, g, b], matId, roughness, animTag = 0, animPhase = 0) {
  return { r, g, b, matId, roughness, animTag, animPhase };
}

// Several nearby bake candidates can project to the same surface patch.
function surfaceCells(step) {
  const occupied = new Set();
  const spacing = step * 0.94;
  return (x, y, z) => {
    const key = `${Math.floor(x / spacing)},${Math.floor(y / spacing)},${Math.floor(z / spacing)}`;
    if (occupied.has(key)) return false;
    occupied.add(key);
    return true;
  };
}

function bakeFloor(builder) {
  const radius = 4.75;
  const step = 0.045;
  const rings = Math.ceil(radius / step);
  for (let row = -rings; row <= rings; row++) {
    for (let col = -rings; col <= rings; col++) {
      const x = (col + (row & 1) * 0.5 + (hash3(col, row, 1) - 0.5) * 0.22) * step;
      const dz = (row + (hash3(col, row, 2) - 0.5) * 0.22) * step;
      const r = Math.hypot(x, dz);
      if (r > radius) continue;
      const opacity = 1 - smoothstep(3.2, 4.65, r);
      if (opacity < 0.02) continue;
      const grain = noise3(x * 3.5, 0, dz * 24) - 0.5;
      const tone = clamp(smoothstep(0, 3.4, r) + grain * 0.08, 0, 1);
      const color = mixRGB(mixRGB(OCHRE, AMBER, tone), BLACK, smoothstep(3.4, 4.52, r));
      builder.add({
        x, y: 0, z: dz + 0.12, nx: 0, ny: 1, nz: 0,
        sx: 0.039, sy: 0.039, sz: 0.010, opacity, ...material(color, 1, 0.95),
      });
    }
  }
}

function torso(x, y, z) {
  const shoulder = sdEllipsoid(x + 0.72, y - 0.36, z - 1.16, 0.35, 0.30, 0.32);
  const back = sdEllipsoid(x + 0.28, y - 0.36, z - 1.07, 0.40, 0.32, 0.34);
  const haunch = sdEllipsoid(x + 0.06, y - 0.34, z - 1.40, 0.34, 0.34, 0.33);
  return opSmoothUnion(opSmoothUnion(shoulder, back, 0.17), haunch, 0.17);
}

const TAIL = [
  [-0.05, 0.14, 1.58, 0.14],
  [-0.15, 0.13, 1.77, 0.13],
  [-0.42, 0.13, 1.90, 0.123],
  [-0.69, 0.122, 1.92, 0.112],
  [-0.94, 0.12, 1.84, 0.091],
];

function tail(x, y, z) {
  let distance = 1;
  for (let i = 1; i < TAIL.length; i++) {
    const [ax, ay, az, ar] = TAIL[i - 1];
    const [bx, by, bz, br] = TAIL[i];
    distance = opSmoothUnion(distance, sdRoundCone(x, y, z, ax, ay, az, bx, by, bz, ar, br), 0.032);
  }
  return distance;
}

const HEAD_X = -1.04;
const HEAD_Z = 1.58;
const FACE_X = 0.5432512782;
const FACE_Z = 0.8395701572;

function headLocal(x, y, z) {
  const dx = x - HEAD_X;
  const dz = z - HEAD_Z;
  const forward = dx * FACE_X + dz * FACE_Z;
  const dy = y - 0.34;
  return [dx * FACE_Z - dz * FACE_X, dy + 0.05 * forward, forward - 0.05 * dy];
}

// The ears taper in both width and thickness. A shallow ellipsoid cuts the pink pocket.
function earProfile(u, v, w) {
  const height = v - 0.144;
  const across = u - 0.178 - 0.32 * height;
  const depth = w + 0.055 - 0.16 * height;
  return Math.max(
    (Math.abs(across) + 0.46 * height - 0.105) * 0.84,
    (Math.abs(depth) + 0.24 * height - 0.057) * 0.95,
    -height - 0.016,
  ) - 0.012;
}

function earPocket(u, v, w) {
  return sdEllipsoid(u - 0.201 - 0.27 * (v - 0.23), v - 0.237, w - 0.013, 0.059, 0.090, 0.035);
}

function skull(u, v, w) {
  return sdEllipsoid(u, v, w, 0.274, 0.225, 0.247);
}

function cheeks(u, v, w) {
  return sdEllipsoid(Math.abs(u) - 0.071, v + 0.069, w - 0.169, 0.139, 0.104, 0.119);
}

function head(x, y, z) {
  const [u, v, w] = headLocal(x, y, z);
  const ear = opSubtract(earProfile(Math.abs(u), v, w), earPocket(Math.abs(u), v, w));
  return opSmoothUnion(opSmoothUnion(skull(u, v, w), cheeks(u, v, w), 0.045), ear, 0.036);
}

function paws(x, y, z) {
  const [u, , w] = headLocal(x, y, z);
  return sdEllipsoid(Math.abs(u + 0.014) - 0.118, y - 0.105, w - 0.155, 0.111, 0.105, 0.146);
}

// The collar's ring lies across the tilted neck, between the head and shoulder.
function collar(x, y, z) {
  const dx = x + 0.82;
  const dy = y - 0.36;
  const dz = z - 1.38;
  const across = 0.76 * dx + 0.65 * dz;
  const along = 0.65 * dx - 0.76 * dz;
  const ring = (Math.sqrt((across / 0.273) ** 2 + (dy / 0.241) ** 2) - 1) * 0.241;
  return Math.hypot(ring, along - 0.12 * dy) - 0.059;
}

function scarfTongue(x, y, z) {
  const across = x + 0.674 - 0.30 * (y - 0.26);
  const front = z - 1.642 + 0.36 * (y - 0.26);
  const fabric = sdRoundBox(across, y - 0.257, front, 0.106, 0.117, 0.032, 0.016);
  const strand = clamp(Math.round(across / 0.034), -2, 2);
  const tip = 0.064 + (Math.abs(strand) % 2) * 0.014;
  const fringe = sdRoundCone(across - strand * 0.034, y, front,
    0, 0.153, 0, 0, tip, 0.014, 0.012, 0.009);
  return Math.min(fabric, fringe);
}

function scarf(x, y, z) {
  return opSmoothUnion(collar(x, y, z), scarfTongue(x, y, z), 0.026);
}

function furColor(x, y, z) {
  return mixRGB(SILVER, LIGHT_FUR, 0.25 + 0.56 * noise3(x * 44, y * 42, z * 47));
}

function headColor(x, y, z) {
  const [u, v, w] = headLocal(x, y, z);
  const side = Math.abs(u);
  if (v > 0.155 && earProfile(side, v, w) < 0.02 && skull(u, v, w) > 0.005) {
    return mixRGB(EAR, INNER_EAR, smoothstep(-0.03, -0.002, -earPocket(side, v, w)) *
      smoothstep(0.177, 0.205, v) * smoothstep(-0.035, -0.009, w));
  }

  const fur = furColor(x, y, z);
  if (w < 0.09) return fur;
  const eye = (side - 0.119) / 0.071;
  const eyeCurve = 0.032 + 0.050 * eye * eye + 0.008 * eye;
  if (Math.abs(eye) < 1 && Math.abs(v - eyeCurve) < 0.013 * (1 - 0.64 * eye * eye)) {
    return STRIPE;
  }

  const noseWidth = 0.032 * clamp((v + 0.070) / 0.030, 0, 1);
  if (w > 0.22 && v > -0.070 && v < -0.031 && side < noseWidth) return NOSE;
  const lip = -0.094 + 5.8 * (side - 0.030) ** 2;
  if (w > 0.22 && ((side < 0.007 && v < -0.064 && v > -0.091) ||
      (side < 0.060 && Math.abs(v - lip) < 0.006))) return STRIPE;

  if (v > 0.10 && Math.abs(side - 0.43 * (v - 0.106)) < 0.012) {
    return mixRGB(fur, STRIPE, 0.52);
  }
  return mixRGB(fur, MUZZLE, smoothstep(0.038, -0.060, v) * smoothstep(0.12, 0.237, w));
}

function torsoColor(x, y, z) {
  const angle = Math.atan2(z - 1.35, x + 0.55);
  const spiral = Math.cos(9 * angle + 5 * y + 0.9 * Math.sin(2 * angle - 7 * y));
  return mixRGB(furColor(x, y, z), STRIPE, smoothstep(0.48, 0.73, spiral) * 0.93);
}

function tailColor(x, y, z) {
  const angle = Math.atan2(z - 1.46, x + 0.65);
  const rings = Math.cos(24 * angle + 0.55 * Math.sin(y * 31));
  return mixRGB(furColor(x, y, z), STRIPE, smoothstep(-0.04, 0.36, rings));
}

// Eight-point snowflake with forked arms. Coordinates are measured in pixels.
function snowflake(u, v) {
  const a = Math.abs(u);
  const b = Math.abs(v);
  const major = Math.max(a, b);
  const minor = Math.min(a, b);
  return (minor === 0 && major <= 4) || (major === minor && major <= 2) ||
    (major === 3 && minor === 1);
}

function scarfColor(x, y, z) {
  const onTongue = scarfTongue(x, y, z) < collar(x, y, z);
  const across = 0.76 * (x + 0.82) + 0.65 * (z - 1.38);
  const along = 0.65 * (x + 0.82) - 0.76 * (z - 1.38) - 0.12 * (y - 0.36);
  const u = onTongue ? x + 0.674 - 0.30 * (y - 0.26) : Math.atan2(y - 0.36, across) * 0.25;
  const v = onTongue ? y - 0.257 : along * 1.7;
  const column = Math.round((u - 0.17 * Math.round(u / 0.17)) / 0.012);
  const row = Math.round((Math.abs(v) - 0.071) / 0.011);
  const motif = (!onTongue || y > 0.143) && snowflake(column, row);
  const base = Math.abs(v) < 0.021 || motif ? CREAM : SCARF_RED;
  const knit = 0.92 + 0.08 * Math.cos(TAU * u / 0.020) * Math.cos(TAU * v / 0.024);
  return base.map(channel => channel * knit);
}

function bakeCat(builder) {
  const parts = [
    { sdf: torso, bounds: [-1.13, 0, 0.70, 0.32, 0.71, 1.77], step: 0.019, color: torsoColor, tag: 3 },
    { sdf: head, bounds: [-1.38, 0.11, 1.25, -0.68, 0.76, 1.93], step: 0.0115, color: headColor },
    { sdf: paws, bounds: [-1.27, 0, 1.52, -0.66, 0.22, 1.99], step: 0.016, color: () => PAWS },
    { sdf: tail, bounds: [-1.05, 0, 1.42, 0.10, 0.29, 2.06], step: 0.015, color: tailColor },
    { sdf: scarf, bounds: [-1.14, 0.035, 1.13, -0.46, 0.68, 1.79], step: 0.0115, color: scarfColor, scarf: true },
  ];
  for (const part of parts) {
    const claimCell = surfaceCells(part.step);
    builder.bakeSDF({
      sdf: part.sdf, min: part.bounds.slice(0, 3), max: part.bounds.slice(3),
      step: part.step, splatMul: 0.84, jitter: 0.25, thickness: 0.28,
      shade(x, y, z, nx, ny, nz) {
        if (y < 0.002 || ny < -0.85 ||
            parts.some(other => other !== part && other.sdf(x, y, z) < -0.006) ||
            !claimCell(x, y, z)) return null;
        return material(part.color(x, y, z), part.scarf ? 31 : 30, part.scarf ? 0.94 : 0.88, part.tag);
      },
    });
  }
}

const GIFTS = [
  { x: 0.76, z: 1.30, width: 0.86, height: 0.72, yaw: -0.08,
    paper: '#ebd5b2', ink: '#b88848', ribbon: '#c61d18', highlight: '#e2362a', roughness: 0.35 },
  { x: -1.94, z: 1.18, width: 0.82, height: 0.62, yaw: 0.06,
    paper: '#346b26', ink: '#d4a632', ribbon: '#eab630', highlight: '#ffd65b', roughness: 0.30 },
  { x: -1.42, z: 2.24, width: 0.54, height: 0.46, yaw: 0.10,
    paper: '#b8221c', ink: '#f0e2c8', ribbon: '#eab630', highlight: '#ffd65b', roughness: 0.30 },
  { x: -0.92, z: 0.02, width: 0.78, height: 0.54, yaw: -0.04,
    paper: '#b4201a', ink: '#e4a434', ribbon: '#eab630', highlight: '#ffd65b', roughness: 0.30 },
].map((gift, index) => ({
  ...gift, index, cos: Math.cos(gift.yaw), sin: Math.sin(gift.yaw),
  paper: hexRGB(gift.paper), ink: hexRGB(gift.ink),
  ribbon: hexRGB(gift.ribbon), highlight: hexRGB(gift.highlight),
}));

function giftPaper(x, y, z, half, height, offset = 0) {
  const seam = height - 0.091;
  const base = sdRoundBox(x, y - seam * 0.52, z, half + offset, seam * 0.52 + offset, half + offset, 0.022);
  const lid = sdRoundBox(x, y - height + 0.049, z, half + 0.027 + offset, 0.049 + offset, half + 0.027 + offset, 0.017);
  return Math.min(base, lid);
}

function giftRibbon(x, y, z, half, height) {
  const band = Math.min(Math.abs(x), Math.abs(z)) - half * 0.176;
  return Math.max(giftPaper(x, y, z, half, height, 0.008), band, -y);
}

function giftBow(x, y, z, width) {
  // Rotate and scale the two elliptic loops as a unit around the knot.
  const u = (0.866 * x - 0.50 * z) / width;
  const v = y / width;
  const w = (0.50 * x + 0.866 * z) / width;
  const side = Math.abs(u);
  const rise = v - 0.105 - 0.30 * (side - 0.16);
  const loop = (Math.sqrt(((side - 0.174) / 0.158) ** 2 + (rise / 0.104) ** 2) - 1) * 0.104;
  // An oblong cross-section gives the loop the width of folded ribbon.
  const folded = (Math.sqrt((loop / 0.026) ** 2 + (w / 0.079) ** 2) - 1) * 0.026;
  const knot = sdEllipsoid(u, v - 0.048, w, 0.082, 0.057, 0.084);
  const tailZ = w - 0.133 - 0.22 * u;
  const tailX = side - 0.07 - 0.58 * w;
  const tails = sdRoundBox(tailX, v - 0.032 + 0.09 * w, tailZ, 0.049, 0.016, 0.127, 0.011);
  const notch = sdBox(tailX, v - 0.015, tailZ - 0.132, 0.016, 0.04, 0.023);
  return Math.min(opSmoothUnion(folded, knot, 0.020), opSubtract(tails, notch)) * width;
}

function wrapPattern(index, u, v) {
  if (index === 3) {
    const stripe = (u + v * 0.78) / 0.125;
    return Math.abs(stripe - Math.round(stripe)) < 0.14;
  }
  const spacing = index === 2 ? 0.132 : 0.176;
  const row = Math.round(v / spacing);
  const shift = (row & 1) * spacing / 2;
  const a = Math.round((u - shift - spacing * Math.round((u - shift) / spacing)) / (spacing / 12));
  const b = Math.round((v - row * spacing) / (spacing / 12));
  if (index === 1 && (row & 1) === 0) {
    return (b >= -2 && b <= 3 && Math.abs(a) <= Math.floor((3 - b) / 2)) || (a === 0 && b === -3);
  }
  return index === 0 && (row & 1) === 0
    ? (Math.abs(a) + Math.abs(b) <= 2 || (Math.min(Math.abs(a), Math.abs(b)) === 0 && Math.max(Math.abs(a), Math.abs(b)) <= 4))
    : snowflake(a, b);
}

function bakeGift(builder, gift) {
  const { height, width, cos, sin, index } = gift;
  const half = width / 2;
  const reach = half * (cos + Math.abs(sin)) + 0.06;
  const step = index === 2 ? 0.015 : 0.018;
  const claimCell = surfaceCells(step);
  const sdf = (u, y, v) => Math.min(
    giftPaper(u, y, v, half, height),
    giftRibbon(u, y, v, half, height),
    giftBow(u, y - height, v, width),
  );
  builder.bakeSDF({
    min: [gift.x - reach, 0, gift.z - reach],
    max: [gift.x + reach, height + width * 0.31, gift.z + reach],
    step,
    jitter: 0.22, splatMul: 0.85, thickness: 0.28,
    sdf(x, y, z) {
      const dx = x - gift.x, dz = z - gift.z;
      return sdf(cos * dx - sin * dz, y, sin * dx + cos * dz);
    },
    shade(x, y, z, nx, ny, nz) {
      if (y < 0.003 || ny < -0.85 || !claimCell(x, y, z)) return null;
      const dx = x - gift.x, dz = z - gift.z;
      const u = cos * dx - sin * dz;
      const v = sin * dx + cos * dz;
      const paper = giftPaper(u, y, v, half, height);
      const ribbon = giftRibbon(u, y, v, half, height);
      const bow = giftBow(u, y - height, v, width);
      if (Math.min(ribbon, bow) <= paper) {
        const sheen = clamp(0.18 + 0.48 * ny + 0.26 * (nx - nz), 0, 0.88);
        return material(mixRGB(gift.ribbon, gift.highlight, sheen), 36, gift.roughness);
      }
      const top = ny > 0.72;
      const side = Math.abs(cos * nx - sin * nz) > Math.abs(sin * nx + cos * nz);
      const across = top || !side ? u : v;
      const up = top ? v : y;
      const ink = wrapPattern(index, across, up);
      const seam = Math.abs(y - (height - 0.091)) < 0.012 && !top;
      const color = ink ? gift.ink : gift.paper;
      return material(seam ? color.map(channel => channel * 0.83) : color, 32 + index, 0.82);
    },
  });
}

export function bakeCatGiftsFloor(builder) {
  bakeFloor(builder);
  bakeCat(builder);
  for (const gift of GIFTS) bakeGift(builder, gift);
}

export function catGiftsShadowSDF(x, y, z) {
  const body = sdEllipsoid(x + 0.40, y - 0.34, z - 1.25, 0.73, 0.34, 0.49);
  const head = sdSphere(x - HEAD_X, y - 0.31, z - HEAD_Z, 0.275);
  const tail = sdEllipsoid(x + 0.49, y - 0.12, z - 1.83, 0.53, 0.12, 0.18);
  let distance = Math.min(body, head, tail);
  for (const { x: cx, z: cz, cos, sin, width, height } of GIFTS) {
    const dx = x - cx, dz = z - cz;
    const u = cos * dx - sin * dz;
    const v = sin * dx + cos * dz;
    const half = width / 2;
    distance = Math.min(distance,
      sdBox(u, y - height / 2, v, half, height / 2, half),
      sdBox(u, y - height + 0.049, v, half + 0.027, 0.049, half + 0.027),
      sdEllipsoid(0.866 * u - 0.50 * v, y - height - width * 0.10, 0.50 * u + 0.866 * v,
        width * 0.36, width * 0.19, width * 0.15));
  }
  return distance;
}
