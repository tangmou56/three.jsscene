import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import * as T from "three";
import { registerPaving } from "../surfels.js";
import {
  M,
  group,
  obj as B,
  ao,
  pick,
  tones,
  rng,
  batch,
} from "../materials/pixelTextures.js";
import { brazier, altar, banner, grate, debris, fire } from "./props.js";
const Q = Math.PI / 2;
export function wall(g, x, z, w, h, a = 0, d = 0.79, y = 0, seed = 0) {
  let p = group(g, x, y, z, a),
    r = rng(Math.floor(x * 320 + z * 17) ^ seed),
    n = Math.max(1, Math.round(h / 0.36));
  B(p, 0, h / 2, 0, w - 0.024, h - 0.05, d * 0.92, 0x342a25, M.rock, "cube");
  for (let j = 0; j < n; j++) {
    let l = -w / 2;
    while (l < w / 2 - 0.01) {
      let m = Math.min(w / 2 - l, 0.47 + 0.42 * r());
      if (w / 2 - l - m < 0.31) m = w / 2 - l;
      B(
        p,
        l + m / 2,
        ((j + 0.5) * h) / n,
        0,
        m - 0.009,
        h / n - 0.011,
        d * (0.97 + 0.085 * r()),
        pick(r, tones),
        M.rock,
        "block",
        r() * 0.04 - 0.02,
      );
      l += m;
    }
  }
  let k = Math.ceil(w / 0.62);
  for (let i = 0; i < k; i++)
    B(
      p,
      ((i + 0.5) * w) / k - w / 2,
      h + 0.117,
      0,
      w / k - 0.008,
      0.267,
      d + 0.126,
      pick(r, tones),
    );
}
export function pillar(g, x, z, h = 4, s = 1) {
  let p = group(g, x, 0, z);
  p.scale.set(s, 1, s);
  wall(p, 0, 0, 0.81, h, 0, 0.81);
  for (let [w, y, t] of [
    [1.12, 0.15, 0.31],
    [1, 0.42, 0.23],
    [0.97, h - 0.28, 0.14],
    [1.08, h + 0.048, 0.43],
  ])
    B(p, 0, y, 0, w, t, w);
  ao(p, 0, 0, 0, 2.2, 2.2);
}
// Actual voussoirs with a stone spandrel above the curved opening.
export function arch(g, x, z, angle = 0, gate = true) {
  let p = group(g, x, 0, z, angle),
    r = rng(578),
    R = 1.96,
    Y = 2.98;
  for (let side of [-1, 1]) {
    wall(p, side * 2.43, 0, 0.94, 5.38, 0, 1.18);
    pillar(p, side * 2.29, 0.52, Y - 0.11, 0.89);
    wall(p, side * 2.29, 0.52, 0.71, 1.97, 0, 0.65, Y + 0.135);
  }
  for (let i = 0; i < 21; i++) {
    let a = (Math.PI * (i + 0.5)) / 21;
    for (let [radius, width, depth, off] of [
      [2.29, 0.656, 1.11, 0],
      [2.22, 0.49, 0.238, 0.65],
      [1.973, 0.109, 0.26, 0.652],
    ]) {
      let b = B(
        p,
        Math.cos(a) * radius,
        Y + Math.sin(a) * radius,
        off,
        ((radius * Math.PI) / 21) * 1.05,
        width + (i === 10 ? 0.11 : 0),
        depth,
        pick(r, tones),
      );
      b.rotation.z = a - Q;
    }
  }
  for (let i = 0; i < 20; i++) {
    let u = (i - 9.5) * 0.202,
      h = 5.41 - Y - Math.sqrt(2.41 ** 2 - u * u);
    B(p, u, 5.41 - h / 2, 0, 0.21, h, 1.012, pick(r, tones));
  }
  wall(p, 0, 0, 4.06, 0.295, 0, 1.09, 5.24);
  if (gate) {
    B(p, 0, 2.44, -0.566, 4.1, 4.93, 0.133, 0x170f0b, M.rock, "cube");
    for (let j = -3; j <= 3; j++)
      B(p, j * 0.547, 2.468, 0.11, 0.115, 4.96, 0.126, 0x644f44, M.metal);
    for (let j = 1; j <= 5; j++) {
      B(p, 0, j * 0.716, 0.19, 4.06, 0.14, 0.117, 0x72513c, M.metal);
      for (let k = -3; k <= 3; k++)
        B(
          p,
          k * 0.547,
          j * 0.716,
          0.26,
          0.093,
          0.091,
          0.053,
          0xac7c54,
          M.metal,
          "rock",
        );
    }
  } else {
    for (let i of [-1, 1]) wall(p, i * 2.36, -1.35, 1.95, 2.24, Q, 0.82);
    wall(p, 0, -2.28, 4.99, 4.2);
    for (let i = 0; i < 4; i++)
      wall(p, 0, 1.52 - i * 0.38, 4.17, 0.235, 0, 0.363, -0.217 + i * 0.135);
    wall(p, 0, -0.91, 5.31, 1.78, 0, 2.9, -1.61);
    for (let u = -3; u <= 3; u++)
      for (let v = -3; v < 1; v++)
        B(
          p,
          u * 0.57,
          0.272,
          v * 0.54 + 0.13,
          0.56,
          0.26,
          0.529,
          pick(r, tones),
        );
    B(p, 1.795, 1.67, 0.3, 0.151, 0.76, 0.17, 0x744225, M.wood);
    fire(p, 1.62, 0.63, 2.19, 1.04);
    let lamp = new T.PointLight(0xffad5c, 3, 4.8);
    lamp.position.set(0.56, 1.42, 0.68);
    p.add(lamp);
  }
}
// A shared half-unit flagstone for the reference and editable floors.
const mortar = M.rock.clone();
const pavingGrid = { pitch: 0.5, span: 0 };
registerPaving(M.tile, pavingGrid);
registerPaving(mortar, pavingGrid);
const pavingTones = {
  road: [0xb09170, 0xb49b7a, 0xa48b74, 0xb89b7d, 0xa58768],
  ruins: [0x655e59, 0x6e6963, 0x797269, 0x665c55],
  candles: [0x8a7366, 0x816c61, 0x77665e],
  stain: [0x67372d, 0x69372e, 0x73615d],
};
// Offset shared joints without moving the logical painting grid.
const slabs = Array.from({ length: 20 }, (_, index) => {
  const geo = new RoundedBoxGeometry(1, 1, 1, 1, 0.038);
  const rnd = rng(13817 + index * 633),
    pos = geo.attributes.position,
    uv = geo.attributes.uv;
  const chips = Array.from({ length: 4 }, () => rnd() ** 4 * 0.082);
  const row = index % 5,
    col = Math.floor(index / 5);
  for (let i = 0; i < pos.count; i++) {
    let a = pos.getX(i),
      b = pos.getY(i),
      c = pos.getZ(i);
    const u = col + (a > 0 ? 1 : 0),
      v = row + (c > 0 ? 1 : 0);
    const cut = chips[Number(a > 0) + 2 * Number(c > 0)] * (b > 0 ? 1 : 0.3);
    const dx =
      0.095 * Math.sin((u % 4) * 7.9 + (v % 5) * 3.6) +
      0.035 * Math.cos((v % 5) * 4.2);
    const dz = 0.042 * Math.sin((u % 4) * 2.1 + (v % 5) * 3);
    pos.setXYZ(
      i,
      a + dx - Math.sign(a) * cut,
      b - cut * 0.75,
      c + dz - Math.sign(c) * cut * 0.75,
    );
    uv.setXY(
      i,
      (a + 0.5) * 0.67 + (index % 3) * 0.15,
      (c + 0.5) * 0.67 + row * 0.1,
    );
  }
  geo.computeVertexNormals();
  return geo;
});
export function flagstone(g, x, z, r, style, continuous = true) {
  const i = Math.floor(x * 2),
    j = Math.floor(z * 2);
  const shape = slabs[(((i % 4) + 4) % 4) * 5 + (((j % 5) + 5) % 5)];
  return B(
    g,
    x,
    -0.089 + r() * 0.012,
    z,
    0.498,
    0.168,
    0.497,
    pick(r, pavingTones[style] || tones),
    M.tile,
    continuous ? shape : "block",
    (r() - 0.5) * 0.025,
  );
}
export function preset() {
  let g = group(),
    r = rng(88);
  g.name = "presetRoot";
  for (let i = -21; i < 14; i++)
    for (let j = -14; j < 14; j++) {
      if ((i < -8 && j < -10) || (i < -9 && j > 9) || (i < -6 && j > 13))
        continue;
      let x = i * 0.5 + 0.25,
        z = j * 0.5 + 0.25;
      let stain =
        (Math.abs(x - 0.37 * z + 1.8) < r() * 1.13 && z < 1 && z > -2.5) ||
        (Math.abs(x + 0.14 * z - 2.18) < r() * 0.69 && z < 0.15 && z > -4.6);
      if (Math.abs(x - 2.75) < 1.25 && Math.abs(z - 0.25) < 1.25) {
        r();
        r();
        r();
        continue;
      }
      B(g, x, -0.538, z, 0.502, 1.01, 0.502, 0x403532, mortar, "cube");
      flagstone(
        g,
        x,
        z,
        r,
        stain ? "stain" : null,
        Math.abs(x - 2.75) > 1.5 || Math.abs(z - 0.25) > 1.5,
      );
    }
  for (let j = -7; j < 7; j++) {
    wall(g, 7.02, j + 0.5, 1, 0.667, Q, 0.45, -0.96);
    if (j >= -3) wall(g, j + 0.5, 7.01, 1, 0.667, 0, 0.45, -0.96);
  }
  for (let i = 0; i < 3; i++)
    wall(g, 2.48, 7.42 + i * 0.404, 2.99, 0.223, 0, 0.421, -0.622 - i * 0.216);
  arch(g, -10.44, -0.92, Q, false);
  wall(g, -10.41, 2.912, 2.44, 3.91, Q);
  wall(g, -7.49, 4.56, 6.34, 2.67);
  wall(g, -9.76, -4.51, 1.69, 4.95);
  wall(g, -6.31, -4.81, 5.88, 5.17);
  banner(g, -6.88, 5.35, -4.32);
  wall(g, -3.45, -5.81, 2.75, 5.2, Q);
  wall(g, 1.45, -6.94, 10.5, 5.22);
  arch(g, 2.24, -5.84);
  wall(g, -1.55, -5.16, 3, 4.55, Q);
  wall(g, -3.34, -3.21, 2.21, 4.78, Q);
  banner(g, -1.057, 4.68, -5.15, Q, 1.39);
  pillar(g, -1.49, -3.62, 4.48);
  pillar(g, 5.79, -5.84, 5.14, 1.26);
  wall(g, 6.43, -5.8, 1.29, 3.36);
  // recessed hooded sentinel
  let k = group(g, -3.012, 0, -3.08, Q);
  pillar(k, 0, 0, 0.81, 1.24);
  for (let [y, w, h] of [
    [1.84, 0.8, 1.77],
    [2.86, 0.6, 0.79],
    [2.53, 0.84, 0.53],
  ])
    B(k, 0, y, 0, w, h, w * 0.72, 0x64574b, M.rock, "rock");
  B(k, 0, 2.88, 0.19, 0.35, 0.51, 0.27, 0x241812, M.rock, "rock");
  for (let i of [-1, 1])
    B(k, i * 0.3, 2.04, 0.24, 0.22, 1.06, 0.24, 0x64574b).rotation.z = i * 0.21;
  wall(g, -3.57, 3.39, 6.85, 3.76, Q);
  wall(g, -4.29, 5.75, 2.5, 0.86, Q, 1.42, -0.97);
  wall(g, -4.43, 5.72, 2.32, 3.78, Q);
  wall(g, -4.05, 6.55, 1.41, 3.99);
  pillar(g, -3.61, 0.12, 3.76);
  wall(g, -3.24, 6.63, 1.1, 0.96, 0, 0.86, -0.97);
  pillar(g, -2.98, 6.57, 3.31);
  banner(g, -3.069, 3.93, 3.65, Q, 1.34);
  altar(g, -2.174, 3.49);
  grate(g, 2.75, 0.25);
  for (let [x, z] of [
    [-1.48, 1.03],
    [-0.09, -4.12],
    [6, -4.67],
    [5.86, 5.14],
  ])
    brazier(g, x, z);
  pillar(g, 5.75, 6.24, 3.97, 0.62);
  pillar(g, 7, -0.16, 1.96, 0.9);
  for (let j = 0; j <= 3; j++)
    wall(g, 7, 1.19 + j * 0.57, 0.57, 1.39 - j * 0.29, Q, 0.64);
  for (let [x, z] of [
    [6, 6],
    [6.68, 2.74],
    [-2.56, 6],
    [-2.07, 5.45],
    [5.21, -4.4],
    [-2.82, -0.52],
    [-6.98, 4.72],
    [-2.37, -3.37],
  ])
    debris(g, x, z, r, 43);
  for (let i = 0; i < 210; i++)
    B(
      g,
      r() * 9.24 - 2.62,
      0.018,
      r() * 11.88 - 5.29,
      r() * 0.088,
      0.046,
      r() * 0.13,
      pick(r, tones),
      M.rock,
      "rock",
      r() * 6,
    );
  for (let i = -6; i <= 6; i++) {
    ao(g, i, 0, -4.94, 3.61, 3.51);
    if (i >= 0) ao(g, -2.97, 0, i, 2.16, 3.14);
  }
  return batch(g);
}
