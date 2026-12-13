import * as THREE from 'three';
import {
  mulberry32,
  fbm2D,
  hash2D,
  clamp,
  lerp,
  smoothRange,
  distanceToPath,
} from '../utils/rng.js';

function makeCanvas(w, h) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return canvas;
}

function finalizePixelTexture(canvas, { repeatX = 1, repeatY = 1, isColor = true } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.needsUpdate = true;
  return tex;
}

function mixRGB(a, b, t) {
  return [
    Math.round(lerp(a[0], b[0], t)),
    Math.round(lerp(a[1], b[1], t)),
    Math.round(lerp(a[2], b[2], t)),
  ];
}

// 1. Hand-painted pixel-art meadow ground map aligned to world [-10..10, -10..10]
export function createGroundTextures() {
  const size = 320;
  const colorCanvas = makeCanvas(size, size);
  const cCtx = colorCanvas.getContext('2d');
  const img = cCtx.createImageData(size, size);
  const data = img.data;

  const roughCanvas = makeCanvas(size, size);
  const rCtx = roughCanvas.getContext('2d');
  const rImg = rCtx.createImageData(size, size);
  const rData = rImg.data;

  const grassBright = [115, 121, 66];
  const grassMid = [82, 92, 52];
  const grassDark = [52, 63, 41];
  const forestFloor = [34, 44, 34];

  const dirtWarm = [126, 95, 70];
  const dirtMid = [98, 75, 57];
  const dirtDark = [68, 52, 41];
  const fireAsh = [56, 44, 36];

  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      // PlaneGeometry rotated -PI/2 around X maps UV (u, v):
      // u = px / (size - 1) -> x = (u - 0.5) * 20
      // v = 1 - py / (size - 1) -> z = (py / (size - 1) - 0.5) * 20
      const x = (px / (size - 1) - 0.5) * 20;
      const z = (py / (size - 1) - 0.5) * 20;

      const nLarge = fbm2D(x * 0.35 + 11.2, z * 0.35 - 7.4, 4, 101);
      const nMed = fbm2D(x * 1.15 - 3.1, z * 1.15 + 4.7, 3, 223);
      const nGrain = hash2D(px, py, 709);

      // Clearing radial distance
      const rFire = Math.hypot(x, z - 0.2);
      const rClear = Math.hypot(x * 0.96, (z - 0.1) * 0.96);

      // Base grass tone shifts from warm olive in center to deep shaded forest floor at rim
      let rgb;
      const grassMix = clamp(nLarge * 0.72 + nMed * 0.28 + (nGrain - 0.5) * 0.14, 0, 1);
      if (grassMix > 0.52) {
        rgb = mixRGB(grassMid, grassBright, (grassMix - 0.52) / 0.48);
      } else {
        rgb = mixRGB(grassDark, grassMid, grassMix / 0.52);
      }

      // Subtle warm golden-olive lift in central clearing meadow
      const centerWarm = 1 - smoothRange(1.2, 6.2, rFire);
      rgb = mixRGB(rgb, [132, 126, 68], centerWarm * 0.34);

      // Dark mossy forest floor around perimeter trees
      const perimeterShade = smoothRange(4.8, 9.2, rClear);
      rgb = mixRGB(rgb, forestFloor, perimeterShade * 0.65);

      // Subtle mottled dirt patches inside the grass (like reference image!)
      const dirtPatchNoise = fbm2D(x * 0.52 + 2.3, z * 0.52 + 8.1, 3, 541);
      const dirtPatchMask = smoothRange(0.56, 0.76, dirtPatchNoise) * (1 - perimeterShade * 0.5);
      rgb = mixRGB(rgb, dirtMid, dirtPatchMask * 0.48);

      // Winding dirt path leading out to back-right
      const dPath = distanceToPath(x, z) + (nMed - 0.5) * 0.75;
      const pathCore = 1 - smoothRange(0.55, 1.45, dPath);
      const pathEdge = 1 - smoothRange(1.05, 1.95, dPath);
      let roughVal = 238; // matte grass

      if (pathEdge > 0.01) {
        const pCol = mixRGB(dirtDark, dirtWarm, clamp(nMed * 0.68 + nGrain * 0.28, 0, 1));
        rgb = mixRGB(rgb, pCol, pathCore * 0.92 + (pathEdge - pathCore) * 0.45);
        roughVal = Math.round(lerp(roughVal, 212, pathCore));
      }

      // Trampled earthy ring around the campfire and benches
      const campDirt = 1 - smoothRange(0.95, 2.55 + (nMed - 0.5) * 0.65, rFire);
      if (campDirt > 0.01) {
        const cCol = mixRGB(dirtDark, dirtWarm, clamp(0.35 + nGrain * 0.4, 0, 1));
        rgb = mixRGB(rgb, cCol, campDirt * 0.62);
      }

      // Scorched ash pit right under the fire
      const ashPit = 1 - smoothRange(0.55, 1.15, rFire);
      if (ashPit > 0.01) {
        rgb = mixRGB(rgb, fireAsh, ashPit * 0.88);
      }

      // Pixel-art grass blade dither specks
      if (pathCore < 0.3 && ashPit < 0.3) {
        if (nGrain > 0.86) {
          rgb = [clamp(rgb[0] + 15, 0, 255), clamp(rgb[1] + 17, 0, 255), clamp(rgb[2] + 9, 0, 255)];
        } else if (nGrain < 0.13) {
          rgb = [clamp(rgb[0] - 14, 0, 255), clamp(rgb[1] - 14, 0, 255), clamp(rgb[2] - 10, 0, 255)];
        }
      }

      // Tiny pixel wildflowers & fallen petals near clearing borders and cliff edges
      const edgeRing = smoothRange(3.8, 6.0, rClear) * (1 - smoothRange(9.4, 10.1, Math.max(Math.abs(x), Math.abs(z))));
      if (edgeRing > 0.25 && pathCore < 0.2 && nGrain > 0.986) {
        const flowerPick = hash2D(px + 19, py - 31, 991);
        if (flowerPick < 0.5) {
          rgb = [196, 186, 138]; // warm cream wildflower
        } else if (flowerPick < 0.82) {
          rgb = [192, 166, 98]; // pale gold flower
        } else {
          rgb = [166, 96, 76]; // muted terracotta flower/berry
        }
      }

      const idx = (py * size + px) * 4;
      data[idx] = rgb[0];
      data[idx + 1] = rgb[1];
      data[idx + 2] = rgb[2];
      data[idx + 3] = 255;

      rData[idx] = roughVal;
      rData[idx + 1] = roughVal;
      rData[idx + 2] = roughVal;
      rData[idx + 3] = 255;
    }
  }

  cCtx.putImageData(img, 0, 0);
  rCtx.putImageData(rImg, 0, 0);

  return {
    map: finalizePixelTexture(colorCanvas, { isColor: true }),
    roughnessMap: finalizePixelTexture(roughCanvas, { isColor: false }),
  };
}

