// Full Christmas Fireplace Diorama Assembler, SDF Soft-Shadow/AO Lighting Baker,
// Binary .splats Serializer & Standard 3DGS .PLY Exporter

import fs from 'node:fs';
import { SplatBuilder, exportGaussianPLY } from './baker.js';
import { bakeFireplace, fireplaceShadowSDF } from './scene-fireplace.js';
import { bakeTree, treeShadowSDF } from './scene-tree.js';
import { bakeCatGiftsFloor, catGiftsShadowSDF } from './scene-cat-gifts.js';
import { clamp } from './sdf.js';

export const SCENE_CAMERA = {
  target: [-0.12, 1.48, -0.04],
  azimuth: Math.PI / 4,   // 45 deg -> camera in (+X, +Y, +Z)
  elevation: 0.49,        // ~28 deg isometric elevation
  distance: 17.4,
  fovDeg: 22,
};

export function sceneShadowSDF(x, y, z) {
  let d = fireplaceShadowSDF(x, y, z);
  const dTree = treeShadowSDF(x, y, z);
  if (dTree < d) d = dTree;
  const dCG = catGiftsShadowSDF(x, y, z);
  if (dCG < d) d = dCG;
  return d;
}

// Fast SDF ray-marched soft shadow (k = softness factor)
function marchSoftShadow(ox, oy, oz, dx, dy, dz, minT, maxT, k = 5.5) {
  let res = 1.0;
  let t = minT;
  for (let i = 0; i < 18 && t < maxT; i++) {
    const px = ox + dx * t;
    const py = oy + dy * t;
    const pz = oz + dz * t;
    const h = sceneShadowSDF(px, py, pz);
    if (h < 0.004) return 0.0;
    const s = (k * h) / t;
    if (s < res) res = s;
    t += clamp(h, 0.035, 0.35);
  }
  return clamp(res, 0.0, 1.0);
}

// Fast 4-tap SDF Ambient Occlusion along surface normal
function computeSDF_AO(x, y, z, nx, ny, nz) {
  let occ = 0.0;
  let weight = 1.0;
  const dists = [0.055, 0.13, 0.25, 0.42];
  for (let i = 0; i < dists.length; i++) {
    const hr = dists[i];
    const px = x + nx * hr;
    const py = y + ny * hr;
    const pz = z + nz * hr;
    // Include floor plane y=0 in AO for non-floor splats
    let d = sceneShadowSDF(px, py, pz);
    if (y > 0.02 && py < d) d = py;
    occ += Math.max(0, hr - d) * weight;
    weight *= 0.65;
  }
  return clamp(1.0 - occ * 1.65, 0.24, 1.0);
}

/**
 * Bake all scene modules and pre-compute Ink-Studio-style static multi-light shading,
 * SDF ray-marched soft shadows, and SDF contact ambient occlusion directly onto each splat.
 */
