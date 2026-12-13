import { key, pair } from "./map.js";
const dirs = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
];
const grid = ([x, z]) => [x / 2, z / 2];
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

// One shared collision grid for the browser and the Godot runtime.
export function playfield(d, props = []) {
  const free = new Set([...d.core].filter((k) => !d.water.has(k)));
  for (const o of [...d.landmarks, ...props]) {
    if (!o.kind || o.kind === "flag") continue;
    const [w, h] = {
      wall: [2, 0.8],
      banner: [3, 0.8],
      arch: [5.4, 1],
      portal: [5.4, 1],
      altar: [1.1, 2.48],
      campfire: [1.55, 1.55],
      woodland: [0.5, 0.5],
    }[o.kind] || [0.85, 0.85];
    const turned = o.rot % 2 || o.nz;
    for (let i = -Math.floor(w + 0.39); i <= w + 0.39; i++)
      for (let j = -Math.floor(h + 0.39); j <= h + 0.39; j++) {
        if (o.kind === "portal" && Math.abs(i) < 3) continue;
        free.delete(
          key((o.u ?? o.x) + (turned ? j : i), (o.v ?? o.z) + (turned ? i : j)),
        );
      }
  }
  if (!free.size) return null;
  const pins = (k) => d.pins.filter((p) => p.kind === k).map((p) => [p.x, p.z]);
  const hint = pins("spawn")[0] || pins("waypoint")[0];
  let cells = [],
    best = Infinity;
  const remaining = new Set(free);
  while (remaining.size) {
    const component = [pair(remaining.values().next().value)];
    remaining.delete(key(...component[0]));
    let near = Infinity;
    for (const p of component) {
      if (hint) near = Math.min(near, dist(p, hint));
      for (const [i, j] of dirs) {
        const x = p[0] + i,
          z = p[1] + j;
        if (remaining.delete(key(x, z))) component.push([x, z]);
      }
    }
    if (hint ? near < best : component.length > cells.length) {
      cells = component;
      best = near;
    }
  }
  const open = new Set(cells.map((p) => key(...p)));
  const ample = cells.filter(([x, z]) =>
    dirs.every(([i, j]) => open.has(key(x + i, z + j))),
  );
  const center = cells.reduce(
    ([a, b], [x, z]) => [a + x / cells.length, b + z / cells.length],
    [0, 0],
  );
  const nearest = (list, score) =>
    list.reduce((a, b) => (!a || score(b) < score(a) ? b : a), null);
  const clearing =
    d.forest?.size > d.core.size / 2
      ? ample.filter(([x, z]) => {
          for (let i = -2; i <= 2; i++)
            for (let j = -2; j <= 2; j++)
              if (!open.has(key(x + i, z + j))) return false;
          return true;
        })
      : [];
  const spawn = nearest(
    hint || !ample.length ? cells : clearing.length ? clearing : ample,
    (p) => dist(p, hint || center),
  );
  const occupied = [spawn];
  function pick(kind, count, gap) {
    let out = [];
    const targets = pins(kind);
    for (let k = 0; k < (targets.length || count); k++) {
      const t = targets[k];
      if (t && !open.has(key(...t)) && free.has(key(...t))) continue;
      const pool = (t || !ample.length ? cells : ample).filter((p) =>
        occupied.every((q) => dist(p, q) >= (t ? 2 : gap)),
      );
      const pt = nearest(pool, (p) =>
        t
          ? dist(p, t)
          : -Math.min(...occupied.map((q) => dist(p, q))) +
            0.27 * dist(p, spawn),
      );
      if (!pt) break;
      out.push(grid(pt));
      occupied.push(pt);
    }
    return out;
  }
  const enemies = pick(
    "enemy",
    cells.length > 600 ? 3 : cells.length > 120 ? 2 : 1,
    6,
  );
  const chests = pick("chest", 1, 4);
  const contains = (x, z, r = 0.19) => {
    for (let i = Math.round((x - r) * 2); i <= Math.round((x + r) * 2); i++)
      for (let j = Math.round((z - r) * 2); j <= Math.round((z + r) * 2); j++)
        if (!open.has(key(i, j))) return false;
    return true;
  };
  function flow(x, z) {
    const q = [[Math.round(x * 2), Math.round(z * 2)]],
      next = new Map([[key(...q[0]), null]]);
    for (const [a, b] of q)
      for (const [i, j] of dirs) {
        const k = key(a + i, b + j);
        if (!open.has(k) || next.has(k)) continue;
        next.set(k, [a / 2, b / 2]);
        q.push([a + i, b + j]);
      }
    return next;
  }
  return { start: grid(spawn), enemies, chests, contains, flow, cells };
}