// 2. Cutaway stratified cliff stone wall texture (vertical rock blocks + top moss lip)
export function createCliffTexture() {
  const w = 96;
  const h = 48;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const rng = mulberry32(4401);

  // Base warm muted cliff stone gradient (lifted & richer dusty clay/slate for twilight readability)
  for (let y = 0; y < h; y++) {
    const v = y / (h - 1);
    for (let x = 0; x < w; x++) {
      const n1 = fbm2D(x * 0.14, y * 0.19, 3, 613);
      const strata = Math.sin(y * 0.55 + n1 * 4.0) * 0.5 + 0.5;
      const grain = (rng() - 0.5) * 16;

      // Top brighter dusty warm taupe, bottom deeper purplish-brown slate shadow
      let r = lerp(142, 76, v) + (strata - 0.5) * 28 + (n1 - 0.5) * 22 + grain;
      let g = lerp(118, 64, v) + (strata - 0.5) * 22 + (n1 - 0.5) * 18 + grain * 0.85;
      let b = lerp(102, 72, v) + (strata - 0.5) * 16 + (n1 - 0.5) * 14 + grain * 0.8;

      ctx.fillStyle = `rgb(${clamp(Math.round(r), 34, 192)},${clamp(Math.round(g), 28, 170)},${clamp(Math.round(b), 32, 155)})`;
      ctx.fillRect(x, y, 1, 1);
    }
  }

  // Vertical fracture seams between cliff slabs
  const cracks = [12, 27, 45, 62, 79, 93];
  for (const cx of cracks) {
    let xOff = cx;
    for (let y = 2; y < h; y++) {
      if (rng() > 0.65) xOff += rng() > 0.5 ? 1 : -1;
      const sx = ((xOff % w) + w) % w;
      ctx.fillStyle = 'rgba(22, 17, 22, 0.78)';
      ctx.fillRect(sx, y, 1 + (rng() > 0.6 ? 1 : 0), 1);
      // Warm highlight lip right beside the crack
      ctx.fillStyle = 'rgba(148, 122, 100, 0.34)';
      ctx.fillRect((sx + 2) % w, y, 1, 1);
    }
  }

  // Horizontal ledge cracks
  for (let i = 0; i < 6; i++) {
    const sy = 10 + Math.floor(rng() * (h - 16));
    const sx = Math.floor(rng() * w);
    const len = 8 + Math.floor(rng() * 18);
    for (let dx = 0; dx < len; dx++) {
      const px = (sx + dx) % w;
      const py = sy + Math.round(Math.sin(dx * 0.4) * 1);
      ctx.fillStyle = 'rgba(28, 22, 26, 0.65)';
      ctx.fillRect(px, py, 1, 1);
      if (py > 0) {
        ctx.fillStyle = 'rgba(138, 114, 96, 0.3)';
        ctx.fillRect(px, py - 1, 1, 1);
      }
    }
  }

  // Mossy overhanging turf lip along the very top edge
  for (let x = 0; x < w; x++) {
    const drip = 3 + Math.floor(fbm2D(x * 0.25, 1.3, 2, 777) * 6);
    for (let y = 0; y < drip; y++) {
      const isEdge = y === drip - 1;
      const bright = rng() > 0.55;
      if (isEdge) {
        ctx.fillStyle = '#2d3523';
      } else if (bright) {
        ctx.fillStyle = '#626d3d';
      } else {
        ctx.fillStyle = '#475431';
      }
      ctx.fillRect(x, y, 1, 1);
    }
    // Shadow line directly under moss overhang
    ctx.fillStyle = 'rgba(20, 18, 20, 0.65)';
    ctx.fillRect(x, drip, 1, 1);
  }

  return finalizePixelTexture(canvas, { repeatX: 1, repeatY: 1, isColor: true });
}

