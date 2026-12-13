import { spray, applySpray } from "./blood.js";
export const key = (x, z) => x + "," + z,
  pair = (k) => k.split(",").map(Number),
  C = (g) => Math.floor(g / 12);
export const surfaces = [
    "road",
    "water",
    "ruins",
    "candles",
    "grate",
    "stain",
    "flowers",
    "graveyard",
  ],
  layers = ["core", "forest", ...surfaces];
export const kinds = {
  signpost: "路标",
  enemy: "敌军旗帜",
  chest: "宝箱",
  npc: "引路灵灯",
  spawn: "玩家出生点",
  waypoint: "传送碑",
};
export const objects = {
  campfire: "篝火营地",
  portal: "拱廊",
  focal: "火盆",
  arch: "栅门",
  wall: "石墙",
  banner: "旗墙",
  altar: "祭桌",
  pillar: "石柱",
};
export function blank() {
  return {
    version: 3,
    cellSize: 0.5,
    seed: 2026,
    ...Object.fromEntries(layers.map((k) => [k, new Set()])),
    landmarks: [],
    hiddenDecor: new Set(),
    blood: new Map(),
    pins: [],
  };
}
export function serializeMapData(d) {
  return JSON.stringify({
    ...d,
    hiddenDecor: Array.from(d.hiddenDecor),
    blood: Array.from(d.blood),
    ...Object.fromEntries(layers.map((k) => [k, Array.from(d[k], pair)])),
  });
}
export function deserializeMapData(raw) {
  let j = JSON.parse(raw),
    d = blank(),
    valid = (...p) =>
      p.every(
        (v) =>
          Number.isSafeInteger(v) &&
          Math.abs(v) < Number.MAX_SAFE_INTEGER - 100,
      );
  if (
    !Array.isArray(j.core) ||
    j.version > 3 ||
    (j.cellSize && j.cellSize !== 0.5)
  )
    throw Error("需要 v3 地图文件");
  if (valid(j.seed)) d.seed = j.seed;
  const legacyForest =
    Array.isArray(j.campfires) &&
    !j.landmarks &&
    ("flowers" in j || "graveyard" in j);
  if (legacyForest || j.theme === "forest") d.theme = "forest";
  for (const token of j.hiddenDecor ?? [])
    if (typeof token === "string") d.hiddenDecor.add(token);
  for (let k of layers)
    for (let p of j[k] ??
      j[{ ruins: "biomeA", candles: "biomeB", grate: "biomeC" }[k]] ??
      []) {
      if (!Array.isArray(p) || !valid(p[0], p[1])) throw Error("坐标无效");
      let q = key(...p);
      if (k === "core" || d.core.has(q)) d[k].add(q);
    }
  if (!Array.isArray(j.forest) && d.theme === "forest")
    d.forest = new Set(d.core);
  for (const [k, mask] of j.blood ?? []) {
    if (
      d.stain.has(k) &&
      typeof mask === "string" &&
      /^[A-Za-z0-9+/]{171}=$/.test(mask)
    )
      d.blood.set(k, mask);
  }
  for (let { x, z, kind = "focal", rot = 0 } of j.landmarks ??
    j.campfires ??
    []) {
    if (legacyForest) {
      kind = "campfire";
      x = Math.floor(x * 2);
      z = Math.floor(z * 2);
    }
    if (!valid(x, z, rot) || !Object.hasOwn(objects, kind))
      throw Error("地标无效");
    d.landmarks.push({ x, z, kind, rot });
  }
  for (let { x, z, kind, title, note, id } of j.pins ?? []) {
    if (legacyForest) {
      x = Math.floor(x * 2);
      z = Math.floor(z * 2);
    }
    if (!valid(x, z) || !Object.hasOwn(kinds, kind)) throw Error("批注无效");
    d.pins.push({
      x,
      z,
      kind,
      title: String(title ?? ""),
      note: String(note ?? ""),
      id: String(id ?? d.pins.length),
    });
  }
  return d;
}
export function dungeon() {
  const d = blank();
  for (let x = -21; x <= 14; x++)
    for (let z = -14; z <= 14; z++) {
      if ((x < -8 && z < -10) || (x < -9 && z > 9)) continue;
      let k = key(x, z);
      d.core.add(k);
      if (Math.abs(x - 6) <= 2 && Math.abs(z) <= 2) d.grate.add(k);
    }
  applySpray(
    d,
    spray(
      d,
      [
        [-3.7, -2.4],
        [-1.5, 1.4],
      ],
      2.69,
      432,
    ),
  );
  applySpray(
    d,
    spray(
      d,
      [
        [5, -6.2],
        [4.2, -2.9],
      ],
      2.28,
      875,
    ),
  );
  d.landmarks = [
    ["portal", -20, -2, 1],
    ["arch", 5, -12],
    ["wall", -19, -9],
    ["banner", -14, -9],
    ["banner", -3, -10, 1],
    ["banner", -7, 7, 1],
    ["wall", -7, 2, 1],
    ["wall", -7, 12, 1],
    ["pillar", -7, 0],
    ["wall", -10, -9],
    ["wall", -6, -8, 1],
    ["wall", -6, -12, 1],
    ["wall", -3, -14],
    ["wall", 1, -14],
    ["wall", 5, -14],
    ["wall", 9, -14],
    ["wall", 12, -12],
    ["pillar", 12, -11],
    ["wall", -20, 6, 1],
    ["wall", -18, 9],
    ["wall", -14, 9],
    ["wall", -10, 9],
    ["altar", -4, 7],
    ["pillar", 11, 13],
    ["focal", -3, 2],
    ["focal", 0, -8],
    ["focal", 12, -9],
    ["focal", 12, 10],
  ].map(([kind, x, z, rot = 0]) => ({ kind, x, z, rot }));
  return d;
}
export function sample() {
  let d = blank();
  for (let x = -17; x <= 17; x++)
    for (let z = -14; z <= 14; z++) {
      let k = key(x, z);
      if (
        Math.abs(x) + Math.abs(z) > 26 ||
        (x > 11 && z > 6) ||
        (x < -11 && z < -7)
      )
        continue;
      d.core.add(k);
      if ((x / 6) ** 2 + ((z + Math.sin(x * 0.56)) / 4.9) ** 2 < 1)
        d.water.add(k);
      else if (
        Math.abs(z - 7) < 2 ||
        Math.abs(x - 9) < 2 ||
        Math.abs(z + 9) < 2
      )
        d.road.add(k);
      else if (x < -9 && z > 0 && z < 6) d.ruins.add(k);
      else if (x < -6 && z < -2) d.candles.add(k);
      else if (z > 8 && x > 0 && x <= 6) d.grate.add(k);
    }
  d.landmarks = [
    ["arch", 3, -13],
    ["banner", -15, -3, 1],
    ["focal", -10, 8],
    ["focal", -4, -10],
    ["focal", 10, -10],
    ["focal", 9, 6],
    ["altar", -7, 11],
    ["pillar", -14, 9],
  ].map(([kind, x, z, rot = 0]) => ({ kind, x, z, rot }));
  d.pins = [
    {
      x: -8,
      z: 1,
      id: "a",
      title: "巡守营地",
      note: "巡逻队沿西墙换岗。",
      kind: "enemy",
    },
    {
      x: 12,
      z: -2,
      id: "b",
      title: "密室宝箱",
      note: "铜钥匙藏在祭桌旁。",
      kind: "chest",
    },
  ];
  return d;
}
export const dirs = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
  [1, 1],
  [-1, -1],
  [1, -1],
  [-1, 1],
];
export const bounds = () => [Infinity, Infinity, -Infinity, -Infinity];
export function add(b, x, z) {
  b[0] = Math.min(b[0], x);
  b[1] = Math.min(b[1], z);
  b[2] = Math.max(b[2], x);
  b[3] = Math.max(b[3], z);
  return b;
}
export function each([a, b, c, d], pad, fn) {
  for (let x = a - pad; x <= c + pad; x++)
    for (let z = b - pad; z <= d + pad; z++) fn(x, z);
}
export function snapAndFillSmallGaps(set, passes, span, b, allow = () => true) {
  let fills = [];
  while (passes--) {
    let todo = [];
    each(b, span, (x, z) => {
      if (set.has(key(x, z)) || !allow(x, z)) return;
      let n = 0,
        card = 0,
        bridge = false,
        last = 0;
      for (let i = 0; i < 8; i++) {
        let [u, v] = dirs[i],
          k = 1;
        while (k <= span && !set.has(key(x + k * u, z + k * v))) k++;
        if (k === 1) {
          n++;
          if (i < 4) card++;
        }
        if (i % 2 === 1 && last + k <= span + 1) bridge = true;
        last = k;
      }
      if (n >= 5 || card >= 3 || bridge) todo.push(key(x, z));
    });
    for (let k of todo) {
      set.add(k);
      fills.push(k);
    }
  }
  return fills;
}
export function autoRoad(d) {
  let dist = new Map(),
    q = [],
    walk = (k) => d.core.has(k) && !d.water.has(k);
  for (let k of d.core) {
    if (!walk(k)) continue;
    let [x, z] = pair(k);
    if (dirs.some(([u, v]) => !walk(key(x + u, z + v)))) {
      dist.set(k, 1);
      q.push(k);
    }
  }
  d.road.clear();
  for (let k of q) {
    let [x, z] = pair(k);
    for (let [u, v] of dirs.slice(0, 4)) {
      let t = key(x + u, z + v);
      if (walk(t) && !dist.has(t)) {
        dist.set(t, dist.get(k) + 1);
        q.push(t);
      }
    }
  }
  for (let [k, n] of dist) {
    let [x, z] = pair(k),
      a = dirs.map(([u, v]) => key(x + u, z + v));
    if (a.filter((t) => dist.get(t) > n).length <= 1)
      for (let t of [k, ...a.slice(0, 4)])
        if (walk(t) && !surfaces.slice(2).some((s) => d[s].has(t)))
          d.road.add(t);
  }
}
export function hash(x, z, s = 0) {
  let n =
    Math.imul(x, 73856093) ^ Math.imul(z, 19349663) ^ Math.imul(s, 83492791);
  n = Math.imul(n ^ (n >>> 16), 0x45d9f3b);
  n = Math.imul(n ^ (n >>> 16), 0x45d9f3b);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}
