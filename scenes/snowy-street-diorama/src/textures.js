import * as THREE from 'three';

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function toTexture(canvas, { srgb = true, repeatX = 1, repeatY = 1, anisotropy = 8 } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = anisotropy;
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a 100% UNIQUE, NON-REPEATING full-wall masonry PBR texture set (color, bump, roughness)
 * sized proportionally to the actual wall's real-world meters (widthM x heightM), with repeat=(1,1).
 * Includes:
 *  - Individually shaded bricks at true physical brick proportions (zero tiling!)
 *  - Localized rising damp & frost near ground base
 *  - Gravity-driven soot/rain runoff streaks descending specifically from cornice & window elevations
 *  - Weathered repointed mortar & brick repair patches (great for exposed side walls!)
 *  - Subtle mortar spalling & frost rime under the roofline
 */
export function createUniqueFacadeMaterial({
  widthM = 8.0,
  heightM = 10.0,
  seed = 101,
  baseColors = ['#692e23', '#57241c', '#76382b', '#49201a', '#6d352a'],
  mortarColor = '#211c1a',
  windowZones = [], // [{ u: 0..1, vBottom: 0..1, wU: 0..1 }] -> adds realistic water/soot streaks below sills!
  hasPatchwork = false,
  grimeStrength = 0.42,
} = {}) {
  const texW = 1024;
  const texH = 1024;
  const rand = mulberry32(seed);

  const colorC = makeCanvas(texW, texH);
  const bumpC = makeCanvas(texW, texH);
  const roughC = makeCanvas(texW, texH);

  const ctx = colorC.getContext('2d');
  const bCtx = bumpC.getContext('2d');
  const rCtx = roughC.getContext('2d');

  ctx.fillStyle = mortarColor;
  ctx.fillRect(0, 0, texW, texH);
  bCtx.fillStyle = '#1e1e1e';
  bCtx.fillRect(0, 0, texW, texH);
  rCtx.fillStyle = '#eeeeee';
  rCtx.fillRect(0, 0, texW, texH);

  // Real-world NYC brick dimensions: ~0.22m long x ~0.075m tall -> proportional rows & cols!
  const cols = Math.max(12, Math.round(widthM / 0.25));
  const rows = Math.max(24, Math.round(heightM / 0.088));
  const colW = texW / cols;
  const rowH = texH / rows;
  const mortarX = Math.max(1.2, colW * 0.08);
  const mortarY = Math.max(1.2, rowH * 0.16);

  // Pre-generate 2-3 unique localized brickwork repair/weathering patches (non-repeating!)
  const patches = [];
  if (hasPatchwork) {
    const pCount = 2 + Math.floor(rand() * 3);
    for (let p = 0; p < pCount; p++) {
      patches.push({
        x: (0.14 + rand() * 0.72) * texW,
        y: (0.18 + rand() * 0.62) * texH,
        w: (0.12 + rand() * 0.18) * texW,
        h: (0.1 + rand() * 0.16) * texH,
        tint: rand() > 0.5 ? 'rgba(135, 92, 72, 0.28)' : 'rgba(28, 20, 18, 0.26)',
      });
    }
  }

  // Draw EVERY single brick individually across the full facade!
  for (let r = 0; r < rows; r++) {
    // Occasional decorative Flemish/header bond course every 7th row for authentic NYC masonry rhythm
    const isHeaderRow = r % 7 === 0;
    const rowCols = isHeaderRow ? Math.round(cols * 1.35) : cols;
    const cw = texW / rowCols;
    const offset = (r % 2) * (cw * 0.5);

    for (let c = -1; c <= rowCols; c++) {
      const x = c * cw + offset + mortarX * 0.5;
      const y = r * rowH + mortarY * 0.5;
      const w = cw - mortarX;
      const h = rowH - mortarY;

      const base = baseColors[Math.floor(rand() * baseColors.length)];
      ctx.fillStyle = base;
      ctx.fillRect(x, y, w, h);

      // Unique per-brick kiln firing variation
      const shade = (rand() - 0.5) * 44;
      ctx.fillStyle = shade > 0 ? `rgba(255,232,212,${shade / 255})` : `rgba(8,6,10,${-shade / 255})`;
      ctx.fillRect(x, y, w, h);

      // Occasional charred/dark clinker brick
      if (rand() < 0.045) {
        ctx.fillStyle = 'rgba(14, 10, 10, 0.45)';
        ctx.fillRect(x, y, w, h);
      }

      // Micro surface pitting
      if (rand() < 0.65) {
        ctx.fillStyle = rand() > 0.5 ? 'rgba(0,0,0,0.16)' : 'rgba(215,195,180,0.08)';
        ctx.fillRect(x + rand() * w * 0.6, y + rand() * h * 0.5, w * 0.35, h * 0.4);
      }

      // Individual brick bump depth (some bricks protrude subtly, others recessed!)
      const bh = Math.floor(150 + rand() * 90);
      bCtx.fillStyle = `rgb(${bh},${bh},${bh})`;
      bCtx.fillRect(x + 0.5, y + 0.5, Math.max(1, w - 1), Math.max(1, h - 1));

      // Individual brick roughness
      const rh = Math.floor(195 + rand() * 50);
      rCtx.fillStyle = `rgb(${rh},${rh},${rh})`;
      rCtx.fillRect(x, y, w, h);
    }
  }

  // Apply localized masonry patchwork / old repointed repairs
  for (const p of patches) {
    ctx.fillStyle = p.tint;
    ctx.fillRect(p.x, p.y, p.w, p.h);
    // Slightly smoother mortar over repair patch
    rCtx.fillStyle = 'rgba(210, 210, 210, 0.35)';
    rCtx.fillRect(p.x, p.y, p.w, p.h);
  }

  // Localized mortar spalling / chipped weathered plaster blotches (unique per wall!)
  const spallCount = hasPatchwork ? 10 : 5;
  for (let i = 0; i < spallCount; i++) {
    const sx = (0.08 + rand() * 0.84) * texW;
    const sy = (0.12 + rand() * 0.78) * texH;
    const sr = 18 + rand() * 48;
    const g = ctx.createRadialGradient(sx, sy, 2, sx, sy, sr);
    g.addColorStop(0, 'rgba(148, 138, 128, 0.24)');
    g.addColorStop(0.6, 'rgba(95, 86, 80, 0.14)');
    g.addColorStop(1, 'rgba(95, 86, 80, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Large-scale non-repeating weathering clouds (macro tone variation across the whole wall!)
  for (let i = 0; i < 28; i++) {
    const gx = rand() * texW;
    const gy = rand() * texH;
    const gr = 90 + rand() * 210;
    const dark = rand() > 0.35;
    const g = ctx.createRadialGradient(gx, gy, 10, gx, gy, gr);
    g.addColorStop(0, dark ? `rgba(10, 10, 15, ${0.14 + rand() * 0.18})` : 'rgba(195, 170, 150, 0.08)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(gx, gy, gr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Gravity-driven rainwater & soot streaks descending from the TOP roofline cornice (y = 0)
  for (let i = 0; i < 42; i++) {
    const sx = rand() * texW;
    const sw = 6 + rand() * 34;
    const sh = (0.12 + rand() * 0.42) * texH;
    const grad = ctx.createLinearGradient(0, 0, 0, sh);
    grad.addColorStop(0, `rgba(10, 11, 16, ${grimeStrength * (0.45 + rand() * 0.45)})`);
    grad.addColorStop(0.6, `rgba(12, 13, 18, ${grimeStrength * 0.22})`);
    grad.addColorStop(1, 'rgba(12, 13, 18, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(sx, 0, sw, sh);
  }

  // Realistic soot/runoff streaks dripping directly below each window sill!
  for (const wz of windowZones) {
    const wx = wz.u * texW;
    const wy = (1 - wz.vBottom) * texH; // canvas Y=0 is top (v=1)
    const ww = wz.wU * texW;
    for (let s = 0; s < 5; s++) {
      const sx = wx - ww * 0.55 + (s / 4) * ww * 1.1 + (rand() - 0.5) * 10;
      const sw = 8 + rand() * 18;
      const sh = 55 + rand() * 115;
      const grad = ctx.createLinearGradient(0, wy, 0, wy + sh);
      grad.addColorStop(0, `rgba(8, 9, 14, ${0.32 + rand() * 0.25})`);
      grad.addColorStop(1, 'rgba(8, 9, 14, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(sx, wy, sw, sh);
    }
  }

  // Ground-level rising damp + winter salt/frost splash along the bottom 15% of the wall!
  const dampGrad = ctx.createLinearGradient(0, texH * 0.82, 0, texH);
  dampGrad.addColorStop(0, 'rgba(10, 12, 18, 0)');
  dampGrad.addColorStop(0.65, 'rgba(10, 12, 18, 0.34)');
  dampGrad.addColorStop(1, 'rgba(8, 10, 14, 0.58)');
  ctx.fillStyle = dampGrad;
  ctx.fillRect(0, texH * 0.82, texW, texH * 0.18);

  // Subtle winter frost rime tucked right under the top cornice & near snowy base
  const frostTop = ctx.createLinearGradient(0, 0, 0, texH * 0.08);
  frostTop.addColorStop(0, 'rgba(195, 212, 232, 0.22)');
  frostTop.addColorStop(1, 'rgba(195, 212, 232, 0)');
  ctx.fillStyle = frostTop;
  ctx.fillRect(0, 0, texW, texH * 0.09);

  for (let i = 0; i < 45; i++) {
    const fx = rand() * texW;
    const fy = texH * (0.86 + rand() * 0.14);
    const fr = 10 + rand() * 28;
    const fg = ctx.createRadialGradient(fx, fy, 0, fx, fy, fr);
    fg.addColorStop(0, `rgba(205, 220, 236, ${0.14 + rand() * 0.2})`);
    fg.addColorStop(1, 'rgba(205, 220, 236, 0)');
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.arc(fx, fy, fr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Damp lower wall is slightly glossier in roughnessMap
  const rDamp = rCtx.createLinearGradient(0, texH * 0.84, 0, texH);
  rDamp.addColorStop(0, 'rgba(140, 140, 140, 0)');
  rDamp.addColorStop(1, 'rgba(110, 110, 110, 0.55)');
  rCtx.fillStyle = rDamp;
  rCtx.fillRect(0, texH * 0.84, texW, texH * 0.16);

  const map = toTexture(colorC, { srgb: true, repeatX: 1, repeatY: 1 });
  const bumpMap = toTexture(bumpC, { srgb: false, repeatX: 1, repeatY: 1 });
  const roughnessMap = toTexture(roughC, { srgb: false, repeatX: 1, repeatY: 1 });
  map.wrapS = map.wrapT = THREE.ClampToEdgeWrapping;
  bumpMap.wrapS = bumpMap.wrapT = THREE.ClampToEdgeWrapping;
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.ClampToEdgeWrapping;

  return new THREE.MeshStandardMaterial({
    map,
    bumpMap,
    bumpScale: 0.068,
    roughnessMap,
    roughness: 0.94,
    metalness: 0.02,
  });
}

/**
 * Weathered brick texture set (kept for small secondary blocks like chimneys & parapets)
 */
export function createBrickTextures({
  seed = 101,
  baseColors = ['#6b3328', '#5c2a21', '#783b2e', '#4c251f', '#734034'],
  mortarColor = '#25201e',
  grimeAmount = 0.36,
  frostAmount = 0.14,
  rows = 24,
  cols = 10,
} = {}) {
  const size = 512;
  const rand = mulberry32(seed);

  const colorC = makeCanvas(size, size);
  const bumpC = makeCanvas(size, size);
  const roughC = makeCanvas(size, size);

  const ctx = colorC.getContext('2d');
  const bCtx = bumpC.getContext('2d');
  const rCtx = roughC.getContext('2d');

  ctx.fillStyle = mortarColor;
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#202020';
  bCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = '#ebebeb';
  rCtx.fillRect(0, 0, size, size);

  const rowH = size / rows;
  const colW = size / cols;
  const mortar = 2.5;

  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * (colW * 0.5);
    for (let c = -1; c <= cols; c++) {
      const x = c * colW + offset + mortar * 0.5;
      const y = r * rowH + mortar * 0.5;
      const w = colW - mortar;
      const h = rowH - mortar;

      const base = baseColors[Math.floor(rand() * baseColors.length)];
      ctx.fillStyle = base;
      ctx.fillRect(x, y, w, h);

      const shade = (rand() - 0.5) * 38;
      ctx.fillStyle = shade > 0 ? `rgba(255,235,220,${shade / 255})` : `rgba(8,6,10,${-shade / 255})`;
      ctx.fillRect(x, y, w, h);

      for (let s = 0; s < 12; s++) {
        const sx = x + rand() * w;
        const sy = y + rand() * h;
        ctx.fillStyle = rand() > 0.5 ? 'rgba(0,0,0,0.18)' : 'rgba(220,200,185,0.09)';
        ctx.fillRect(sx, sy, 2 + rand() * 3.5, 1.5 + rand() * 2);
      }

      const bh = Math.floor(165 + rand() * 75);
      bCtx.fillStyle = `rgb(${bh},${bh},${bh})`;
      bCtx.fillRect(x + 1, y + 1, w - 2, h - 2);

      const rh = Math.floor(200 + rand() * 45);
      rCtx.fillStyle = `rgb(${rh},${rh},${rh})`;
      rCtx.fillRect(x, y, w, h);
    }
  }

  for (let i = 0; i < 65; i++) {
    const gx = rand() * size;
    const gw = 4 + rand() * 26;
    const gy = rand() * size;
    const gh = 60 + rand() * 240;
    const grad = ctx.createLinearGradient(0, gy, 0, gy + gh);
    grad.addColorStop(0, `rgba(10, 10, 14, ${grimeAmount * (0.28 + rand() * 0.55)})`);
    grad.addColorStop(1, 'rgba(10, 10, 14, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(gx, gy, gw, gh);
  }

  if (frostAmount > 0) {
    for (let i = 0; i < 150; i++) {
      const fx = rand() * size;
      const fy = rand() * size;
      const fr = 4 + rand() * 16;
      const g = ctx.createRadialGradient(fx, fy, 0, fx, fy, fr);
      g.addColorStop(0, `rgba(210, 224, 240, ${frostAmount * (0.25 + rand() * 0.6)})`);
      g.addColorStop(1, 'rgba(210, 224, 240, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(fx, fy, fr, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  return {
    map: toTexture(colorC, { srgb: true }),
    bumpMap: toTexture(bumpC, { srgb: false }),
    roughnessMap: toTexture(roughC, { srgb: false }),
  };
}

/**
 * Seamless tileable 2D value noise + FBM on an integer periodic grid [0, period)
 */
function tileHash(ix, iy, period, seed) {
  const x = ((ix % period) + period) % period;
  const y = ((iy % period) + period) % period;
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 1442695041);
  n = (n ^ (n >>> 13)) | 0;
  n = Math.imul(n, 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

function tileNoise(u, v, period, seed) {
  const gx = u * period;
  const gy = v * period;
  const ix = Math.floor(gx);
  const iy = Math.floor(gy);
  const fx = gx - ix;
  const fy = gy - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = tileHash(ix, iy, period, seed);
  const b = tileHash(ix + 1, iy, period, seed);
  const c = tileHash(ix, iy + 1, period, seed);
  const d = tileHash(ix + 1, iy + 1, period, seed);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function tileFbm(u, v, basePeriod, seed, octaves = 4) {
  let sum = 0;
  let amp = 0.5;
  let norm = 0;
  let p = basePeriod;
  for (let o = 0; o < octaves; o++) {
    sum += amp * tileNoise(u, v, p, seed + o * 53);
    norm += amp;
    amp *= 0.5;
    p *= 2;
  }
  return sum / norm;
}

/**
 * 1:1 Isotropic wet charcoal asphalt texture with organic continuous FBM wet puddles
 * (ZERO circular polka dots, ZERO texture stretching!)
 */
export function createRoadTextures() {
  const size = 512;
  const rand = mulberry32(2026);

  const colorC = makeCanvas(size, size);
  const bumpC = makeCanvas(size, size);
  const roughC = makeCanvas(size, size);

  const ctx = colorC.getContext('2d');
  const bCtx = bumpC.getContext('2d');
  const rCtx = roughC.getContext('2d');

  const cImg = ctx.createImageData(size, size);
  const bImg = bCtx.createImageData(size, size);
  const rImg = rCtx.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const idx = (y * size + x) * 4;

      // Continuous organic wet sheen variation + asphalt mineral aggregate grain
      const macroWet = tileFbm(u, v, 3, 201, 4);
      const medTex = tileFbm(u, v, 10, 307, 3);
      const microGrain = rand();

      // Puddle wetness mask: smooth organic flowing wet bands (no circles!)
      const puddle = Math.max(0, Math.min(1, (macroWet - 0.34) * 2.4));

      // Dark wet charcoal asphalt albedo (darker in wetter areas)
      const baseLum = 18 + medTex * 18 + microGrain * 14 - puddle * 10;
      cImg.data[idx] = Math.max(6, Math.min(255, baseLum * 0.92));
      cImg.data[idx + 1] = Math.max(8, Math.min(255, baseLum * 1.0));
      cImg.data[idx + 2] = Math.max(12, Math.min(255, baseLum * 1.18));
      cImg.data[idx + 3] = 255;

      // Bump: coarse aggregate grain, subtly smoothed inside deepest puddles
      const bumpVal = Math.floor(
        (95 + (medTex - 0.5) * 75 + (microGrain - 0.5) * 110) * (1 - puddle * 0.45) +
          128 * puddle * 0.45
      );
      bImg.data[idx] = bImg.data[idx + 1] = bImg.data[idx + 2] = Math.max(0, Math.min(255, bumpVal));
      bImg.data[idx + 3] = 255;

      // Roughness: wet puddles glossy (~38-65), damp tarmac semi-matte (~120-185)
      const roughVal = Math.floor(178 - puddle * 132 + (microGrain - 0.5) * 24);
      rImg.data[idx] = rImg.data[idx + 1] = rImg.data[idx + 2] = Math.max(24, Math.min(235, roughVal));
      rImg.data[idx + 3] = 255;
    }
  }

  ctx.putImageData(cImg, 0, 0);
  bCtx.putImageData(bImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);

  // Fine dark tar cracks
  ctx.strokeStyle = 'rgba(5, 7, 10, 0.72)';
  bCtx.strokeStyle = '#181818';
  for (let c = 0; c < 14; c++) {
    let cx = rand() * size;
    let cy = rand() * size;
    ctx.lineWidth = 1.2;
    bCtx.lineWidth = 1.8;
    ctx.beginPath();
    bCtx.beginPath();
    ctx.moveTo(cx, cy);
    bCtx.moveTo(cx, cy);
    for (let s = 0; s < 9; s++) {
      cx += (rand() - 0.5) * 26;
      cy += (rand() - 0.5) * 26;
      ctx.lineTo(cx, cy);
      bCtx.lineTo(cx, cy);
    }
    ctx.stroke();
    bCtx.stroke();
  }

  // Exact 1:1 isotropic world-scale repeat for 6.9m x 23.6m road!
  return {
    map: toTexture(colorC, { srgb: true, repeatX: 1.6, repeatY: 5.5 }),
    bumpMap: toTexture(bumpC, { srgb: false, repeatX: 1.6, repeatY: 5.5 }),
    roughnessMap: toTexture(roughC, { srgb: false, repeatX: 1.6, repeatY: 5.5 }),
  };
}

/**
 * Pure 1:1 weathered damp concrete paving slab texture (ZERO fake stretched snow blobs!)
 * Real snow is now sculpted in 3D on top of individual beveled concrete slabs.
 */
export function createConcreteSlabTextures() {
  const size = 512;
  const rand = mulberry32(319);

  const colorC = makeCanvas(size, size);
  const bumpC = makeCanvas(size, size);
  const roughC = makeCanvas(size, size);

  const ctx = colorC.getContext('2d');
  const bCtx = bumpC.getContext('2d');
  const rCtx = roughC.getContext('2d');

  ctx.fillStyle = '#4c525c';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#787878';
  bCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = '#b4b4b4';
  rCtx.fillRect(0, 0, size, size);

  // Subtle concrete mottling & damp patches
  for (let i = 0; i < 65; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 18 + rand() * 68;
    const dark = rand() > 0.45;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, dark ? 'rgba(30, 35, 44, 0.34)' : 'rgba(105, 114, 128, 0.22)');
    g.addColorStop(1, 'rgba(76, 82, 92, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    if (dark) {
      const rg = rCtx.createRadialGradient(x, y, 0, x, y, r);
      rg.addColorStop(0, 'rgba(72, 72, 72, 0.65)');
      rg.addColorStop(1, 'rgba(180, 180, 180, 0)');
      rCtx.fillStyle = rg;
      rCtx.beginPath();
      rCtx.arc(x, y, r, 0, Math.PI * 2);
      rCtx.fill();
    }
  }

  // Fine mineral concrete grain
  for (let i = 0; i < 16000; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const v = Math.floor(50 + rand() * 54);
    ctx.fillStyle = `rgba(${v},${v + 4},${v + 10},0.38)`;
    ctx.fillRect(x, y, 2, 2);

    const bv = Math.floor(75 + rand() * 115);
    bCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bCtx.fillRect(x, y, 2, 2);
  }

  // Tiny hairline concrete cracks
  ctx.strokeStyle = 'rgba(20, 23, 30, 0.55)';
  bCtx.strokeStyle = '#242424';
  for (let c = 0; c < 6; c++) {
    let cx = rand() * size;
    let cy = rand() * size;
    ctx.lineWidth = 1.2;
    bCtx.lineWidth = 1.8;
    ctx.beginPath();
    bCtx.beginPath();
    ctx.moveTo(cx, cy);
    bCtx.moveTo(cx, cy);
    for (let s = 0; s < 8; s++) {
      cx += (rand() - 0.5) * 42;
      cy += (rand() - 0.5) * 42;
      ctx.lineTo(cx, cy);
      bCtx.lineTo(cx, cy);
    }
    ctx.stroke();
    bCtx.stroke();
  }

  // Subtle frost rime along the slab border
  ctx.strokeStyle = 'rgba(165, 178, 196, 0.22)';
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, size - 8, size - 8);

  return {
    map: toTexture(colorC, { srgb: true }),
    bumpMap: toTexture(bumpC, { srgb: false }),
    roughnessMap: toTexture(roughC, { srgb: false }),
  };
}

/**
 * Crisp 1:1 isotropic micro-crystalline snow texture (color + high-detail granular bump + sparkle roughness).
 * Used with true world-space planar UVs so snow NEVER stretches on any geometry!
 */
export function createSnowTextures() {
  const size = 512;
  const rand = mulberry32(419);

  const colorC = makeCanvas(size, size);
  const bumpC = makeCanvas(size, size);
  const roughC = makeCanvas(size, size);

  const ctx = colorC.getContext('2d');
  const bCtx = bumpC.getContext('2d');
  const rCtx = roughC.getContext('2d');

  ctx.fillStyle = '#d3dfee';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = '#d8d8d8';
  rCtx.fillRect(0, 0, size, size);

  // Wrapped subtle powdery lumps & hollows (tileable 1:1!)
  const drawWrapped = (targetCtx, cx, cy, r, c0, c1) => {
    for (const ox of [-size, 0, size]) {
      for (const oy of [-size, 0, size]) {
        const px = cx + ox;
        const py = cy + oy;
        if (px + r < 0 || px - r > size || py + r < 0 || py - r > size) continue;
        const g = targetCtx.createRadialGradient(px, py, 0, px, py, r);
        g.addColorStop(0, c0);
        g.addColorStop(1, c1);
        targetCtx.fillStyle = g;
        targetCtx.beginPath();
        targetCtx.arc(px, py, r, 0, Math.PI * 2);
        targetCtx.fill();
      }
    }
  };

  for (let i = 0; i < 190; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 8 + rand() * 30;
    const bright = rand() > 0.44;
    drawWrapped(
      ctx,
      x,
      y,
      r,
      bright ? 'rgba(244, 249, 255, 0.34)' : 'rgba(136, 154, 178, 0.24)',
      'rgba(211, 223, 238, 0)'
    );
    drawWrapped(
      bCtx,
      x,
      y,
      r,
      bright ? 'rgba(225, 225, 225, 0.42)' : 'rgba(42, 42, 42, 0.38)',
      'rgba(128, 128, 128, 0)'
    );
  }

  // High-frequency powdery snow grain + micro ice crystal glints in roughnessMap!
  for (let i = 0; i < 22000; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const bv = Math.floor(92 + rand() * 96);
    bCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bCtx.fillRect(x, y, 1.5, 1.5);

    if (rand() < 0.08) {
      // Micro crystal glint (low roughness specular sparkle!)
      ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.fillRect(x, y, 1.4, 1.4);
      rCtx.fillStyle = '#383838';
      rCtx.fillRect(x, y, 1.5, 1.5);
    }
  }

  return {
    map: toTexture(colorC, { srgb: true, repeatX: 1, repeatY: 1 }),
    bumpMap: toTexture(bumpC, { srgb: false, repeatX: 1, repeatY: 1 }),
    roughnessMap: toTexture(roughC, { srgb: false, repeatX: 1, repeatY: 1 }),
  };
}

/**
 * Weathered tar/gravel flat roof membrane texture (peeks out beneath sculpted 3D roof snow!)
 */
export function createRoofTarTextures() {
  const size = 512;
  const rand = mulberry32(499);
  const c = makeCanvas(size, size);
  const b = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  const bCtx = b.getContext('2d');

  ctx.fillStyle = '#252932';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#757575';
  bCtx.fillRect(0, 0, size, size);

  for (let i = 0; i < 14000; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const v = Math.floor(26 + rand() * 34);
    ctx.fillStyle = `rgb(${v},${v + 3},${v + 8})`;
    ctx.fillRect(x, y, 2, 2);
    const bv = Math.floor(60 + rand() * 130);
    bCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bCtx.fillRect(x, y, 2, 2);
  }

  // Tar seam strips
  ctx.strokeStyle = 'rgba(10, 12, 16, 0.55)';
  ctx.lineWidth = 4;
  for (let y = 0; y < size; y += 128) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(size, y);
    ctx.stroke();
  }

  return {
    map: toTexture(c, { srgb: true, repeatX: 2, repeatY: 2 }),
    bumpMap: toTexture(b, { srgb: false, repeatX: 2, repeatY: 2 }),
  };
}

/**
 * Weathered black & cream striped storefront awning texture (snow is now 3D geometry on top!)
 */
export function createAwningTexture(seed = 505) {
  const w = 512;
  const h = 256;
  const rand = mulberry32(seed);
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');

  const stripes = 20;
  const sw = w / stripes;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#23252a' : '#8f8a80';
    ctx.fillRect(i * sw, 0, sw + 1, h);
  }

  for (let i = 0; i < 95; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const gw = 4 + rand() * 14;
    const gh = 30 + rand() * 120;
    ctx.fillStyle = `rgba(14, 13, 12, ${0.14 + rand() * 0.28})`;
    ctx.fillRect(x, y, gw, gh);
  }

  // Subtle damp frost stain near top fold (actual snow thickness is 3D sculpted mesh!)
  const frostGrad = ctx.createLinearGradient(0, 0, 0, h * 0.28);
  frostGrad.addColorStop(0, 'rgba(195, 210, 228, 0.32)');
  frostGrad.addColorStop(1, 'rgba(195, 210, 228, 0)');
  ctx.fillStyle = frostGrad;
  ctx.fillRect(0, 0, w, h * 0.3);

  return toTexture(c, { srgb: true });
}

export function createWoodTextures(seed = 606, baseHex = '#564234') {
  const size = 256;
  const rand = mulberry32(seed);
  const c = makeCanvas(size, size);
  const b = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  const bCtx = b.getContext('2d');

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  const planks = 12;
  const pw = size / planks;
  for (let i = 0; i < planks; i++) {
    const x = i * pw;
    const tone = (rand() - 0.5) * 28;
    ctx.fillStyle = tone > 0 ? `rgba(255,230,200,${tone / 255})` : `rgba(0,0,0,${-tone / 255})`;
    ctx.fillRect(x, 0, pw, size);

    ctx.fillStyle = 'rgba(12, 10, 8, 0.72)';
    ctx.fillRect(x, 0, 2, size);
    bCtx.fillStyle = '#202020';
    bCtx.fillRect(x, 0, 2.5, size);

    for (let g = 0; g < 16; g++) {
      const gx = x + 2 + rand() * (pw - 4);
      ctx.fillStyle = rand() > 0.5 ? 'rgba(0,0,0,0.16)' : 'rgba(210,185,160,0.08)';
      ctx.fillRect(gx, 0, 1.2, size);
    }
  }

  return {
    map: toTexture(c, { srgb: true }),
    bumpMap: toTexture(b, { srgb: false }),
  };
}

export function createTaxiTextures() {
  const w = 512;
  const h = 256;
  const rand = mulberry32(707);

  const c = makeCanvas(w, h);
  const r = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const rCtx = r.getContext('2d');

  ctx.fillStyle = '#b47a1a';
  ctx.fillRect(0, 0, w, h);

  rCtx.fillStyle = '#888888';
  rCtx.fillRect(0, 0, w, h);

  for (let i = 0; i < 220; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const rad = 6 + rand() * 30;
    const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
    const isRust = rand() < 0.5;
    g.addColorStop(0, isRust ? 'rgba(72, 34, 16, 0.42)' : 'rgba(22, 20, 20, 0.32)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();

    const rg = rCtx.createRadialGradient(x, y, 0, x, y, rad);
    rg.addColorStop(0, 'rgba(220, 220, 220, 0.7)');
    rg.addColorStop(1, 'rgba(120, 120, 120, 0)');
    rCtx.fillStyle = rg;
    rCtx.beginPath();
    rCtx.arc(x, y, rad, 0, Math.PI * 2);
    rCtx.fill();
  }

  const bandY = h * 0.44;
  const sq = 13;
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < Math.ceil(w / sq); col++) {
      ctx.fillStyle = (row + col) % 2 === 0 ? '#161618' : '#c9c1a9';
      ctx.fillRect(col * sq, bandY + row * sq, sq, sq);
    }
  }

  return {
    map: toTexture(c, { srgb: true }),
    roughnessMap: toTexture(r, { srgb: false }),
  };
}

export function createNewspaperTexture() {
  const w = 256;
  const h = 192;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#bfb7a5';
  ctx.fillRect(0, 0, w, h);

  const fold = ctx.createLinearGradient(w * 0.46, 0, w * 0.54, 0);
  fold.addColorStop(0, 'rgba(0,0,0,0)');
  fold.addColorStop(0.5, 'rgba(30,28,25,0.38)');
  fold.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = fold;
  ctx.fillRect(w * 0.45, 0, w * 0.1, h);

  ctx.fillStyle = '#262422';
  ctx.fillRect(14, 14, 100, 14);
  ctx.fillRect(142, 14, 98, 12);

  ctx.fillStyle = '#4a4640';
  ctx.fillRect(14, 36, 48, 44);
  ctx.fillRect(142, 92, 50, 42);

  ctx.fillStyle = '#3f3b36';
  for (let y = 38; y < 176; y += 8) {
    if (y < 86) {
      ctx.fillRect(68, y, 46, 3);
    } else {
      ctx.fillRect(14, y, 46, 3);
      ctx.fillRect(68, y, 46, 3);
    }
    if (y > 88 && y < 140) {
      ctx.fillRect(198, y, 42, 3);
    } else {
      ctx.fillRect(142, y, 48, 3);
      ctx.fillRect(198, y, 42, 3);
    }
  }

  return toTexture(c, { srgb: true });
}

export function createBaseEdgeTexture() {
  const w = 512;
  const h = 128;
  const rand = mulberry32(808);
  const c = makeCanvas(w, h);
  const b = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const bCtx = b.getContext('2d');

  ctx.fillStyle = '#332b27';
  ctx.fillRect(0, 0, w, h);
  bCtx.fillStyle = '#686868';
  bCtx.fillRect(0, 0, w, h);

  for (let r = 0; r < 4; r++) {
    const y = r * (h / 4);
    for (let x = 0; x < w; ) {
      const bw = 26 + rand() * 44;
      const shade = Math.floor(38 + rand() * 32);
      ctx.fillStyle = `rgb(${shade + 8}, ${shade}, ${shade - 4})`;
      ctx.fillRect(x + 1, y + 1, bw - 2, h / 4 - 2);
      const bh = Math.floor(110 + rand() * 90);
      bCtx.fillStyle = `rgb(${bh},${bh},${bh})`;
      bCtx.fillRect(x + 1, y + 1, bw - 2, h / 4 - 2);
      x += bw;
    }
  }

  return {
    map: toTexture(c, { srgb: true, repeatX: 4, repeatY: 1 }),
    bumpMap: toTexture(b, { srgb: false, repeatX: 4, repeatY: 1 }),
  };
}

export function createRadialGlowTexture(innerColor, midColor, outerColor = 'rgba(0,0,0,0)') {
  const size = 128;
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, innerColor);
  g.addColorStop(0.28, midColor);
  g.addColorStop(1, outerColor);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return toTexture(c, { srgb: true });
}