// 3. Faceted mossy boulder rock texture
export function createRockTexture() {
  const size = 64;
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const rng = mulberry32(8821);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const n1 = fbm2D(x * 0.14, y * 0.18, 4, 331);
      const strata = Math.sin(y * 0.42 + n1 * 5.0) * 0.5 + 0.5;
      const g = (rng() - 0.5) * 16;

      let r = 92 + (n1 - 0.5) * 42 + (strata - 0.5) * 20 + g;
      let gr = 86 + (n1 - 0.5) * 38 + (strata - 0.5) * 16 + g * 0.9;
      let b = 88 + (n1 - 0.5) * 34 + (strata - 0.5) * 14 + g * 0.85;

      // Dappled moss patches tucked into rock pores
      const mossN = fbm2D(x * 0.16 + 7, y * 0.16 - 4, 3, 907);
      if (mossN > 0.63) {
        const mt = smoothRange(0.63, 0.78, mossN);
        r = lerp(r, 76, mt);
        gr = lerp(gr, 88, mt);
        b = lerp(b, 50, mt);
      }

      // Dark micro fissures
      if (Math.abs(n1 - 0.48) < 0.022) {
        r *= 0.58;
        gr *= 0.58;
        b *= 0.62;
      }

      ctx.fillStyle = `rgb(${clamp(Math.round(r), 26, 155)},${clamp(Math.round(gr), 24, 145)},${clamp(Math.round(b), 24, 138)})`;
      ctx.fillRect(x, y, 1, 1);
    }
  }

  return finalizePixelTexture(canvas, { repeatX: 1, repeatY: 1, isColor: true });
}