const smooth = (t) => t * t * (3 - 2 * t),
  mix = (a, b, t) => a + (b - a) * t;
export function fbm(x, z, s) {
  let f = 0;
  for (let m of [4, 2, 1]) {
    let a = Math.floor(x),
      b = Math.floor(z),
      u = smooth(x - a),
      v = smooth(z - b);
    f +=
      m *
      mix(
        mix(hash(a, b, s), hash(a + 1, b, s), u),
        mix(hash(a, b + 1, s), hash(a + 1, b + 1, s), u),
        v,
      );
    x *= 2.04;
    z *= 2.04;
  }
  return f / 7;
}
// A single exterior ring includes diagonal neighbours to close convex corners.
// A changed core cell influences one ring of occupancy and two rings of wall joins.
export function solve(d, cache, b, mark) {
  each(b, 1, (x, z) => {
    const k = key(x, z),
      before = cache.get(k);
    if (d.forest?.has(k)) cache.delete(k);
    else if (d.core.has(k)) cache.set(k, 0);
    else if (
      dirs.some(([dx, dz]) => {
        const n = key(x + dx, z + dz);
        return d.core.has(n) && !d.forest?.has(n);
      })
    )
      cache.set(k, 1);
    else cache.delete(k);
    if (before !== cache.get(k)) mark(x, z, 1);
  });
}

