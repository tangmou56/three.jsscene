import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
export function rng(n) {
  return () =>
    ((n = (Math.imul(n, 1664525) + 1013904223) | 0) >>> 0) / 4294967296;
}
export function texture(n, fn) {
  let c = document.createElement("canvas");
  c.width = c.height = n;
  fn(c.getContext("2d"), n);
  let t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.magFilter = t.minFilter = T.NearestFilter;
  t.generateMipmaps = false;
  return t;
}
let R = rng(330);
function noise(wood = false) {
  return texture(48, (c, n) => {
    c.fillStyle = "#c4c4c4";
    c.fillRect(0, 0, n, n);
    for (let size of [12, 6, 3, 1])
      for (let i = 0; i < 4000 / size; i++) {
        c.fillStyle = R() < 0.51 ? "#ffffff11" : "#190f0910";
        c.fillRect(R() * 48, R() * 48, wood ? 13 : size, wood ? 1 : size);
      }
    for (let i = 0; i < 100; i++) {
      c.fillStyle = R() < 0.45 ? "#261c1559" : "#fff4da60";
      c.fillRect(R() * 48, R() * 48, wood ? 10 : 1, 1);
    }
    if (!wood)
      for (let i = 0; i < 48; i++) {
        c.fillStyle = "#21191180";
        c.fillRect(i, 0, 1, R() * 3);
        c.fillRect(0, i, R() * 3, 1);
        c.fillStyle = "#ffecd368";
        c.fillRect(i, 46, 1, 1);
      }
  });
}
const stone = noise();
const mat = (map, roughness = 0.82, metalness = 0) =>
  new T.MeshStandardMaterial({ map, roughness, metalness });
export const M = {
  rock: mat(stone),
  tile: mat(stone, 0.62),
  metal: mat(stone, 0.52, 0.36),
  wood: mat(noise(true)),
  plain: mat(null),
  fire: new T.MeshBasicMaterial({ color: new T.Color(5, 1.35, 0.14) }),
  coal: new T.MeshBasicMaterial({ color: new T.Color(0.34, 0.05, 0.009) }),
  ember: new T.MeshBasicMaterial({ color: new T.Color(2, 0.21, 0.009) }),
};
const shapes = {
  block: new RoundedBoxGeometry(1, 1, 1, 1, 0.075),
  cube: new T.BoxGeometry(),
  cyl: new T.CylinderGeometry(0.5, 0.5, 1, 12),
  bowl: new T.CylinderGeometry(0.5, 0.33, 1, 12),
  shard: new T.OctahedronGeometry(0.5),
  rock: new T.DodecahedronGeometry(0.53),
  ring: new T.TorusGeometry(0.44, 0.06, 5, 16),
};
export function group(g, x = 0, y = 0, z = 0, a = 0) {
  let p = new T.Group();
  p.position.set(x, y, z);
  p.rotation.y = a;
  g?.add(p);
  return p;
}
export function obj(
  g,
  x,
  y,
  z,
  w,
  h,
  d,
  c = 0x89786b,
  m = M.rock,
  s = "block",
  rot = 0,
) {
  let o = new T.Mesh(shapes[s] || s, m);
  o.scale.set(w, h, d);
  o.position.set(x, y, z);
  o.rotation.y = rot;
  o.userData.color = c;
  g.add(o);
  return o;
}
// Bake the nested model transforms into one instanced draw per material and primitive.
export function batch(g) {
  let buckets = new Map(),
    gone = [];
  g.updateWorldMatrix(true, true);
  let inv = g.matrixWorld.clone().invert();
  g.traverse((o) => {
    if (o.userData.color === undefined) return;
    let id = o.geometry.id + "_" + o.material.id + (o.userData.motion || "");
    if (!buckets.has(id)) buckets.set(id, []);
    buckets.get(id).push(o);
    gone.push(o);
  });
  for (let list of buckets.values()) {
    let o = list[0],
      b = new T.InstancedMesh(o.geometry, o.material, list.length);
    list.forEach((v, i) => {
      b.setMatrixAt(i, new T.Matrix4().multiplyMatrices(inv, v.matrixWorld));
      b.setColorAt(i, new T.Color(v.userData.color));
    });
    if (o.userData.motion) {
      b.userData.motion = o.userData.motion;
      b.frustumCulled = false;
      b.instanceMatrix.setUsage(T.DynamicDrawUsage);
      fireBases.set(b, b.instanceMatrix.array.slice());
    }
    b.castShadow = b.receiveShadow = !o.material.isMeshBasicMaterial;
    g.add(b);
  }
  gone.forEach((o) => o.removeFromParent());
  return g;
}
export const fade = texture(128, (c) => {
  let a = c.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (let [k, v] of [
    [0, 1],
    [0.18, 0.66],
    [0.5, 0.19],
    [1, 0],
  ])
    a.addColorStop(k, "rgba(255,255,255," + v + ")");
  c.fillStyle = a;
  c.fillRect(0, 0, 128, 128);
});
const shade = new T.MeshBasicMaterial({
  map: fade,
  color: 0,
  transparent: true,
  opacity: 0.91,
  depthWrite: false,
});
export function ao(g, x, y, z, w, d) {
  obj(g, x, y + 0.009, z, w, 0.001, d, 0, shade, "cube");
}
export const pick = (r, a) => a[Math.floor(r() * a.length)];
export const tones = [
  0x82756b, 0x73675f, 0x746962, 0x655d59, 0x776e69, 0x8b7f75, 0x69615d,
];

const fireBases = new WeakMap();
export function animateFire(mesh, t) {
  const base = fireBases.get(mesh),
    out = mesh.instanceMatrix.array;
  const kind = mesh.userData.motion;
  for (let j = 0; j < base.length; j += 16) {
    const phase = base[j + 12] * 7 + base[j + 14] * 13 + j * 0.57;
    const wave = Math.sin(t * 10 + phase),
      fine = Math.sin(t * 17.5 + phase * 3);
    if (kind === "spark") {
      const age = (t * (0.75 + 0.21 * Math.sin(phase)) + (phase % 1) + 1) % 1;
      const size = Math.sin(age * Math.PI);
      for (let k = 0; k < 11; k++) out[j + k] = base[j + k] * size;
      out[j + 13] = base[j + 13] + (age - 0.34) * base[j + 5] * 23;
      out[j + 12] = base[j + 12] + age * wave * 0.105;
    } else {
      const flicker =
        (wave * 0.27 + fine * 0.17) * (kind === "wick" ? 0.52 : 1);
      const lean = (Math.sin(t * 6 + phase) + fine * 0.33) * base[j + 5] * 0.19;
      out[j + 4] = base[j + 4] + lean;
      out[j + 5] = base[j + 5] * (1 + flicker);
      out[j + 6] = base[j + 6] + wave * base[j + 5] * 0.12;
      for (let k = 0; k < 3; k++)
        out[j + 12 + k] =
          base[j + 12 + k] + 0.46 * (out[j + 4 + k] - base[j + 4 + k]);
    }
  }
  mesh.instanceMatrix.needsUpdate = true;
}
