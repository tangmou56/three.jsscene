// Headless Node.js CLI Baker + Pixel-Art & Raw 3D Gaussian Splat PNG Renderer
// Zero external dependencies (uses built-in node:zlib for PNG encoding)

import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { buildBakedScene, writeBinarySplats, exportGaussianPLY, SCENE_CAMERA } from './scene.js';
import { clamp, hexRGB } from './sdf.js';

// --- Curated Cozy Retro Christmas 56-Color Palette (OKLab-matched, warm tabby greys & vibrant Christmas tones) ---
const PALETTE_HEX = [
  // Deep void & warm dark terracotta / shadows
  '#000000', '#120704', '#261008', '#421a0c', '#632610', '#873314', '#ac421a', '#ce5724',
  '#e67234', '#f49548', '#fcbd68', '#fee29c', '#fff9da',
  // Warm wood, spotlight ochre floor & cream gift/candle ramp
  '#2c140a', '#522814', '#7e431e', '#aa612a', '#cf8238', '#e6a34c', '#f3c372', '#edd4a8',
  '#f7e6c8', '#fff4e2',
  // Lush pine tree & holly greens (deep forest to sunlit yellow-green tips)
  '#0d1e0a', '#173410', '#234c16', '#33681c', '#488422', '#68a228', '#8ec030', '#b8d642', '#dbe46c',
  // Festive crimson reds & glowing fire oranges/yellows
  '#4c0a0a', '#7e1210', '#b21a16', '#da281c', '#f24226', '#ff6c1e', '#ffa222', '#ffd238', '#fff296',
  // Warm neutral/silver tabby cat fur & charcoal stripes (no cold blue cast!)
  '#1e1c1c', '#383434', '#585352', '#7e7876', '#a49e9a', '#cac5c0', '#eae6e0',
  // Gleaming metallic gold (star, bells, ribbons, ornaments) & soft nose/ear pink
  '#8c5210', '#bc7816', '#e4a220', '#f8c834', '#ffe268', '#d99288', '#eab4aa', '#2b1a16',
];

function srgbToLinear(c) {
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

function rgbToOKLab(r, g, b) {
  const lr = srgbToLinear(clamp(r, 0, 1));
  const lg = srgbToLinear(clamp(g, 0, 1));
  const lb = srgbToLinear(clamp(b, 0, 1));
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
  return [
    0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s,
  ];
}

const PALETTE_RGB = PALETTE_HEX.map(hexRGB);
const PALETTE_LAB = PALETTE_RGB.map(([r, g, b]) => rgbToOKLab(r, g, b));

const BAYER4 = [
   0 / 16,  8 / 16,  2 / 16, 10 / 16,
  12 / 16,  4 / 16, 14 / 16,  6 / 16,
   3 / 16, 11 / 16,  1 / 16,  9 / 16,
  15 / 16,  7 / 16, 13 / 16,  5 / 16,
];

function nearestPaletteColor(r, g, b) {
  const [L, A, B] = rgbToOKLab(r, g, b);
  let best = 0;
  let bestDist = Infinity;
  for (let i = 0; i < PALETTE_LAB.length; i++) {
    const p = PALETTE_LAB[i];
    const dL = (L - p[0]) * 1.15;
    const dA = A - p[1];
    const dB = B - p[2];
    const d = dL * dL + dA * dA + dB * dB;
    if (d < bestDist) {
      bestDist = d;
      best = i;
    }
  }
  return PALETTE_RGB[best];
}

// --- Pure JS PNG Encoder (RGBA 8-bit) ---
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const t = Buffer.from(type, 'ascii');
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
  return Buffer.concat([len, t, data, crc]);
}