// Each wall cell belongs to a single chunk, including at turns and T-junctions.
export function wallRuns(cache, cx, cz, seed) {
  const runs = [],
    taken = new Set();
  const X = cx * 12,
    Z = cz * 12;
  function part(x, z) {
    if (cache.get(key(x, z)) !== 1) return;
    const sides = dirs
      .slice(0, 4)
      .map(([a, b]) => cache.get(key(x + a, z + b)) === 0);
    const dx = Number(sides[1]) - Number(sides[0]),
      dz = Number(sides[3]) - Number(sides[2]);
    const vertical = !!dx,
      along = vertical ? z : x;
    if (sides.filter(Boolean).length !== 1 || (along + (seed % 9)) % 9 === 0) {
      // On isolated corner cells use the diagonal towards the closest floor.
      let nx = dx,
        nz = dz;
      if (!dx && !dz)
        for (const [a, b] of dirs.slice(4))
          if (cache.get(key(x + a, z + b)) === 0) {
            nx -= a;
            nz -= b;
          }
      return { pier: true, nx, nz };
    }
    return { pier: false, nx: dx, nz: dz };
  }
  each([X, Z, X + 11, Z + 11], 0, (x, z) => {
    if (taken.has(key(x, z))) return;
    const cell = part(x, z);
    if (!cell) return;
    const { nx, nz, pier } = cell,
      ax = nx ? 0 : 1,
      az = nx ? 1 : 0;
    let length = 1;
    if (!pier)
      while (true) {
        const u = x + ax * length,
          v = z + az * length;
        if (u >= X + 12 || v >= Z + 12) break;
        const n = part(u, v);
        if (!n || n.pier || nx !== n.nx || nz !== n.nz) break;
        taken.add(key(u, v));
        length++;
      }
    runs.push({ x, z, ax, az, nx, nz, pier, length });
  });
  return runs;
}

