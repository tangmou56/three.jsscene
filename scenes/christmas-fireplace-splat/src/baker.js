// SDF-to-3D-Gaussian-Splat Baker & .PLY Exporter (Ink Studio / @JungleSilicon style)
// Samples SDF iso-surfaces and volumetric emitters into oriented 3D Gaussian surfels/splats,
// storing them in compact structured arrays ready for WebGL2, CPU Pixel-Art rasterization, and .ply export.

import { estimateNormal, hash3, clamp } from './sdf.js';

/**
 * Each splat object emitted during baking:
 * {
 *   x, y, z,          // 3D world center
 *   nx, ny, nz,       // surface normal (for lighting & surfel orientation)
 *   sx, sy, sz,       // 3D Gaussian scale (tangent1, tangent2, normal-thickness)
 *   r, g, b,          // linear/sRGB base albedo [0..1]
 *   opacity,          // [0..1]
 *   emissive,         // [0..2.5] self-illumination (fire, candle flames, glows)
 *   roughness,        // [0..1] specular tightness (low = glossy ornament/gold)
 *   matId,            // integer material ID (used for pixel-art material voting & outlines)
 *   animTag,          // 0=static, 1=fire, 2=candleFlame, 3=catBreath, 4=stockingSway, 5=ember, 6=starGlow
 *   animPhase         // per-splat random/spatial phase [0..6.28]
 * }
 */

export class SplatBuilder {
  constructor() {
    this.splats = [];
  }

  add(s) {
    this.splats.push({
      x: s.x,
      y: s.y,
      z: s.z,
      nx: s.nx ?? 0,
      ny: s.ny ?? 1,
      nz: s.nz ?? 0,
      sx: s.sx ?? 0.04,
      sy: s.sy ?? 0.04,
      sz: s.sz ?? 0.015,
      r: clamp(s.r ?? 1, 0, 1),
      g: clamp(s.g ?? 1, 0, 1),
      b: clamp(s.b ?? 1, 0, 1),
      opacity: clamp(s.opacity ?? 1, 0.02, 1),
      emissive: s.emissive ?? 0,
      roughness: s.roughness ?? 0.85,
      matId: s.matId ?? 0,
      animTag: s.animTag ?? 0,
      animPhase: s.animPhase ?? 0,
    });
  }

  /**
   * Sample an SDF object's iso-surface on a jittered 3D grid, snap candidate points onto
   * the zero-level surface via Newton projection, and emit flat oriented Gaussian surfels.
   *
   * @param {Object} opts
   * @param {[number,number,number]} opts.min - bounding box min [x,y,z]
   * @param {[number,number,number]} opts.max - bounding box max [x,y,z]
   * @param {number} opts.step - sampling grid spacing (smaller = denser splats)
   * @param {function(x,y,z): number} opts.sdf - returns signed distance
   * @param {function(x,y,z,nx,ny,nz): Object|null} opts.shade - returns {r,g,b,roughness?,emissive?,opacity?,matId?,animTag?,animPhase?,scaleMul?}
   * @param {number} [opts.splatMul=0.78] - radius multiplier relative to step
   * @param {number} [opts.jitter=0.32] - sub-voxel jitter to prevent Moire patterns
   * @param {number} [opts.thickness=0.35] - normal-axis thickness ratio (flat surfel)
   * @param {boolean} [opts.cullBack=false] - optionally skip splats facing away from isometric camera (+1,+0.76,+1)
   */
  bakeSDF(opts) {
    const {
      min,
      max,
      step,
      sdf,
      shade,
      splatMul = 0.82,
      jitter = 0.3,
      thickness = 0.35,
      cullBack = false,
    } = opts;

    const band = step * 0.92;
    const rad = step * splatMul;
    const thick = rad * thickness;

    // Isometric camera direction (+1, +0.76, +1) normalized
    const camLen = Math.hypot(1, 0.76, 1);
    const cdx = 1 / camLen, cdy = 0.76 / camLen, cdz = 1 / camLen;

    const nxCount = Math.ceil((max[0] - min[0]) / step);
    const nyCount = Math.ceil((max[1] - min[1]) / step);
    const nzCount = Math.ceil((max[2] - min[2]) / step);

    for (let ix = 0; ix <= nxCount; ix++) {
      const bx = min[0] + ix * step;
      for (let iy = 0; iy <= nyCount; iy++) {
        const by = min[1] + iy * step;
        for (let iz = 0; iz <= nzCount; iz++) {
          const bz = min[2] + iz * step;

          const d0 = sdf(bx, by, bz);
          if (Math.abs(d0) > band) continue;

          // Deterministic sub-cell jitter
          const jx = (hash3(ix * 1.13, iy * 2.17, iz * 3.11) - 0.5) * jitter * step;
          const jy = (hash3(ix * 2.31, iy * 1.71, iz * 4.07) - 0.5) * jitter * step;
          const jz = (hash3(ix * 3.73, iy * 4.19, iz * 1.37) - 0.5) * jitter * step;

          let px = bx + jx;
          let py = by + jy;
          let pz = bz + jz;

          // 2-step Newton projection onto SDF = 0 surface
          let d = sdf(px, py, pz);
          if (Math.abs(d) > band * 1.15) continue;

          let [nx, ny, nz] = estimateNormal(sdf, px, py, pz, Math.max(0.0025, step * 0.12));
          px -= nx * d;
          py -= ny * d;
          pz -= nz * d;

          const d2 = sdf(px, py, pz);
          if (Math.abs(d2) > step * 0.45) {
            px -= nx * d2;
            py -= ny * d2;
            pz -= nz * d2;
          }
          if (Math.abs(sdf(px, py, pz)) > step * 0.38) continue;

          [nx, ny, nz] = estimateNormal(sdf, px, py, pz, Math.max(0.0025, step * 0.1));

          if (cullBack) {
            const ndc = nx * cdx + ny * cdy + nz * cdz;
            if (ndc < -0.35) continue;
          }

          const mat = shade(px, py, pz, nx, ny, nz);
          if (!mat) continue;

          const sm = mat.scaleMul ?? 1.0;
          this.add({
            x: px,
            y: py,
            z: pz,
            nx,
            ny,
            nz,
            sx: rad * sm,
            sy: rad * sm,
            sz: thick * sm,
            r: mat.r,
            g: mat.g,
            b: mat.b,
            opacity: mat.opacity ?? 1.0,
            emissive: mat.emissive ?? 0.0,
            roughness: mat.roughness ?? 0.85,
            matId: mat.matId ?? 0,
            animTag: mat.animTag ?? 0,
            animPhase: mat.animPhase ?? hash3(px * 13.7, py * 17.3, pz * 19.1) * Math.PI * 2,
          });
        }
      }
    }
  }

