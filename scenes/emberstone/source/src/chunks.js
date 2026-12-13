import { maskSize, unpack } from "./blood.js";
import * as T from "three";
import {
  key,
  pair,
  C,
  wallRuns,
  fringe,
  each,
  solve,
  hash,
  fbm,
  surfaces,
} from "./map.js";
import {
  M,
  group,
  obj as B,
  batch,
  texture,
  ao,
  tones,
  pick,
  rng,
} from "./materials/pixelTextures.js";
import { pillar, wall, arch, flagstone } from "./scene/terrain.js";
import {
  brazier,
  altar,
  grate,
  banner,
  candles,
  debris,
} from "./scene/props.js";
const clamp = (t) => Math.max(0, Math.min(1, t));
function ease(a, b, t) {
  t = clamp((t - a) / (b - a));
  return t * t * (3 - 2 * t);
}
export function field(d, X, Z) {
  const wet = new Uint8Array(18 * 18);
  for (let i = 0; i < 324; i++)
    wet[i] = +d.water.has(key(X + (i % 18) - 3, Z + Math.floor(i / 18) - 3));
  return function (fx, fz) {
    let sum = 0,
      w = 0;
    for (let gz = Math.round(fz) - 2; gz <= Math.round(fz) + 2; gz++)
      for (let gx = Math.round(fx) - 2; gx <= Math.round(fx) + 2; gx++) {
        let d2 = (gx - fx) ** 2 + (gz - fz) ** 2;
        if (d2 > 5.2) continue;
        let a = Math.exp(-d2 * 0.52);
        w += a;
        sum += a * wet[gx - X + 3 + (gz - Z + 3) * 18];
      }
    let v = sum / w;
    return (
      v +
      (fbm(fx * 0.46, fz * 0.46, 2026) - 0.5) * 0.113 * Math.sin(v * Math.PI)
    );
  };
}
export const height = (v) =>
  -0.44 * ease(0.06, 0.48, v) - 0.46 * ease(0.36, 0.88, v);