export function buildBakedScene() {
  const t0 = Date.now();
  const builder = new SplatBuilder();

  bakeCatGiftsFloor(builder);
  bakeFireplace(builder);
  bakeTree(builder);

  const splats = builder.splats;
  const tGeo = Date.now();

  // Isometric camera view direction (from scene toward camera)
  const ce = Math.cos(SCENE_CAMERA.elevation);
  const viewX = Math.sin(SCENE_CAMERA.azimuth) * ce;
  const viewY = Math.sin(SCENE_CAMERA.elevation);
  const viewZ = Math.cos(SCENE_CAMERA.azimuth) * ce;

  // Primary key light (top-left-front warm studio light matching reference)
  const keyLen = Math.hypot(-0.68, 0.70, 0.24);
  const kx = -0.68 / keyLen, ky = 0.70 / keyLen, kz = 0.24 / keyLen;
  const keyCol = [1.18, 1.05, 0.85];

  // Warm right-front fill bounce so fireplace right brick wall & cream gift stay richly lit
  const fillLen = Math.hypot(0.75, 0.45, 0.48);
  const bfx = 0.75 / fillLen, bfy = 0.45 / fillLen, bfz = 0.48 / fillLen;
  const fillCol = [0.46, 0.31, 0.20];

  // Fireplace warm point light (inside firebox opening)
  const firePos = [0.65, 0.65, -1.10];
  const fireCol = [1.22, 0.64, 0.20];

  // Two mantle candle point lights
  const candle1 = [-0.15, 2.94, -1.24];
  const candle2 = [1.45, 2.94, -1.24];
  const candleCol = [1.18, 0.88, 0.42];

  // Warm cozy ambient bounce
  const ambUp = [0.34, 0.27, 0.21];
  const ambDown = [0.22, 0.14, 0.09];

  for (let i = 0; i < splats.length; i++) {
    const s = splats[i];

    // Pure emissive flames/embers keep vivid self-illumination
    if (s.emissive >= 1.2) {
      s.r = clamp(s.r * 1.18, 0, 1);
      s.g = clamp(s.g * 1.14, 0, 1);
      s.b = clamp(s.b * 1.08, 0, 1);
      continue;
    }

    const { x, y, z, nx, ny, nz, matId, roughness } = s;
    const isFloor = matId === 1;

    // 1. SDF Ambient Occlusion (gentle contact darkening, never muddy)
    const ao = isFloor
      ? clamp(sceneShadowSDF(x, y + 0.04, z) * 2.4 + 0.44, 0.34, 1.0)
      : clamp(computeSDF_AO(x, y, z, nx, ny, nz) * 0.78 + 0.22, 0.38, 1.0);

    // 2. Key Directional Light + Soft Shadow
    const ndlKey = Math.max(0, nx * kx + ny * ky + nz * kz);
    const keyWrap = clamp((nx * kx + ny * ky + nz * kz + 0.30) / 1.30, 0, 1);
    let keyShadow = 1.0;
    if (ndlKey > 0.02) {
      keyShadow = marchSoftShadow(
        x + nx * 0.035,
        y + ny * 0.035,
        z + nz * 0.035,
        kx, ky, kz,
        0.06, 5.5,
        isFloor ? 6.0 : 4.2
      );
      if (!isFloor) keyShadow = 0.48 + 0.52 * keyShadow;
    }

    // 2b. Warm fill bounce
    const fillWrap = clamp((nx * bfx + ny * bfy + nz * bfz + 0.35) / 1.35, 0, 1);

    // 3. Fireplace Point Light + Soft Shadow
    const fx = firePos[0] - x, fy = firePos[1] - y, fz = firePos[2] - z;
    const fDist2 = fx * fx + fy * fy + fz * fz;
    const fDist = Math.sqrt(fDist2) || 1e-4;
    const fdx = fx / fDist, fdy = fy / fDist, fdz = fz / fDist;
    const fAtten = 2.85 / (1.0 + 0.32 * fDist2);
    const fNdl = clamp((nx * fdx + ny * fdy + nz * fdz + 0.32) / 1.32, 0, 1);

    let fShadow = 1.0;
    if (fAtten > 0.04 && fNdl > 0.02 && fDist > 0.45) {
      if (!(x > 0.02 && x < 1.28 && z < -1.0 && y < 1.3)) {
        fShadow = marchSoftShadow(
          x + nx * 0.04,
          y + ny * 0.04,
          z + nz * 0.04,
          fdx, fdy, fdz,
          0.08, Math.max(0.1, fDist - 0.35),
          4.0
        );
        if (!isFloor) fShadow = 0.40 + 0.60 * fShadow;
      }
    }

    // 4. Candle Point Lights
    const c1d2 = (candle1[0] - x) ** 2 + (candle1[1] - y) ** 2 + (candle1[2] - z) ** 2;
    const c2d2 = (candle2[0] - x) ** 2 + (candle2[1] - y) ** 2 + (candle2[2] - z) ** 2;
    const c1d = Math.sqrt(c1d2) || 1e-4;
    const c2d = Math.sqrt(c2d2) || 1e-4;
    const c1Ndl = clamp((nx * (candle1[0] - x) + ny * (candle1[1] - y) + nz * (candle1[2] - z)) / c1d * 0.65 + 0.35, 0, 1);
    const c2Ndl = clamp((nx * (candle2[0] - x) + ny * (candle2[1] - y) + nz * (candle2[2] - z)) / c2d * 0.65 + 0.35, 0, 1);
    const candleLight = (0.72 / (1.0 + 1.8 * c1d2)) * c1Ndl + (0.72 / (1.0 + 1.8 * c2d2)) * c2Ndl;

    // 5. Specular highlight (gleaming ornaments, gold star, bells, ribbons)
    let specR = 0, specG = 0, specB = 0;
    if (roughness < 0.55) {
      const shininess = Math.pow(2, (1.0 - roughness) * 6.5 + 1.5);
      let hx = kx + viewX, hy = ky + viewY, hz = kz + viewZ;
      let hl = Math.hypot(hx, hy, hz) || 1;
      const specKey = Math.pow(Math.max(0, (nx * hx + ny * hy + nz * hz) / hl), shininess) * (1.0 - roughness) * 1.15 * keyShadow;
      hx = fdx + viewX; hy = fdy + viewY; hz = fdz + viewZ;
      hl = Math.hypot(hx, hy, hz) || 1;
      const specFire = Math.pow(Math.max(0, (nx * hx + ny * hy + nz * hz) / hl), shininess * 0.65) * (1.0 - roughness) * fAtten * 0.65 * fShadow;

      specR = specKey * keyCol[0] + specFire * fireCol[0];
      specG = specKey * keyCol[1] + specFire * fireCol[1];
      specB = specKey * keyCol[2] + specFire * fireCol[2];
    }

    const upMix = ny * 0.5 + 0.5;
    const ambR = (ambDown[0] + (ambUp[0] - ambDown[0]) * upMix) * ao;
    const ambG = (ambDown[1] + (ambUp[1] - ambDown[1]) * upMix) * ao;
    const ambB = (ambDown[2] + (ambUp[2] - ambDown[2]) * upMix) * ao;

    const keyFactor = keyWrap * keyShadow * (isFloor ? 0.92 : 0.96);
    const fireFactor = fNdl * fAtten * fShadow * (isFloor ? 0.88 : 0.72);
    const fillFactor = fillWrap * (isFloor ? 0.35 : 0.78) * ao;

    const lr = ambR + keyCol[0] * keyFactor + fillCol[0] * fillFactor + fireCol[0] * fireFactor + candleCol[0] * candleLight + s.emissive * 1.05;
    const lg = ambG + keyCol[1] * keyFactor + fillCol[1] * fillFactor + fireCol[1] * fireFactor + candleCol[1] * candleLight + s.emissive * 0.92;
    const lb = ambB + keyCol[2] * keyFactor + fillCol[2] * fillFactor + fireCol[2] * fireFactor + candleCol[2] * candleLight + s.emissive * 0.72;

    // Floor spotlight radial vignette so warm golden pool glows broadly before dithering to pure black
    let floorVig = 1.0;
    if (isFloor) {
      const fr = Math.hypot((x - 0.0) / 1.12, (z - 0.12) / 1.04);
      const radial = clamp(1.0 - Math.pow(Math.max(0, fr - 0.65) / 3.75, 2.35), 0, 1);
      const floorShad = 0.52 + 0.48 * Math.min(keyShadow, 0.45 + 0.55 * fShadow);
      floorVig = radial * floorShad * 1.18;
    }

    const outR = (s.r * lr + specR) * floorVig;
    const outG = (s.g * lg + specG) * floorVig;
    const outB = (s.b * lb + specB) * floorVig;

    // Filmic-ish warm soft-clip keeping vibrant saturation
    s.r = clamp(outR / (1.0 + outR * 0.16), 0, 1);
    s.g = clamp(outG / (1.0 + outG * 0.16), 0, 1);
    s.b = clamp(outB / (1.0 + outB * 0.16), 0, 1);
  }

  const tLight = Date.now();
  return {
    splats,
    stats: {
      count: splats.length,
      geoMs: tGeo - t0,
      lightMs: tLight - tGeo,
      totalMs: tLight - t0,
    },
  };
}