// Even-sized squares are centred on a grid intersection.
// All block sizes share the lower edge of cell zero, including at negative coordinates.
export function brushCenter(value, side = 1) {
  return Math.floor((value + 0.5) / side) * side + (side - 1) / 2;
}
export function squareLine(x, z, side) {
  const origin = [brushCenter(x, side), brushCenter(z, side)];
  let axis = null;
  return {
    origin,
    end(u, v) {
      const to = [brushCenter(u, side), brushCenter(v, side)];
      if (axis === null) {
        const major = Math.abs(u - x) >= Math.abs(v - z) ? 0 : 1;
        if (to[major] === origin[major]) return origin;
        axis = major;
      }
      to[1 - axis] = origin[1 - axis];
      return to;
    },
    blocks(end, visit) {
      const dx = end[0] - origin[0],
        dz = end[1] - origin[1];
      const count = (Math.abs(dx) + Math.abs(dz)) / side;
      for (let i = 0; i <= count; i++)
        visit(
          origin[0] + i * side * Math.sign(dx),
          origin[1] + i * side * Math.sign(dz),
        );
    },
  };
}
export function brushCells(x, z, radius, side, organic, seed, visit) {
  const extent = side ? (side - 1) / 2 : radius;
  each([x, z, x, z], extent, (u, v) => {
    if (!side) {
      const variation =
        organic && radius > 1 ? 0.78 + 0.48 * hash(u, v, seed) : 1;
      if ((x - u) ** 2 + (z - v) ** 2 > radius ** 2 * variation) return;
    }
    visit(u, v);
  });
}