// 4. Tree bark & cut log wood textures
export function createBarkTexture() {
  const w = 48;
  const h = 48;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const rng = mulberry32(2107);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const groove = fbm2D(x * 0.42, y * 0.09, 3, 503);
      const fine = (rng() - 0.5) * 14;
      let r = 64 + (groove - 0.5) * 44 + fine;
      let g = 46 + (groove - 0.5) * 32 + fine * 0.8;
      let b = 36 + (groove - 0.5) * 22 + fine * 0.7;

      // Subtle moss speckles near bottom of bark
      if (y > h * 0.72 && groove > 0.54 && rng() > 0.45) {
        r = 68;
        g = 78;
        b = 46;
      }

      ctx.fillStyle = `rgb(${clamp(Math.round(r), 22, 118)},${clamp(Math.round(g), 16, 92)},${clamp(Math.round(b), 14, 72)})`;
      ctx.fillRect(x, y, 1, 1);
    }
  }
  return finalizePixelTexture(canvas, { isColor: true });
}

export function createCutWoodTexture() {
  const size = 32;
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const rng = mulberry32(9903);
  const half = size / 2;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const d = Math.hypot(x - half, y - half) / half;
      const ring = Math.sin(d * 24 + fbm2D(x * 0.2, y * 0.2, 2, 112) * 3) * 0.5 + 0.5;
      const g = (rng() - 0.5) * 14;
      let r = 136 + (ring - 0.5) * 28 + g;
      let gr = 104 + (ring - 0.5) * 24 + g * 0.8;
      let b = 74 + (ring - 0.5) * 18 + g * 0.7;
      if (d > 0.84) {
        r *= 0.45;
        gr *= 0.45;
        b *= 0.45;
      }
      ctx.fillStyle = `rgb(${clamp(Math.round(r), 26, 195)},${clamp(Math.round(gr), 20, 160)},${clamp(Math.round(b), 16, 120)})`;
      ctx.fillRect(x, y, 1, 1);
    }
  }
  return finalizePixelTexture(canvas, { isColor: true });
}