function writePNG(outPath, width, height, rgba) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0; // filter None
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  const idat = zlib.deflateSync(raw, { level: 6 });
  const png = Buffer.concat([
    sig,
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', idat),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
  fs.writeFileSync(outPath, png);
}

// --- Camera & 3D Surfel Projection ---
function buildCamera(cam, width, height) {
  const { target, azimuth, elevation, distance, fovDeg } = cam;
  const ce = Math.cos(elevation);
  const eye = [
    target[0] + Math.sin(azimuth) * ce * distance,
    target[1] + Math.sin(elevation) * distance,
    target[2] + Math.cos(azimuth) * ce * distance,
  ];
  const f = [target[0] - eye[0], target[1] - eye[1], target[2] - eye[2]];
  const fl = Math.hypot(f[0], f[1], f[2]);
  f[0] /= fl; f[1] /= fl; f[2] /= fl;

  // right = normalize(cross(f, up))
  const r = [f[1] * 0 - f[2] * 1, f[2] * 0 - f[0] * 0, f[0] * 1 - f[1] * 0];
  const rl = Math.hypot(r[0], r[1], r[2]);
  r[0] /= rl; r[1] /= rl; r[2] /= rl;

  // up = cross(r, f)
  const u = [
    r[1] * f[2] - r[2] * f[1],
    r[2] * f[0] - r[0] * f[2],
    r[0] * f[1] - r[1] * f[0],
  ];

  const focalY = (height * 0.5) / Math.tan((fovDeg * Math.PI) / 360);
  const focalX = focalY;
  return { eye, f, r, u, focalX, focalY, cx: width * 0.5, cy: height * 0.5 };
}

function renderPixelArtSplats(splats, width, height, { ditherStrength = 0.55, quantize = true, upscale = 2 } = {}) {
  const cam = buildCamera(SCENE_CAMERA, width, height);
  const nPix = width * height;
  const colR = new Float32Array(nPix);
  const colG = new Float32Array(nPix);
  const colB = new Float32Array(nPix);
  const depthBuf = new Float32Array(nPix).fill(1e9);
  const matBuf = new Int16Array(nPix).fill(-1);
  const glowR = new Float32Array(nPix);
  const glowG = new Float32Array(nPix);
  const glowB = new Float32Array(nPix);

  // Separate opaque surfels vs emissive/translucent flame splats
  const emissiveList = [];

  for (let i = 0; i < splats.length; i++) {
    const s = splats[i];
    const vx = s.x - cam.eye[0];
    const vy = s.y - cam.eye[1];
    const vz = s.z - cam.eye[2];
    const zCam = vx * cam.f[0] + vy * cam.f[1] + vz * cam.f[2];
    if (zCam <= 0.5) continue;

    const xCam = vx * cam.r[0] + vy * cam.r[1] + vz * cam.r[2];
    const yCam = vx * cam.u[0] + vy * cam.u[1] + vz * cam.u[2];
    const sx = cam.cx + (xCam / zCam) * cam.focalX;
    const sy = cam.cy - (yCam / zCam) * cam.focalY;

    // Project oriented 3D surfel axes to 2D ellipse radii (generous overlap prevents holes/speckle)
    const pxScale = cam.focalY / zCam;
    const radWorld = Math.max(s.sx, s.sy) * 1.38;
    const radPx = Math.max(0.95, radWorld * pxScale);

    if (s.emissive >= 1.15 || s.opacity < 0.72) {
      emissiveList.push({ s, sx, sy, zCam, radPx });
      continue;
    }

    const x0 = Math.max(0, Math.floor(sx - radPx));
    const x1 = Math.min(width - 1, Math.ceil(sx + radPx));
    const y0 = Math.max(0, Math.floor(sy - radPx));
    const y1 = Math.min(height - 1, Math.ceil(sy + radPx));

    const nDotV = Math.abs(s.nx * cam.f[0] + s.ny * cam.f[1] + s.nz * cam.f[2]);
    const invR2 = 1.0 / (radPx * radPx);

    for (let py = y0; py <= y1; py++) {
      const dy = py + 0.5 - sy;
      const row = py * width;
      for (let px = x0; px <= x1; px++) {
        const dx = px + 0.5 - sx;
        const r2 = (dx * dx + dy * dy) * invR2;
        if (r2 > 1.0) continue;
        // Center-preferring depth so closest-center surfel wins cleanly without z-fighting speckle
        const z = zCam + r2 * 0.028 * (1.25 - 0.5 * nDotV);
        const idx = row + px;
        if (z < depthBuf[idx]) {
          depthBuf[idx] = z;
          colR[idx] = s.r;
          colG[idx] = s.g;
          colB[idx] = s.b;
          matBuf[idx] = s.matId;
        }
      }
    }
  }

  // Sort emissive/translucent splats back-to-front and blend
  emissiveList.sort((a, b) => b.zCam - a.zCam);
  for (let i = 0; i < emissiveList.length; i++) {
    const { s, sx, sy, zCam, radPx } = emissiveList[i];
    const isFlame = s.emissive >= 1.15;
    const drawR = isFlame ? radPx * 1.35 : radPx * 1.1;
    const x0 = Math.max(0, Math.floor(sx - drawR));
    const x1 = Math.min(width - 1, Math.ceil(sx + drawR));
    const y0 = Math.max(0, Math.floor(sy - drawR));
    const y1 = Math.min(height - 1, Math.ceil(sy + drawR));
    const invR2 = 1.0 / (drawR * drawR);

    for (let py = y0; py <= y1; py++) {
      const dy = py + 0.5 - sy;
      const row = py * width;
      for (let px = x0; px <= x1; px++) {
        const dx = px + 0.5 - sx;
        const r2 = (dx * dx + dy * dy) * invR2;
        if (r2 > 1.0) continue;
        const idx = row + px;
        if (zCam > depthBuf[idx] + 0.08) continue;

        if (isFlame) {
          const w = Math.exp(-2.4 * r2) * s.opacity;
          const a = clamp(w * 0.85, 0, 1);
          colR[idx] = clamp(colR[idx] * (1 - a) + s.r * a * 1.15, 0, 1.3);
          colG[idx] = clamp(colG[idx] * (1 - a) + s.g * a * 1.12, 0, 1.3);
          colB[idx] = clamp(colB[idx] * (1 - a) + s.b * a * 1.05, 0, 1.3);
          glowR[idx] += s.r * w * 0.45;
          glowG[idx] += s.g * w * 0.35;
          glowB[idx] += s.b * w * 0.18;
        } else {
          // Floor vignette translucent surfels
          if (zCam < depthBuf[idx]) {
            const a = s.opacity;
            colR[idx] = colR[idx] * (1 - a) + s.r * a;
            colG[idx] = colG[idx] * (1 - a) + s.g * a;
            colB[idx] = colB[idx] * (1 - a) + s.b * a;
            depthBuf[idx] = zCam;
            matBuf[idx] = s.matId;
          }
        }
      }
    }
  }

  // Subtle warm bloom blur on emissive glow buffer (separable 5-tap)
  const bloomR = new Float32Array(nPix);
  const bloomG = new Float32Array(nPix);
  const bloomB = new Float32Array(nPix);
  const kRad = 4;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let sr = 0, sg = 0, sb = 0, sw = 0;
      for (let d = -kRad; d <= kRad; d++) {
        const xx = clamp(x + d, 0, width - 1);
        const w = 1 - Math.abs(d) / (kRad + 1);
        const idx = y * width + xx;
        sr += glowR[idx] * w; sg += glowG[idx] * w; sb += glowB[idx] * w; sw += w;
      }
      const idx = y * width + x;
      bloomR[idx] = sr / sw; bloomG[idx] = sg / sw; bloomB[idx] = sb / sw;
    }
  }
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let sr = 0, sg = 0, sb = 0, sw = 0;
      for (let d = -kRad; d <= kRad; d++) {
        const yy = clamp(y + d, 0, height - 1);
        const w = 1 - Math.abs(d) / (kRad + 1);
        const idx = yy * width + x;
        sr += bloomR[idx] * w; sg += bloomG[idx] * w; sb += bloomB[idx] * w; sw += w;
      }
      const idx = y * width + x;
      colR[idx] = clamp(colR[idx] + (sr / sw) * 0.32, 0, 1);
      colG[idx] = clamp(colG[idx] + (sg / sw) * 0.28, 0, 1);
      colB[idx] = clamp(colB[idx] + (sb / sw) * 0.16, 0, 1);
    }
  }

  // Pixel-art post-processing: subtle depth silhouette outline + 4x4 Bayer dithering + OKLab palette quantization
  const lowRgba = Buffer.alloc(width * height * 4);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = y * width + x;
      let r = colR[idx];
      let g = colG[idx];
      let b = colB[idx];

      // Subtle depth silhouette darkening on non-floor foreground silhouettes
      const z0 = depthBuf[idx];
      const m0 = matBuf[idx];
      if (z0 < 1e8 && m0 > 1 && m0 !== 14) {
        let edge = 0;
        const nbs = [
          x > 0 ? idx - 1 : idx,
          x < width - 1 ? idx + 1 : idx,
          y > 0 ? idx - width : idx,
          y < height - 1 ? idx + width : idx,
        ];
        for (let k = 0; k < 4; k++) {
          const zn = depthBuf[nbs[k]];
          if (zn - z0 > 0.45) edge = Math.max(edge, 1);
        }
        if (edge > 0) {
          r *= 0.52;
          g *= 0.48;
          b *= 0.45;
        }
      }

      // 4x4 Bayer ordered dithering
      const bayer = BAYER4[(y & 3) * 4 + (x & 3)] - 0.5;
      const dAmp = ditherStrength * 0.085;
      r = clamp(r + bayer * dAmp, 0, 1);
      g = clamp(g + bayer * dAmp, 0, 1);
      b = clamp(b + bayer * dAmp, 0, 1);

      if (quantize) {
        const q = nearestPaletteColor(r, g, b);
        r = q[0]; g = q[1]; b = q[2];
      }

      const o = idx * 4;
      lowRgba[o + 0] = Math.round(clamp(r, 0, 1) * 255);
      lowRgba[o + 1] = Math.round(clamp(g, 0, 1) * 255);
      lowRgba[o + 2] = Math.round(clamp(b, 0, 1) * 255);
      lowRgba[o + 3] = 255;
    }
  }

  // Nearest-neighbor integer upscale for crisp pixel-art display
  const outW = width * upscale;
  const outH = height * upscale;
  const outRgba = Buffer.alloc(outW * outH * 4);
  for (let y = 0; y < outH; y++) {
    const sy = Math.floor(y / upscale);
    for (let x = 0; x < outW; x++) {
      const sx = Math.floor(x / upscale);
      const si = (sy * width + sx) * 4;
      const di = (y * outW + x) * 4;
      outRgba[di + 0] = lowRgba[si + 0];
      outRgba[di + 1] = lowRgba[si + 1];
      outRgba[di + 2] = lowRgba[si + 2];
      outRgba[di + 3] = 255;
    }
  }
  return { width: outW, height: outH, rgba: outRgba };
}