// Rank potential sconces on unobstructed straight wall spans in world space.
// A local maximum rule keeps the result stable across neighbouring chunks.
export const torchSpacing = 24;
export function torchSites(d, cache, decor = edgeSites(d, cache)) {
  const candidates = new Map();
  let wallLength = 0;
  function consider(x, z, nx, nz, manual = false) {
    const lampX = x - nx,
      lampZ = z - nz;
    if (
      decor.some(
        (o) =>
          Math.hypot(o.u - lampX, o.v - lampZ) <
          (o.kind === "focal" ? 11 : o.kind === "altar" ? 8 : 7),
      )
    )
      return;
    if (
      !d.core.has(key(lampX, lampZ)) ||
      d.forest?.has(key(lampX, lampZ)) ||
      d.water.has(key(lampX, lampZ))
    )
      return;
    for (const item of d.landmarks) {
      if (manual && item.x === x && item.z === z) continue;
      const spacing = {
        focal: 8,
        portal: 7,
        arch: 7,
        altar: 5,
        banner: 4,
        wall: 3,
        pillar: 3,
      }[item.kind];
      if (Math.hypot(item.x - lampX, item.z - lampZ) < spacing) return;
    }
    for (let a = -4; a <= 4; a++)
      for (let b = -4; b <= 4; b++) {
        const p = key(lampX + a, lampZ + b);
        if (d.candles.has(p) || d.grate.has(p)) return;
      }
    candidates.set(key(x, z), {
      x,
      z,
      nx,
      nz,
      manual,
      rank: hash(x, z, d.seed + 33),
    });
  }
  for (const [keyString, cost] of cache) {
    if (!cost) continue;
    const [x, z] = pair(keyString);
    for (const [nx, nz] of dirs.slice(0, 4)) {
      if (cache.get(key(x - nx, z - nz)) !== 0) continue;
      if (
        ![-1, 1].every(
          (offset) =>
            cache.get(key(x + nz * offset, z + nx * offset)) === 1 &&
            cache.get(key(x - nx + nz * offset, z - nz + nx * offset)) === 0,
        )
      )
        continue;
      wallLength++;
      consider(x, z, nx, nz);
      break;
    }
  }
  for (const { x, z, kind, rot } of d.landmarks)
    if (kind === "wall") {
      wallLength += 4;
      const [nx, nz] = [
        [0, -1],
        [-1, 0],
        [0, 1],
        [1, 0],
      ][((rot % 4) + 4) % 4];
      consider(x, z, nx, nz, true);
    }
  const bins = new Map(),
    bin = (v) => Math.floor(v / torchSpacing);
  for (const o of candidates.values()) {
    const id = key(bin(o.x), bin(o.z));
    if (!bins.has(id)) bins.set(id, []);
    bins.get(id).push(o);
  }
  const ranked = Array.from(candidates.values()).filter((o) => {
    for (let x = bin(o.x) - 1; x <= bin(o.x) + 1; x++)
      for (let z = bin(o.z) - 1; z <= bin(o.z) + 1; z++) {
        for (const other of bins.get(key(x, z)) || []) {
          if (
            (other.rank > o.rank ||
              (other.rank === o.rank &&
                (other.x > o.x || (other.x === o.x && other.z > o.z)))) &&
            Math.hypot(o.x - other.x, o.z - other.z) < torchSpacing
          )
            return false;
        }
      }
    return true;
  });
  const budget = Math.round(wallLength / 100);
  return ranked
    .sort((a, b) => b.rank - a.rank || a.x - b.x || a.z - b.z)
    .slice(0, budget);
}

export const decorId = (o) =>
  [o.kind || "torch", o.x, o.z, o.nx, o.nz].join(",");