// 5. Broadleaf canopy textures (opaque sculpted core + alpha-tested pixel leaf cluster tuft)
export function createBroadleafTextures(palette = 'olive') {
  const palettes = {
    olive: [
      [38, 49, 41],
      [53, 64, 47],
      [71, 80, 52],
      [89, 96, 59],
      [108, 112, 68],
    ],
    warm: [
      [42, 51, 40],
      [60, 69, 47],
      [81, 88, 54],
      [102, 105, 62],
      [120, 118, 70],
    ],
    deep: [
      [30, 42, 40],
      [44, 57, 46],
      [60, 72, 52],
      [76, 86, 58],
      [92, 100, 66],
    ],
    berry: [
      [32, 43, 36],
      [45, 57, 42],
      [60, 71, 46],
      [78, 84, 52],
      [172, 74, 48], // terracotta red berries
    ],
    lavender: [
      [48, 54, 54],
      [72, 74, 78],
      [102, 98, 108],
      [130, 122, 134],
      [156, 146, 158],
    ],
  };

  const cols = palettes[palette] || palettes.olive;
  const rng = mulberry32(palette.charCodeAt(0) * 197 + 31);

  // A) Opaque painterly clustered pixel-leaf surface texture (soft clumps, no noisy static!)
  const coreSize = 64;
  const coreCanvas = makeCanvas(coreSize, coreSize);
  const cCtx = coreCanvas.getContext('2d');
  cCtx.fillStyle = `rgb(${cols[1].join(',')})`;
  cCtx.fillRect(0, 0, coreSize, coreSize);

  // Layer larger soft-clustered foliage patches first, then smaller leaf highlights
  for (let i = 0; i < 160; i++) {
    const lx = Math.floor(rng() * coreSize);
    const ly = Math.floor(rng() * coreSize);
    const toneIdx = Math.min(
      cols.length - 1,
      Math.floor(Math.pow(rng(), palette === 'berry' ? 1.2 : 0.95) * cols.length)
    );
    const col = cols[toneIdx];
    const w = 4 + Math.floor(rng() * 5);
    const h = 3 + Math.floor(rng() * 4);
    cCtx.fillStyle = `rgb(${col[0]},${col[1]},${col[2]})`;
    cCtx.fillRect(lx, ly, w, h);
    if (lx + w > coreSize) cCtx.fillRect(lx - coreSize, ly, w, h);
    if (ly + h > coreSize) cCtx.fillRect(lx, ly - coreSize, w, h);
  }
  for (let i = 0; i < 140; i++) {
    const lx = Math.floor(rng() * coreSize);
    const ly = Math.floor(rng() * coreSize);
    const toneIdx =
      palette === 'berry' && rng() > 0.86
        ? 4
        : Math.min(cols.length - 1, 1 + Math.floor(rng() * (cols.length - 1)));
    const col = cols[toneIdx];
    const w = 2 + Math.floor(rng() * 3);
    const h = 2 + Math.floor(rng() * 2);
    cCtx.fillStyle = `rgb(${col[0]},${col[1]},${col[2]})`;
    cCtx.fillRect(lx, ly, w, h);
  }

  // B) Alpha-tested scalloped leaf-cluster card for crisp pixel-art silhouettes
  const cardSize = 48;
  const cardCanvas = makeCanvas(cardSize, cardSize);
  const kCtx = cardCanvas.getContext('2d');
  kCtx.clearRect(0, 0, cardSize, cardSize);

  // Build organic irregular leaf-puff silhouette from overlapping pixel blobs
  const blobs = [];
  for (let i = 0; i < 24; i++) {
    const ang = rng() * Math.PI * 2;
    const rad = Math.sqrt(rng()) * 13.5;
    blobs.push({
      x: cardSize * 0.5 + Math.cos(ang) * rad,
      y: cardSize * 0.52 + Math.sin(ang) * rad * 0.86,
      r: 4.5 + rng() * 5.2,
    });
  }

  for (let py = 0; py < cardSize; py++) {
    for (let px = 0; px < cardSize; px++) {
      let inside = false;
      for (let i = 0; i < blobs.length; i++) {
        const b = blobs[i];
        const dx = px - b.x;
        const dy = py - b.y;
        if (dx * dx + dy * dy <= b.r * b.r) {
          inside = true;
          break;
        }
      }
      if (!inside) continue;

      const ny = 1 - py / cardSize; // top brighter, bottom shaded
      const n = fbm2D(px * 0.28, py * 0.28, 2, 701 + palette.charCodeAt(0));
      const speck = rng();

      let tone;
      if (palette === 'berry' && speck > 0.91 && ny > 0.35) {
        tone = cols[4];
      } else {
        const score = clamp(ny * 0.62 + n * 0.42 + (speck - 0.5) * 0.25, 0, 0.99);
        const maxIdx = palette === 'berry' ? 3 : cols.length - 1;
        tone = cols[Math.floor(score * (maxIdx + 0.99))];
      }

      kCtx.fillStyle = `rgb(${tone[0]},${tone[1]},${tone[2]})`;
      kCtx.fillRect(px, py, 1, 1);
    }
  }

  return {
    coreMap: finalizePixelTexture(coreCanvas, { repeatX: 2, repeatY: 2, isColor: true }),
    cardMap: finalizePixelTexture(cardCanvas, { isColor: true }),
  };
}