function renderRawGaussianSplats(splats, width, height) {
  const cam = buildCamera(SCENE_CAMERA, width, height);
  const projected = [];

  for (let i = 0; i < splats.length; i++) {
    const s = splats[i];
    const vx = s.x - cam.eye[0];
    const vy = s.y - cam.eye[1];
    const vz = s.z - cam.eye[2];
    const zCam = vx * cam.f[0] + vy * cam.f[1] + vz * cam.f[2];
    if (zCam <= 0.5) continue;
    const xCam = vx * cam.r[0] + vy * cam.r[1] + vz * cam.r[2];
    const yCam = vx * cam.u[0] + vy * cam.u[1] + vz * cam.u[2];
    const sx = cam.cx + (xCam / zCam) * cam.focalX;
    const sy = cam.cy - (yCam / zCam) * cam.focalY;
    const radPx = Math.max(1.2, Math.max(s.sx, s.sy) * 1.65 * (cam.focalY / zCam));
    projected.push({ s, sx, sy, zCam, radPx });
  }

  // Back-to-front Gaussian splat sorting
  projected.sort((a, b) => b.zCam - a.zCam);

  const nPix = width * height;
  const colR = new Float32Array(nPix);
  const colG = new Float32Array(nPix);
  const colB = new Float32Array(nPix);

  for (let i = 0; i < projected.length; i++) {
    const { s, sx, sy, radPx } = projected[i];
    const x0 = Math.max(0, Math.floor(sx - radPx));
    const x1 = Math.min(width - 1, Math.ceil(sx + radPx));
    const y0 = Math.max(0, Math.floor(sy - radPx));
    const y1 = Math.min(height - 1, Math.ceil(sy + radPx));
    const invR2 = 1.0 / (radPx * radPx);

    for (let py = y0; py <= y1; py++) {
      const dy = py + 0.5 - sy;
      const row = py * width;
      for (let px = x0; px <= x1; px++) {
        const dx = px + 0.5 - sx;
        const r2 = (dx * dx + dy * dy) * invR2;
        if (r2 > 1.0) continue;
        const a = Math.exp(-3.0 * r2) * s.opacity * 0.9;
        const idx = row + px;
        colR[idx] = colR[idx] * (1 - a) + s.r * a;
        colG[idx] = colG[idx] * (1 - a) + s.g * a;
        colB[idx] = colB[idx] * (1 - a) + s.b * a;
      }
    }
  }

  const rgba = Buffer.alloc(nPix * 4);
  for (let i = 0; i < nPix; i++) {
    const o = i * 4;
    rgba[o + 0] = Math.round(clamp(colR[i], 0, 1) * 255);
    rgba[o + 1] = Math.round(clamp(colG[i], 0, 1) * 255);
    rgba[o + 2] = Math.round(clamp(colB[i], 0, 1) * 255);
    rgba[o + 3] = 255;
  }
  return { width, height, rgba };
}

