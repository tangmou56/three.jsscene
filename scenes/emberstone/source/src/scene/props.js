import * as T from "three";
import {
  M,
  group,
  obj as B,
  ao,
  fade,
  texture,
  pick,
  tones,
  rng,
} from "../materials/pixelTextures.js";
const iron = 0x665047,
  brass = 0xac7240,
  wood = 0x7c4e32;
export function fire(g, x, z, y = 0, scale = 1) {
  let p = group(g, x, y, z);
  p.scale.setScalar(scale);
  const r = rng(22);
  for (let i = 0; i < 16; i++) {
    let h = i ? (i < 5 ? 0.34 + r() * 0.21 : 0.09 + r() * 0.25) : 0.57;
    let f = B(
      p,
      (r() - 0.5) * 0.24,
      h * 0.42,
      (r() - 0.5) * 0.27,
      0.095 + r() * 0.105,
      h,
      0.13,
      0xffffff,
      i % 3 === 0 ? M.ember : M.fire,
      "shard",
    );
    f.userData.motion = "tongue";
    f.rotation.z = (r() - 0.5) * 0.58;
  }
  for (let i = 0; i < 12; i++)
    B(
      p,
      r() * 0.58 - 0.29,
      0.25 + r() * 0.68,
      r() * 0.56 - 0.28,
      0.018,
      0.036,
      0.018,
      0xffffff,
      M.ember,
      "cube",
    ).userData.motion = "spark";
  let a = new T.Sprite(
    new T.SpriteMaterial({
      map: fade,
      color: 0xff7b26,
      transparent: true,
      opacity: 0.155,
      blending: T.AdditiveBlending,
      depthWrite: false,
    }),
  );
  a.scale.set(3.4, 3.8, 1);
  a.position.y = 0.21;
  a.userData.flame = true;
  p.add(a);
  let l = new T.PointLight(0xff993e, 5.5 * scale, 4.8 * scale, 2);
  l.position.y = 0.31;
  p.add(l);
}
export function brazier(g, x, z, y = 0) {
  let p = group(g, x, y, z);
  ao(p, 0, 0, 0, 2.1, 2.1);
  for (let [h, w, t, c] of [
    [0.1, 0.79, 0.2],
    [0.25, 0.68, 0.13],
    [0.6, 0.57, 0.62],
    [0.94, 0.66, 0.1, iron],
    [1.04, 0.75, 0.13],
    [1.18, 0.45, 0.2, brass],
  ])
    B(p, 0, h, 0, w, t, w, c, c === iron || c === brass ? M.metal : M.rock);
  B(p, 0, 1.35, 0, 0.93, 0.27, 0.93, iron, M.metal, "bowl");
  B(p, 0, 1.48, 0, 0.78, 0.04, 0.78, 0xffb390, M.coal, "cyl");
  for (let i = 0; i < 12; i++) {
    let a = (i * Math.PI) / 6;
    B(
      p,
      0.44 * Math.sin(a),
      1.49,
      0.44 * Math.cos(a),
      0.217,
      i % 2 ? 0.1 : 0.2,
      0.067,
      brass,
      M.metal,
      "block",
      a,
    );
  }
  fire(p, 0, 0, 1.51);
  let glow = new T.PointLight(0xff983e, 1.99, 3.18);
  glow.position.y = 0.85;
  p.add(glow);
}
const cloth = new T.MeshStandardMaterial({
  side: T.DoubleSide,
  alphaTest: 0.42,
  map: texture(256, (c, n) => {
    let r = rng(77);
    c.fillStyle = "#681c15";
    c.fillRect(0, 0, n, n);
    for (let i = 0; i < n; i++) {
      c.fillStyle =
        "rgba(16,2,0," + (0.28 + 0.19 * Math.sin(i * 0.135) + r() * 0.19) + ")";
      c.fillRect(i, 0, 1, n);
    }
    c.strokeStyle = "#d59a5c";
    c.lineWidth = 6;
    for (let [x, y, u, v] of [
      [128, 58, 128, 174],
      [72, 107, 184, 107],
      [93, 89, 164, 126],
      [92, 125, 163, 89],
      [102, 71, 155, 71],
      [69, 97, 69, 117],
      [186, 97, 186, 117],
    ]) {
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(u, v);
      c.stroke();
    }
    for (let i = 0; i < 4500; i++) {
      c.fillStyle = r() < 0.4 ? "#ffac6426" : "#0000004d";
      c.fillRect(r() * 256, r() * 256, 2, 3);
    }
    for (let i = 0; i < n; i++)
      c.clearRect(
        i,
        201 + 42 * Math.abs((i % 85) / 42.5 - 1) + r() * 12,
        1,
        70,
      );
  }),
});
export function banner(g, x, y, z, a = 0, w = 1.5) {
  let p = group(g, x, y, z, a);
  B(p, 0, 0, 0, w + 0.26, 0.072, 0.08, iron, M.metal);
  let b = new T.PlaneGeometry(w, 3.35, 32, 1),
    pos = b.attributes.position;
  for (let i = 0; i < pos.count; i++)
    pos.setZ(i, 0.036 * Math.cos(pos.getX(i) * 20) + 0.05);
  b.computeVertexNormals();
  let o = new T.Mesh(b, w < 1.1 ? standardCloth : cloth);
  o.position.y = -1.64;
  o.castShadow = o.receiveShadow = true;
  p.add(o);
}
const standardCloth = cloth.clone();
standardCloth.emissiveMap = cloth.map;
standardCloth.emissive.setHex(0xffb890);
standardCloth.emissiveIntensity = 0.42;
export function candles(g, x, z, y = 0) {
  let p = group(g, x, y, z);
  for (let [u, v, h] of [
    [-0.22, 0, 0.39],
    [0.02, 0, 0.59],
    [0.19, 0.11, 0.31],
    [0, 0.16, 0.245],
    [0.27, -0.17, 0.45],
  ]) {
    B(p, u, h / 2, v, 0.082, h, 0.082, 0xffcf87, M.plain, "cyl");
    B(
      p,
      u,
      h + 0.057,
      v,
      0.065,
      0.17,
      0.065,
      0xffcb86,
      M.fire,
      "shard",
    ).userData.motion = "wick";
  }
  const l = new T.PointLight(0xff9b44, 1.35, 2.4);
  l.position.y = 0.68;
  p.add(l);
}
export function altar(g, x, z, compact = false) {
  let p = group(g, x, 0, z, Math.PI / 2);
  ao(p, 0, 0, 0, 4, 2);
  for (let a of [-1, 1])
    for (let b of [-1, 1])
      B(p, a, 0.45, b * 0.39, 0.13, 0.9, 0.14, wood, M.wood);
  for (let i = -1; i <= 1; i++)
    B(p, 0, 0.9, i * 0.38, 2.48, 0.16, 0.37, wood, M.wood);
  for (let j = 0; j < 3; j++)
    B(
      p,
      -0.48,
      1.04 + j * 0.092,
      0.08,
      0.59,
      0.09,
      0.43,
      j === 1 ? 0xad8559 : 0x572418,
      M.wood,
      "block",
      0.23,
    );
  candles(p, 0.55, 0, 1);
  if (compact) return;
  let k = group(p, -1.76, 0, 0);
  B(k, 0, 0.44, 0, 0.74, 0.89, 0.74, wood, M.wood, "cyl");
  for (let h of [0.12, 0.68, 0.86])
    B(k, 0, h, 0, 0.78, 0.08, 0.78, iron, M.metal, "cyl");
  for (let j = 0; j < 6; j++) {
    let b = B(
      p,
      -2.48 + j * 0.152,
      0.27,
      0.8,
      0.68 - j * 0.036,
      0.75,
      0.86,
      0xbca281,
      M.rock,
      "ring",
      Math.PI / 2,
    );
    b.rotation.x = 0.4;
  }
  for (let [u, v, h] of [
    [-1.78, 0, 1.05],
    [-1.43, 0.84, 0.22],
  ]) {
    B(p, u, h, v, 0.4, 0.43, 0.37, 0xbba589, M.rock, "rock");
    for (let a of [-0.08, 0.08])
      B(
        p,
        u + a,
        h + 0.02,
        v + 0.151,
        0.091,
        0.12,
        0.06,
        0x28190f,
        M.rock,
        "rock",
      );
    for (let i = -2; i <= 2; i++)
      B(p, u + i * 0.04, h - 0.16, v + 0.13, 0.036, 0.12, 0.052, 0xba9c72);
  }
}
export function grate(g, x, z, y = 0) {
  const p = group(g, x, y, z),
    r = rng(591);
  p.name = "下沉式炭炉";
  B(p, 0, -0.69, 0, 2.5, 0.12, 2.5, 0x401612, M.coal, "cube");
  for (let side = 0; side < 4; side++) {
    const face = group(p, 0, 0, 0, (side * Math.PI) / 2);
    B(face, 0, -0.34, 1.19, 2.5, 0.66, 0.13, 0x31201c, M.rock, "cube");
    for (let j = 0; j < 6; j++) {
      const u = (j - 2.5) * 0.41;
      for (let row = 0; row < 2; row++)
        B(
          face,
          u,
          -0.19 - row * 0.292,
          1.115,
          0.405,
          0.285,
          0.16,
          pick(r, [0x583126, 0x462721, 0x34221e]),
          M.rock,
        );
      B(
        face,
        u - 0.085,
        -0.04,
        1.155,
        0.401,
        0.135,
        0.21,
        pick(r, [0x68554a, 0x786458, 0x5d5047]),
        M.rock,
        "block",
        r() * 0.04 - 0.02,
      );
    }
  }
  for (let i = 0; i < 104; i++) {
    const a = (r() - 0.5) * 2.02,
      b = (r() - 0.5) * 2.02,
      t = 0.12 + r() * 0.24;
    const hot = r() > 0.59 && Math.hypot(a, b) < 0.91;
    B(
      p,
      a,
      -0.54 + r() * 0.105,
      b,
      t,
      t * 0.83,
      t,
      hot
        ? pick(r, [0xb64413, 0xf78425, 0x9a350c])
        : pick(r, [0x41211a, 0x5e2a1b, 0x251814]),
      hot ? M.ember : M.rock,
      "rock",
      r() * 6,
    );
  }
  for (let i = 0; i < 13; i++)
    B(
      p,
      (r() - 0.5) * 1.18,
      -0.34,
      (r() - 0.5) * 1.18,
      0.11,
      0.12 + r() * 0.21,
      0.12,
      0xff9a45,
      i % 4 ? M.ember : M.fire,
      "shard",
    ).userData.motion = "tongue";
  for (let i = -2; i <= 2; i++) {
    const offset = i * 0.52;
    B(p, offset, -0.056, 0, 0.098, 0.16, 2.25, iron, M.metal);
    B(p, 0, -0.045, offset, 2.25, 0.157, 0.096, iron, M.metal);
    for (let j = -2; j <= 2; j++)
      B(
        p,
        offset,
        0.042,
        j * 0.52,
        0.066,
        0.031,
        0.066,
        0x946d4e,
        M.metal,
        "cyl",
      );
  }
  const l = new T.PointLight(0xff691c, 1.14, 1.96, 2);
  l.position.y = -0.29;
  p.add(l);
}
export function debris(g, x, z, r, n = 11) {
  for (let j = 0; j < n; j++) {
    let t = 0.04 + r() ** 3 * 0.3;
    let b = B(
      g,
      x + r() * 1.3 - 0.65,
      t * 0.31,
      z + r() * 1.2 - 0.6,
      t,
      t * 0.68,
      t * 0.94,
      pick(r, tones),
      M.rock,
      "rock",
      r() * 5,
    );
    b.rotation.x = r();
  }
}