// 6. Pine / Spruce drooping feathery bough texture (alpha-tested jagged needle fringe)
export function createPineTexture() {
  const w = 64;
  const h = 48;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const rng = mulberry32(6619);

  const pineCols = [
    [26, 38, 39],
    [37, 53, 50],
    [51, 69, 60],
    [66, 84, 69],
    [82, 99, 79],
  ];

  ctx.clearRect(0, 0, w, h);

  for (let x = 0; x < w; x++) {
    // Jagged feathery droop along the bottom hem of each bough tier
    const frondWave = Math.abs(Math.sin((x / w) * Math.PI * 6));
    const needleJitter = Math.floor(rng() * 5);
    const maxY = Math.floor(h * (0.58 + frondWave * 0.34)) - needleJitter;

    for (let y = 0; y < maxY; y++) {
      const v = y / h;
      const n = fbm2D(x * 0.3, y * 0.3, 2, 829);
      const streak = Math.sin(x * 1.4 + y * 0.35) * 0.12;
      // Upper needles catch dusky light; lower hanging tips darken
      const score = clamp((1 - v) * 0.58 + n * 0.38 + streak + (rng() - 0.5) * 0.22, 0, 0.99);
      const col = pineCols[Math.floor(score * pineCols.length)];
      ctx.fillStyle = `rgb(${col[0]},${col[1]},${col[2]})`;
      ctx.fillRect(x, y, 1, 1);
    }
  }

  return finalizePixelTexture(canvas, { repeatX: 1, repeatY: 1, isColor: true });
}

// 7. Ground grass tuft & wildflower cutout sprite texture
export function createGrassTuftTexture(withFlowers = false) {
  const w = 24;
  const h = 24;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const rng = mulberry32(withFlowers ? 5511 : 5507);
  ctx.clearRect(0, 0, w, h);

  const blades = [
    { x: 4, lean: -2, h: 11 },
    { x: 7, lean: -1, h: 15 },
    { x: 10, lean: 0, h: 17 },
    { x: 13, lean: 0, h: 16 },
    { x: 16, lean: 1, h: 14 },
    { x: 19, lean: 2, h: 11 },
    { x: 11, lean: -1, h: 12 },
    { x: 14, lean: 1, h: 13 },
  ];

  for (const b of blades) {
    for (let i = 0; i < b.h; i++) {
      const t = i / b.h;
      const px = Math.round(b.x + b.lean * t * t);
      const py = h - 1 - i;
      const col =
        t < 0.32 ? '#435130' : t < 0.68 ? '#56643a' : rng() > 0.4 ? '#747c48' : '#656f40';
      ctx.fillStyle = col;
      ctx.fillRect(px, py, 2 - (t > 0.72 ? 1 : 0), 1);
    }
    if (withFlowers && rng() > 0.62) {
      const fx = Math.round(b.x + b.lean);
      const fy = h - 1 - b.h;
      const pick = rng();
      ctx.fillStyle = pick < 0.55 ? '#d4ca9a' : pick < 0.85 ? '#d8ba6c' : '#b8684e';
      ctx.fillRect(fx, Math.max(0, fy - 1), 2, 2);
    }
  }

  return finalizePixelTexture(canvas, { isColor: true });
}