// --- CLI Main ---
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1')), '..');
const pubDir = root;
const renderDir = path.join(root, 'renders');
fs.mkdirSync(renderDir, { recursive: true });

console.log('Baking SDF Christmas Fireplace Diorama into 3D Gaussian Splats...');
const { splats, stats } = buildBakedScene();
console.log(`Baked ${stats.count.toLocaleString()} splats (SDF geometry: ${stats.geoMs}ms, SDF shadows/AO/lighting: ${stats.lightMs}ms)`);

const splatBytes = writeBinarySplats(splats, path.join(pubDir, 'scene.splats'));
console.log(`Wrote public/scene.splats (${(splatBytes / 1024 / 1024).toFixed(2)} MB)`);

const plyBuf = exportGaussianPLY(splats);
fs.writeFileSync(path.join(pubDir, 'scene.ply'), plyBuf);
console.log(`Wrote public/scene.ply (${(plyBuf.byteLength / 1024 / 1024).toFixed(2)} MB)`);

const tR1 = Date.now();
const pxImg = renderPixelArtSplats(splats, 640, 426, { ditherStrength: 0.58, quantize: true, upscale: 2 });
writePNG(path.join(renderDir, 'pixel-art-splat.png'), pxImg.width, pxImg.height, pxImg.rgba);
console.log(`Rendered renders/pixel-art-splat.png (${pxImg.width}x${pxImg.height}) in ${Date.now() - tR1}ms`);

const tR2 = Date.now();
const rawImg = renderRawGaussianSplats(splats, 960, 640);
writePNG(path.join(renderDir, 'raw-gaussian-splat.png'), rawImg.width, rawImg.height, rawImg.rgba);
console.log(`Rendered renders/raw-gaussian-splat.png (${rawImg.width}x${rawImg.height}) in ${Date.now() - tR2}ms`);