export function sconce(g, site) {
  const { x, z, nx, nz, manual } = site;
  const p = group(g, x / 2, 0, z / 2, Math.atan2(-nx, -nz));
  if (!manual) p.userData.facing = [nx, nz];
  p.name = "壁挂火把";
  const base = manual ? 0.425 : 0.285;
  B(p, 0, 1.52, base, 0.26, 0.46, 0.105, iron, M.metal);
  for (const y of [1.38, 1.66])
    B(p, 0, y, base + 0.064, 0.072, 0.072, 0.046, brass, M.metal, "rock");
  B(p, 0, 1.52, base + 0.17, 0.073, 0.086, 0.37, iron, M.metal);
  const stick = group(p, 0, 1.61, base + 0.33);
  stick.rotation.x = 0.25;
  B(stick, 0, 0, 0, 0.089, 0.7, 0.089, wood, M.wood, "cyl");
  for (let y of [-0.1, 0.22, 0.36])
    B(stick, 0, y, 0, 0.148, 0.067, 0.148, brass, M.metal, "cyl");
  B(stick, 0, 0.36, 0, 0.215, 0.157, 0.215, iron, M.metal, "bowl");
  fire(stick, 0, 0, 0.424, 0.72);
  return p;
}

export function edgeProp(g, { kind, u, v, nx, nz, mount }) {
  const p = group(g, u / 2, 0, v / 2, Math.atan2(-nx, -nz));
  if (kind === "focal") {
    p.name = "边缘火盆";
    p.scale.setScalar(0.86);
    brazier(p, 0, 0);
  } else if (kind === "altar") {
    p.name = "边缘祭桌";
    p.rotation.y -= Math.PI / 2;
    p.scale.setScalar(0.87);
    altar(p, 0, 0, true);
  } else {
    // Stand the banner on an iron staff so the cutaway never leaves it floating.
    p.name = "边缘旗帜";
    const z = mount ? 0.13 : -0.025;
    const pole = group(p, 0, 0, z);
    B(pole, 0, 0.105, 0, 0.37, 0.21, 0.37, iron, M.metal);
    B(pole, 0, 1.47, 0, 0.078, 2.78, 0.078, iron, M.metal, "cyl");
    B(pole, 0, 2.91, 0, 0.135, 0.23, 0.135, brass, M.metal, "shard");
    for (const i of [-1, 1])
      B(pole, i * 0.638, 2.735, 0.04, 0.088, 0.13, 0.115, brass, M.metal);
    const fabric = group(pole, 0, 2.735, 0.04);
    fabric.scale.y = 0.615;
    banner(fabric, 0, 0, 0, 0, 1.04);
  }
}