function geometry(pos, uv, col) {
  let g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  if (uv) g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  if (col) g.setAttribute("color", new T.Float32BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}
const water = new T.MeshStandardMaterial({
  vertexColors: true,
  transparent: true,
  opacity: 0.86,
  depthWrite: false,
  roughness: 0.24,
  emissive: 0x0c2428,
  side: T.DoubleSide,
});
// Each tile samples a fragment of the same free-form world-space splatter.
export function bloodLayer(g, patches, preview = false) {
  if (!patches.length) return;
  const cols = Math.ceil(Math.sqrt(patches.length)),
    steps = maskSize,
    n = steps * cols;
  const pos = [],
    uv = [];
  const map = texture(n, (ctx) => {
    const bitmap = ctx.createImageData(n, n),
      data = bitmap.data;
    for (const [i, { x, z, tile, mask }] of patches.entries()) {
      if (!mask) continue;
      const u = i % cols,
        v = Math.floor(i / cols);
      for (let bit = 0; bit < steps * steps; bit++) {
        if (!(mask[bit >> 3] & (1 << (bit & 7)))) continue;
        const row = bit >> 5,
          col = bit & 31,
          offset = ((v * steps + row) * n + u * steps + col) * 4;
        const a = x * steps + col,
          b = z * steps + row;
        const deep = preview ? 0 : fbm(a * 0.045, b * 0.045, 212);
        // Preserve a muted mortar line, without clipping the fluid at tile borders.
        const grout =
          Math.min(col, row, steps - col - 1, steps - row - 1) === 0;
        const tint = preview
          ? 1.45
          : (1.28 - 0.82 * deep + hash(a, b, 99) * 0.19) * (grout ? 0.78 : 1);
        data[offset] = Math.round(100 * tint);
        data[offset + 1] = Math.round(15 * tint);
        data[offset + 2] = Math.round(11 * tint);
        data[offset + 3] = 255;
      }
      const y = tile ? tile.position.y + 0.087 : 0.026;
      for (const [a, b] of [
        [0, 0],
        [0, 1],
        [1, 1],
        [0, 0],
        [1, 1],
        [1, 0],
      ]) {
        const xx = (a - 0.5) * 0.5,
          zz = (b - 0.5) * 0.5;
        pos.push(x * 0.5 + xx, y, z * 0.5 + zz);
        uv.push((u + a) / cols, 1 - (v + b) / cols);
      }
    }
    ctx.putImageData(bitmap, 0, 0);
  });
  const mat = preview
    ? new T.MeshBasicMaterial({
        map,
        alphaTest: 0.45,
        depthWrite: false,
        transparent: true,
        opacity: 0.89,
      })
    : new T.MeshStandardMaterial({ map, alphaTest: 0.45, roughness: 0.48 });
  const mesh = new T.Mesh(geometry(pos, uv), mat);
  mesh.name = "血迹";
  mesh.userData.chunkMaterial = true;
  mesh.receiveShadow = !preview;
  g.add(mesh);
}
export function chunk(d, cache, cx, cz) {
  const X = cx * 12,
    Z = cz * 12,
    f = field(d, X, Z),
    g = group(),
    pos = [],
    uv = [],
    liq = [],
    colors = [],
    patches = [],
    tiles = [];

  const shallow = new T.Color(0x88ccc0),
    deep = new T.Color(0x194867);
  // Sample priorities are stable across chunk borders.
  // Prioritise the middle of painted grates over their edge cells.
  const scores = new Map();
  function score(x, z, k) {
    if (k === "grate" && scores.has(key(x, z))) return scores.get(key(x, z));
    let score = hash(x, z, 2026);
    if (k === "grate")
      each([x, z, x, z], 2, (a, b) => {
        if (d.grate.has(key(a, b))) score++;
      });
    if (k === "grate") scores.set(key(x, z), score);
    return score;
  }
  function sparse(x, z, k, sz) {
    let rank = score(x, z, k);
    for (let i = -sz; i <= sz; i++)
      for (let j = -sz; j <= sz; j++) {
        let t = key(x + i, z + j);
        if (
          i * i + j * j <= sz * sz &&
          d[k].has(t) &&
          score(x + i, z + j, k) > rank
        )
          return false;
      }
    return true;
  }
  // Resolve each hearth in a halo so every intersecting chunk cuts the same hole.
  const holes = new Map();
  if (d.grate.size)
    each([X, Z, X + 11, Z + 11], 2, (x, z) => {
      if (!d.grate.has(key(x, z)) || !sparse(x, z, "grate", 5)) return;
      let radius = 0;
      for (let i = 1; i <= 2; i++) {
        let full = true;
        each([x, z, x, z], i, (a, b) => {
          if (!d.grate.has(key(a, b))) full = false;
        });
        if (!full) break;
        radius = i;
      }
      each([x, z, x, z], radius, (a, b) =>
        holes.set(key(a, b), [x, z, radius]),
      );
    });
  each([X, Z, X + 11, Z + 11], 0, (x, z) => {
    let k = key(x, z),
      c = cache.get(k);
    if (c === undefined) return;
    let a = x * 0.5,
      b = z * 0.5,
      s = surfaces.find((v) => d[v].has(k));
    if (holes.has(k)) {
      const [u, v, radius] = holes.get(k);
      if (u === x && v === z) {
        const h = group(g, a, 0, b);
        h.scale.setScalar((2 * radius + 1) / 5);
        grate(h, 0, 0);
      }
      return;
    }
    let p = [
      [-0.5, -0.5],
      [-0.5, 0.5],
      [0.5, 0.5],
      [0.5, -0.5],
      [0, 0],
    ].map(([u, v]) => [x + u, z + v, f(x + u, z + v)]);
    let high = Math.max(...p.map((t) => t[2]));
    tiles.push([x, z, high]);
    // Dry tiles sit above a recessed mortar bed. At the shoreline the same
    // height function is shared by the shore triangles and the mortar.
    const r = rng((hash(x, z, 3821) * 4294967296) | 0);
    if (!c && high <= 0.135) {
      const tile = flagstone(
        g,
        a,
        b,
        r,
        s === "stain" ? null : s,
        !holes.has(key(x - 1, z)) &&
          !holes.has(key(x + 1, z)) &&
          !holes.has(key(x, z - 1)) &&
          !holes.has(key(x, z + 1)),
      );
      if (d.forest.size && (!s || s === "road" || s === "ruins")) {
        const moss = fringe(x, z, (n) => d.forest.has(n) && !d.water.has(n));
        if (moss > 0) {
          const wear = moss * (0.45 + r());
          tile.scale.x *= 1 - wear * 0.14;
          tile.scale.z *= 1 - wear * 0.12;
          tile.rotation.y += (r() - 0.5) * wear * 0.22;
          if (r() < wear)
            tile.userData.color = pick(
              r,
              [0x776b54, 0x696849, 0x615844, 0x53583e],
            );
          for (let i = 0; i < Math.floor(wear * 6); i++) {
            const t = 0.04 + r() * 0.12;
            B(
              g,
              a + r() * 0.48 - 0.24,
              0.008,
              b + r() * 0.48 - 0.24,
              t,
              0.016,
              t * 0.65,
              pick(r, [0x48532b, 0x616331, 0x747144, 0x867358]),
              M.rock,
              "rock",
              r() * 6,
            );
          }
        }
      }
      if (d.stain.has(k))
        patches.push({ x, z, tile, mask: unpack(d.blood.get(k)) });
      const edge =
        cache.get(key(x - 1, z)) === 1 ||
        cache.get(key(x + 1, z)) === 1 ||
        cache.get(key(x, z - 1)) === 1 ||
        cache.get(key(x, z + 1)) === 1;
      if (!s || s === "ruins" || s === "stain") {
        const amount = edge ? 3 : r() < 0.4 ? 1 : 0;
        for (let j = 0; j < amount; j++) {
          const t = 0.024 + (edge ? 0.117 : 0.064) * r();
          B(
            g,
            a + r() * 0.35 - 0.175,
            t * 0.21,
            b + r() * 0.35 - 0.175,
            t,
            t * 0.59,
            t * (0.9 + r() * 0.6),
            pick(r, tones),
            M.rock,
            "rock",
            r() * 6,
          );
        }
      }
    }
    if (!c && high > 0.135 && high < 0.48) {
      for (let j = 0; j < 5; j++) {
        const u = x + r() * 0.42 - 0.21,
          v = z + r() * 0.42 - 0.21,
          w = f(u, v);
        if (w > 0.2) continue;
        const t = 0.05 + r() * 0.134;
        B(
          g,
          u / 2,
          height(w) - 0.021,
          v / 2,
          t,
          t * 0.8,
          t * 0.9,
          pick(r, tones),
          M.rock,
          "rock",
          r() * 6,
        );
      }
    }
    function vert(i, y) {
      let [u, v, w] = p[i];
      pos.push(
        u / 2,
        y ?? height(w) - 0.033 * (1 - ease(0.06, 0.23, w)),
        v / 2,
      );
      uv.push((u - X + 0.5) / 12, 1 - (v - Z + 0.5) / 12);
    }
    for (let i of high > 0.05
      ? [0, 1, 4, 1, 2, 4, 2, 3, 4, 3, 0, 4]
      : [0, 1, 2, 0, 2, 3]) {
      vert(i);
      if (high > 0.14) {
        let [u, v, w] = p[i],
          h = height(w);
        liq.push(u * 0.5, -0.36, v * 0.5);
        colors.push(
          ...shallow
            .clone()
            .lerp(
              deep,
              clamp((-0.36 - h) / 0.42) * (0.88 + hash(u * 2, v * 2) * 0.12),
            )
            .toArray(),
        );
      }
    }
    if (!c) {
      if (high < 0.22) {
        if (s === "ruins" && sparse(x, z, s, 3)) {
          pillar(g, a, b, 0.46 + r() * 1.48, 0.69);
          debris(g, a, b, r);
        }
        if (s === "candles" && sparse(x, z, s, 2)) {
          candles(g, a, b);
          debris(g, a, b, r, 6);
        }
      }
      return;
    }
  });
  if (!tiles.length) return g.children.length ? batch(g) : null;
  bloodLayer(g, patches);
  const tex = texture(72, (ctx) => {
    for (let [x, z, high] of tiles) {
      const base = high > 0.135 ? [87, 77, 67] : [51, 42, 37];
      for (let j = 0; j < 6; j++)
        for (let i = 0; i < 6; i++) {
          let w = high > 0.001 ? f(x + (i - 2.5) / 6, z + (j - 2.5) / 6) : 0;
          let color =
            w > 0.65
              ? [34, 43, 43]
              : w > 0.36
                ? [68, 62, 53]
                : w > 0.22
                  ? [98, 86, 72]
                  : w > 0.06
                    ? [78, 80, 68]
                    : base;
          let v =
            0.81 + hash(x, z, 4) * 0.25 + hash(x * 6 + i, z * 6 + j) * 0.22;
          ctx.fillStyle =
            "rgb(" + color.map((a) => Math.floor(a * v)).join(",") + ")";
          ctx.fillRect((x - X) * 6 + i, (z - Z) * 6 + j, 1, 1);
        }
    }
  });
  let ground = new T.MeshStandardMaterial({
    map: tex,
    side: T.DoubleSide,
    roughness: M.tile.roughness,
  });
  let land = new T.Mesh(geometry(pos, uv), ground);
  land.userData.chunkMaterial = true;
  land.receiveShadow = true;
  g.add(land);
  if (liq.length) g.add(new T.Mesh(geometry(liq, null, colors), water));
  g.name = "chunk " + cx + "," + cz;
  batch(g);
  buildPerimeter(g, cache, cx, cz, d.seed);
  return g;
}
// The plinth and lower courses stay visible when cutting the front away.
function buildPerimeter(g, cache, cx, cz, seed) {
  const runs = wallRuns(cache, cx, cz, seed);
  if (!runs.length) return;
  const base = group(g),
    tops = new Map();
  base.name = "墙基";
  for (let { x, z, ax, az, nx, nz, pier, length } of runs) {
    const a = (x + (ax * (length - 1)) / 2) * 0.5,
      b = (z + (az * (length - 1)) / 2) * 0.5;
    const angle = az ? Math.PI / 2 : 0,
      w = length * 0.5,
      depth = pier ? 0.61 : 0.495;
    const id = key(nx, nz);
    if (!tops.has(id)) {
      const h = group(g);
      h.userData.facing = [nx, nz];
      h.name = "外围石墙 " + id;
      tops.set(id, h);
    }
    const upper = tops.get(id);
    const width = pier ? 0.61 : w + 0.006;
    const variation = hash(x, z, seed);
    wall(base, a, b, width, 1.69, angle, depth, -1.34, seed);
    wall(upper, a, b, width, pier ? 2.46 : 2.23, angle, depth, 0.59, seed + 19);
    if (pier) {
      B(base, a, -1.22, b, 0.69, 0.24, 0.69, 0x675b51);
      B(
        upper,
        a,
        2.82,
        b,
        0.68,
        0.16,
        0.68,
        variation < 0.5 ? 0x78685c : 0x867462,
      );
    }
  }
  batch(base);
  for (const h of tops.values()) batch(h);
}
export function dispose(g) {
  g.removeFromParent();
  g.traverse((o) => {
    if (o.isInstancedMesh) o.dispose();
    else if (o.isSprite) o.material.dispose();
    else if (o.isMesh) {
      o.geometry.dispose();
      if (o.userData.chunkMaterial) {
        o.material.map.dispose();
        o.material.dispose();
      }
    }
  });
}
export function world(root) {
  const cache = new Map(),
    chunks = new Map();
  function rebuildRegion(d, b, land = true, all = false) {
    let dirty = new Set();
    function mark(x, z, p) {
      for (let i = C(x - p); i <= C(x + p); i++)
        for (let j = C(z - p); j <= C(z + p); j++) dirty.add(key(i, j));
    }
    if (all) {
      for (let g of chunks.values()) dispose(g);
      chunks.clear();
      cache.clear();
      let regions = new Set();
      for (let k of d.core) {
        let [x, z] = pair(k);
        regions.add(key(C(x), C(z)));
      }
      for (let k of regions) {
        let [x, z] = pair(k);
        solve(d, cache, [x * 12, z * 12, x * 12 + 11, z * 12 + 11], mark);
      }
    } else {
      if (land) solve(d, cache, b, mark);
      each(b, 3, (x, z) => mark(x, z, 0));
      each(b, 7, (x, z) => {
        if (d.grate.has(key(x, z))) mark(x, z, 2);
      });
    }
    for (let k of dirty) {
      if (chunks.has(k)) dispose(chunks.get(k));
      let g = chunk(d, cache, ...pair(k));
      if (!g) {
        chunks.delete(k);
        continue;
      }
      root.add(g);
      chunks.set(k, g);
    }
  }
  function cutaway(cameraDirection, enabled) {
    for (const chunk of chunks.values())
      for (const part of chunk.children) {
        const normal = part.userData.facing;
        if (normal)
          part.visible =
            !enabled ||
            normal[0] * cameraDirection.x + normal[1] * cameraDirection.z <=
              0.001;
      }
  }
  return { rebuildRegion, cache, chunks, cutaway };
}
export function landmark(g, { kind, x, z, rot }) {
  let p = group(g, x / 2, 0, z / 2, (rot * Math.PI) / 2);
  if (kind === "campfire") {
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5;
      B(
        p,
        Math.cos(a) * 0.76,
        0.125,
        Math.sin(a) * 0.76,
        0.41,
        0.26,
        0.37,
        0x80786e,
        M.rock,
        "rock",
      );
    }
    for (const [a, b, r] of [
      [-1.58, -0.45, 0.36],
      [0.55, -1.55, -0.24],
      [1.62, 0.72, 0.34],
    ])
      B(
        p,
        a,
        0.19,
        b,
        1.58,
        0.37,
        0.37,
        0x714829,
        M.wood,
        "block",
        r * Math.PI,
      );
    B(p, 0, 0.45, 0, 0.65, 1.05, 0.65, 0xff8833, M.fire, "shard");
  }
  if (["arch", "portal", "wall", "banner"].includes(kind)) {
    const length = kind === "wall" ? 2 : kind === "banner" ? 3 : 5.4;
    for (let i = -length / 2 + 0.5; i < length / 2; i++)
      ao(p, i, 0, 0, 2.9, 2.86);
    if (kind === "portal" || kind === "arch") {
      for (const i of [-1, 1]) debris(p, i * 2.42, 0.97, rng(182 + i), 19);
    }
  }
  if (kind === "focal") brazier(p, 0, 0);
  if (kind === "altar") altar(p, 0, 0);
  if (kind === "portal") arch(p, 0, 0, 0, false);
  if (kind === "arch") arch(p, 0, 0);
  if (kind === "pillar") pillar(p, 0, 0, 3.15);
  if (kind === "wall" || kind === "banner")
    wall(p, 0, 0, kind === "wall" ? 2 : 3, 3.79);
  if (kind === "banner") banner(p, 0, 3.93, 0.51);
}