// 8. Soft pixel campfire flame sprite texture
export function createFlameTexture() {
  const w = 32;
  const h = 44;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, w, h);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const nx = (x - w * 0.5) / (w * 0.36);
      const ny = (h - 1 - y) / (h - 1); // 0 at bottom, 1 at tip
      const taper = Math.pow(Math.max(0.001, 1 - ny), 0.72);
      const sway = Math.sin(ny * 7.5) * 0.14 * ny;
      const dist = Math.hypot((nx - sway) / taper, (ny - 0.24) * 1.15);

      if (dist < 1.0 && ny < 0.96) {
        const core = 1 - dist;
        let col;
        if (core > 0.72 && ny < 0.48) {
          col = 'rgba(255, 250, 198, 1.0)';
        } else if (core > 0.48 && ny < 0.68) {
          col = 'rgba(255, 198, 66, 0.96)';
        } else if (core > 0.25) {
          col = 'rgba(255, 118, 24, 0.9)';
        } else {
          col = 'rgba(214, 58, 14, 0.72)';
        }
        ctx.fillStyle = col;
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }

  return finalizePixelTexture(canvas, { isColor: true });
}

// 9. Twilight serene pixel-art water surface texture (soft organic ripples, no harsh stripes)
export function createWaterTexture() {
  const size = 64;
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const rng = mulberry32(7741);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const n1 = fbm2D(x * 0.14, y * 0.18, 3, 401);
      const n2 = fbm2D(x * 0.28 + 13.4, y * 0.22 - 7.1, 2, 619);
      const ripple = Math.sin(y * 0.34 + n1 * 4.2 + x * 0.12) * 0.5 + 0.5;
      const g = (rng() - 0.5) * 6;

      let r = 34 + n1 * 18 + ripple * 6 + g;
      let gr = 62 + n1 * 24 + ripple * 9 + g;
      let b = 74 + n1 * 26 + ripple * 11 + g;

      // Delicate subtle pixel shimmer specks
      if (ripple > 0.86 && n2 > 0.62) {
        r += 16;
        gr += 24;
        b += 24;
      }

      ctx.fillStyle = `rgb(${clamp(Math.round(r), 20, 128)},${clamp(Math.round(gr), 38, 156)},${clamp(Math.round(b), 48, 174)})`;
      ctx.fillRect(x, y, 1, 1);
    }
  }
  return finalizePixelTexture(canvas, { repeatX: 2, repeatY: 2, isColor: true });
}

// 10. Vibrant lush wildflower meadow tuft texture
export function createLushFlowerTexture() {
  const w = 24;
  const h = 24;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const rng = mulberry32(8831);
  ctx.clearRect(0, 0, w, h);

  const flowerCols = ['#e8cf6d', '#e4d8a8', '#c884b4', '#d87658', '#9eb8e0'];
  const stems = [
    { x: 3, lean: -2, h: 12 },
    { x: 6, lean: -1, h: 16 },
    { x: 9, lean: 0, h: 18 },
    { x: 12, lean: 0, h: 17 },
    { x: 15, lean: 1, h: 16 },
    { x: 18, lean: 2, h: 13 },
    { x: 20, lean: 2, h: 11 },
    { x: 11, lean: -1, h: 14 },
    { x: 14, lean: 1, h: 15 },
  ];

  for (const s of stems) {
    for (let i = 0; i < s.h; i++) {
      const t = i / s.h;
      const px = Math.round(s.x + s.lean * t * t);
      const py = h - 1 - i;
      ctx.fillStyle = t < 0.4 ? '#3d4c2c' : '#586839';
      ctx.fillRect(px, py, 1, 1);
    }
    const fx = Math.round(s.x + s.lean);
    const fy = Math.max(1, h - 1 - s.h);
    const fc = flowerCols[Math.floor(rng() * flowerCols.length)];
    ctx.fillStyle = fc;
    ctx.fillRect(fx - 1, fy - 1, 3, 2);
    ctx.fillRect(fx, fy - 2, 2, 3);
  }

  return finalizePixelTexture(canvas, { isColor: true });
}