// Rank straight wall locations independently of the order chunks were edited.
// Coordinates identify the wall cell and its outward normal. Floor props sit
// two cells inward so their feet and the table legs remain on the flagstones.
export function edgeSites(d, cache) {
  const spans = [],
    blocked = new Set(),
    backing = new Map(),
    obstacles = new Set();
  for (const o of [...d.landmarks, ...d.pins]) {
    const turn = o.rot % 2;
    const [w, h] = {
      wall: [2, 1],
      banner: [3, 1],
      portal: [6, 5],
      arch: [6, 3],
      altar: [2, 5],
    }[o.kind] || [1, 1];
    for (let i = -w; i <= w; i++)
      for (let j = -h; j <= h; j++) {
        const k = key(o.x + (turn ? j : i), o.z + (turn ? i : j));
        blocked.add(k);
        if (o.kind !== "wall") obstacles.add(k);
        if (o.kind === "wall" && j === 0) backing.set(k, turn ? 1 : 0);
      }
  }
  for (const [id, value] of cache) {
    if (value !== 1) continue;
    const [x, z] = pair(id);
    for (const [nx, nz] of dirs.slice(0, 4)) {
      if (cache.get(key(x - nx, z - nz)) !== 0) continue;
      if (
        ![-1, 1].every(
          (i) =>
            cache.get(key(x + i * nz, z + i * nx)) === 1 &&
            cache.get(key(x - nx + i * nz, z - nz + i * nx)) === 0,
        )
      )
        continue;
      spans.push({ x, z, nx, nz });
    }
  }
  const out = [];
  const order = (a, b) =>
    b.rank - a.rank || a.x - b.x || a.z - b.z || a.nx - b.nx || a.nz - b.nz;
  function pickSites(kind, limit, spacing, seed) {
    const flags = kind === "flag",
      tables = kind === "altar";
    if (!limit) return;
    const options = [];
    for (const s of spans)
      for (const inset of tables ? [0, 1] : [0]) {
        const { x, z, nx, nz } = s;
        const k = key(x - nx, z - nz);
        const mount = flags && backing.get(k) === Math.abs(nx);
        if (mount && nx + nz > 0) continue;
        const depth = flags ? (mount ? 2 : 1) : 2 + inset;
        const u = x - depth * nx,
          v = z - depth * nz;
        let ok = true;
        const half = tables ? 2 : 1;
        for (let i = -half; ok && i <= half; i++) {
          if (Math.abs(i) <= 1 && cache.get(key(x + i * nz, z + i * nx)) !== 1)
            ok = false;
          if (
            mount &&
            backing.get(key(x - nx + i * nz, z - nz + i * nx)) !== Math.abs(nx)
          )
            ok = false;
          for (let j = flags ? depth : 1 + inset; j <= depth + 1; j++) {
            const p = key(x - nx * j + i * nz, z - nz * j + i * nx);
            if (
              !d.core.has(p) ||
              d.forest?.has(p) ||
              (mount ? obstacles : blocked).has(p) ||
              d.water.has(p) ||
              d.ruins.has(p) ||
              d.candles.has(p) ||
              d.grate.has(p) ||
              (!flags && d.road.has(p))
            )
              ok = false;
          }
        }
        if (!ok) continue;
        if (d.grate.size) {
          for (let a = -3; a <= 3; a++)
            for (let b = -3; b <= 3; b++)
              if (d.grate.has(key(u + a, v + b))) ok = false;
          if (!ok) continue;
        }
        if (
          d.landmarks.some((o) => {
            const dist = Math.hypot(o.x - u, o.z - v);
            if (o.kind === "focal" && kind === "focal") return dist < 9;
            if (o.kind === "altar" && tables) return dist < 13;
            if (o.kind === "banner" && flags) return dist < 6;
            return o.kind !== "wall" && dist < 5;
          })
        )
          continue;
        // Prefer flags on walls visible from the initial cutaway view.
        const rank =
          hash(x, z, d.seed + seed) + (flags && nx + nz < 0 ? 1 : 0) - inset;
        options.push({ ...s, kind, mount, u, v, rank });
      }
    options.sort(order);
    let count = 0;
    for (const s of options) {
      if (
        out.some(
          (o) =>
            Math.hypot(o.u - s.u, o.v - s.v) < (o.kind === kind ? spacing : 9),
        )
      )
        continue;
      out.push(s);
      if (++count >= limit) break;
    }
  }
  // Share a single allowance instead of forcing one of every type into small rooms.
  const budget = Math.max(
    spans.length >= 12 ? 1 : 0,
    Math.round(spans.length / 43),
  );
  const focal = budget ? Math.max(1, Math.round(budget * 0.4)) : 0;
  const altar = Math.round(budget * 0.2);
  pickSites("focal", focal, 24, 91);
  pickSites("altar", altar, 40, 177);
  pickSites("flag", budget - out.length, 23, 314);
  return out;
}

export function mixed() {
  const d = dungeon();
  for (let z = -11; z <= 11; z++) {
    for (
      let x = 14 + Math.round(1.6 * Math.sin(z * 0.68));
      x <= 41 - Math.floor((z * z) / 14);
      x++
    ) {
      const k = key(x, z);
      d.core.add(k);
      d.forest.add(k);
      if ((x - 31) ** 2 + 1.7 * (z + 6) ** 2 < 22) d.water.add(k);
      else if (x < 24 && Math.abs(z - 1.5 * Math.sin(x * 0.45)) < 1.5)
        d.road.add(k);
      else if ((x - 20) ** 2 + (z - 7) ** 2 < 10) d.flowers.add(k);
    }
  }
  d.landmarks.push({ kind: "campfire", x: 28, z: 3, rot: 0 });
  return d;
}

// Nearest opposite terrain, in half-metre cells. Shared across chunk borders.
export function fringe(x, z, has) {
  let best = 13;
  for (let j = -3; j <= 3; j++)
    for (let i = -3; i <= 3; i++) {
      const sq = i * i + j * j;
      if (sq < best && has(key(x + i, z + j))) best = sq;
    }
  return 1 - Math.sqrt(best / 13);
}