  /**
   * Pack splats into a compact Float32Array (16 floats per splat) for fast WebGL2 / browser transfer.
   * Layout per splat (stride = 16):
   * [0..2]: x, y, z
   * [3..5]: nx, ny, nz
   * [6..8]: sx, sy, sz
   * [9..11]: r, g, b
   * [12]: opacity
   * [13]: emissive
   * [14]: roughness
   * [15]: packed meta (matId + animTag * 256 + floor(animPhase*10) * 65536) — or stored separately
   */
  packFloat32() {
    const n = this.splats.length;
    const stride = 16;
    const data = new Float32Array(n * stride);
    const meta = new Float32Array(n * 3); // [matId, animTag, animPhase]
    for (let i = 0; i < n; i++) {
      const s = this.splats[i];
      const o = i * stride;
      data[o + 0] = s.x;
      data[o + 1] = s.y;
      data[o + 2] = s.z;
      data[o + 3] = s.nx;
      data[o + 4] = s.ny;
      data[o + 5] = s.nz;
      data[o + 6] = s.sx;
      data[o + 7] = s.sy;
      data[o + 8] = s.sz;
      data[o + 9] = s.r;
      data[o + 10] = s.g;
      data[o + 11] = s.b;
      data[o + 12] = s.opacity;
      data[o + 13] = s.emissive;
      data[o + 14] = s.roughness;
      data[o + 15] = s.matId;
      const m = i * 3;
      meta[m + 0] = s.matId;
      meta[m + 1] = s.animTag;
      meta[m + 2] = s.animPhase;
    }
    return { count: n, stride, data, meta };
  }
}

/**
 * Export splats to standard 3D Gaussian Splatting binary little-endian .PLY format
 * (compatible with SuperSplat, antimatter15/splat, Luma, etc.)
 */
export function exportGaussianPLY(splats) {
  const SH_C0 = 0.28209479177387814;
  const header = [
    'ply',
    'format binary_little_endian 1.0',
    `element vertex ${splats.length}`,
    'property float x',
    'property float y',
    'property float z',
    'property float nx',
    'property float ny',
    'property float nz',
    'property float f_dc_0',
    'property float f_dc_1',
    'property float f_dc_2',
    'property float opacity',
    'property float scale_0',
    'property float scale_1',
    'property float scale_2',
    'property float rot_0',
    'property float rot_1',
    'property float rot_2',
    'property float rot_3',
    'end_header\n',
  ].join('\n');

  const headerBytes = Buffer.from(header, 'ascii');
  const floatsPerVertex = 17;
  const bodyBytes = Buffer.alloc(splats.length * floatsPerVertex * 4);
  const view = new DataView(bodyBytes.buffer, bodyBytes.byteOffset, bodyBytes.byteLength);

  let offset = 0;
  for (let i = 0; i < splats.length; i++) {
    const s = splats[i];
    // Quaternion aligning +Z with surface normal
    let qx = 0, qy = 0, qz = 0, qw = 1;
    if (s.nz < -0.9999) {
      qx = 1; qy = 0; qz = 0; qw = 0;
    } else {
      const k = Math.sqrt(2 * (1 + s.nz));
      qx = -s.ny / k;
      qy = s.nx / k;
      qz = 0;
      qw = k * 0.5;
    }

    const r = clamp(s.r * (1 + s.emissive * 0.5), 0, 1);
    const g = clamp(s.g * (1 + s.emissive * 0.5), 0, 1);
    const b = clamp(s.b * (1 + s.emissive * 0.5), 0, 1);
    const op = clamp(s.opacity, 0.01, 0.995);
    const logitOp = Math.log(op / (1 - op));

    const vals = [
      s.x, s.y, s.z,
      s.nx, s.ny, s.nz,
      (r - 0.5) / SH_C0,
      (g - 0.5) / SH_C0,
      (b - 0.5) / SH_C0,
      logitOp,
      Math.log(Math.max(1e-4, s.sx)),
      Math.log(Math.max(1e-4, s.sy)),
      Math.log(Math.max(1e-4, s.sz)),
      qw, qx, qy, qz,
    ];
    for (let j = 0; j < vals.length; j++) {
      view.setFloat32(offset, vals[j], true);
      offset += 4;
    }
  }

  return Buffer.concat([headerBytes, bodyBytes]);
}