/**
 * Write compact binary `.splats` file matching WebGL2 viewer contract:
 * Header: Uint32[4] = [0x53504C54 ("SPLT"), count, 16, 1]
 * Body: Float32[count * 16]
 */
export function writeBinarySplats(splats, outPath) {
  const n = splats.length;
  const stride = 16;
  const buf = Buffer.alloc(16 + n * stride * 4);
  buf.writeUInt32LE(0x53504c54, 0);
  buf.writeUInt32LE(n, 4);
  buf.writeUInt32LE(stride, 8);
  buf.writeUInt32LE(1, 12);

  const view = new DataView(buf.buffer, buf.byteOffset + 16, n * stride * 4);
  let o = 0;
  for (let i = 0; i < n; i++) {
    const s = splats[i];
    const phaseInt = Math.floor(clamp(s.animPhase ?? 0, 0, 6.283) * 100);
    const packedMeta = (s.matId & 255) + ((s.animTag & 255) * 256) + (phaseInt * 65536);
    const vals = [
      s.x, s.y, s.z,
      s.nx, s.ny, s.nz,
      s.sx, s.sy, s.sz,
      s.r, s.g, s.b,
      s.opacity, s.emissive, s.roughness, packedMeta,
    ];
    for (let j = 0; j < 16; j++) {
      view.setFloat32(o, vals[j], true);
      o += 4;
    }
  }
  fs.writeFileSync(outPath, buf);
  return buf.byteLength;
}

export { exportGaussianPLY };
