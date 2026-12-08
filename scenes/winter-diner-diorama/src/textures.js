import * as THREE from 'three';

function mulberry32(seed) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCanvas(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  return { canvas, ctx };
}

function finalizeTexture(canvas, { srgb = true, repeatX = 1, repeatY = 1, wrap = true } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  if (wrap) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

function createTileableValueNoise(period, seed) {
  const rand = mulberry32(seed);
  const grid = new Float32Array(period * period);
  for (let i = 0; i < grid.length; i++) grid[i] = rand();

  const fade = (t) => t * t * (3 - 2 * t);
  return (u, v) => {
    const x = ((u % 1) + 1) % 1 * period;
    const y = ((v % 1) + 1) % 1 * period;
    const x0 = Math.floor(x) % period;
    const y0 = Math.floor(y) % period;
    const x1 = (x0 + 1) % period;
    const y1 = (y0 + 1) % period;
    const fx = fade(x - Math.floor(x));
    const fy = fade(y - Math.floor(y));

    const v00 = grid[y0 * period + x0];
    const v10 = grid[y0 * period + x1];
    const v01 = grid[y1 * period + x0];
    const v11 = grid[y1 * period + x1];
    const a = v00 + (v10 - v00) * fx;
    const b = v01 + (v11 - v01) * fx;
    return a + (b - a) * fy;
  };
}

export function createSnowTextures() {
  const size = 512;
  const rand = mulberry32(195801);

  // Seamless multi-octave snow heightfield: wind-swept drifts + clumpy powder + fine snow grains
  const n1 = createTileableValueNoise(6, 1011);
  const n2 = createTileableValueNoise(14, 2022);
  const n3 = createTileableValueNoise(32, 3033);
  const n4 = createTileableValueNoise(72, 4044);

  const height = new Float32Array(size * size);
  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      // Subtle directional wind-sculpted ripples (sastrugi)
      const windWave = 0.5 + 0.5 * Math.sin((u * 2.0 + v * 1.0 + n1(u, v) * 0.45) * Math.PI * 2);
      const h =
        n1(u, v) * 0.42 +
        n2(u, v) * 0.28 +
        n3(u, v) * 0.16 +
        n4(u, v) * 0.08 +
        windWave * 0.06;
      height[y * size + x] = h;
    }
  }

  const colorC = makeCanvas(size, size);
  const normalC = makeCanvas(size, size);
  const roughC = makeCanvas(size, size);

  const colorImg = colorC.ctx.createImageData(size, size);
  const normalImg = normalC.ctx.createImageData(size, size);
  const roughImg = roughC.ctx.createImageData(size, size);

  const sampleH = (x, y) => {
    const wx = ((x % size) + size) % size;
    const wy = ((y % size) + size) % size;
    return height[wy * size + wx];
  };

  const normalStrength = 4.6;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      const h = height[y * size + x];
      const grain = rand();

      // Albedo: recessed snow hollows shift gently icy-blue, crests stay crisp bright snow
      const crest = Math.min(1, Math.max(0, (h - 0.18) / 0.68));
      const r = Math.round(218 + crest * 34 + (grain - 0.5) * 6);
      const g = Math.round(229 + crest * 25 + (grain - 0.5) * 5);
      const b = Math.round(244 + crest * 11 + (grain - 0.5) * 4);
      colorImg.data[idx] = Math.min(255, Math.max(0, r));
      colorImg.data[idx + 1] = Math.min(255, Math.max(0, g));
      colorImg.data[idx + 2] = Math.min(255, Math.max(0, b));
      colorImg.data[idx + 3] = 255;

      // Sobel 3x3 tangent-space normal map from heightfield + fine powder grain
      const tl = sampleH(x - 1, y - 1);
      const t = sampleH(x, y - 1);
      const tr = sampleH(x + 1, y - 1);
      const l = sampleH(x - 1, y);
      const rH = sampleH(x + 1, y);
      const bl = sampleH(x - 1, y + 1);
      const bH = sampleH(x, y + 1);
      const br = sampleH(x + 1, y + 1);

      let dx = (tr + 2 * rH + br) - (tl + 2 * l + bl);
      let dy = (bl + 2 * bH + br) - (tl + 2 * t + tr);
      // Add subtle granular powder micro-normal perturbation
      dx += (grain - 0.5) * 0.045;
      dy += (rand() - 0.5) * 0.045;

      let nx = -dx * normalStrength;
      let ny = -dy * normalStrength;
      let nz = 1.0;
      const invLen = 1.0 / Math.hypot(nx, ny, nz);
      nx *= invLen;
      ny *= invLen;
      nz *= invLen;

      normalImg.data[idx] = Math.round((nx * 0.5 + 0.5) * 255);
      normalImg.data[idx + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      normalImg.data[idx + 2] = Math.round((nz * 0.5 + 0.5) * 255);
      normalImg.data[idx + 3] = 255;

      // Roughness: soft powdery snow (0.82-0.95) with sparse glossy ice crystal specks
      let rough = 212 + Math.round((1 - crest) * 26 + (grain - 0.5) * 18);
      if (grain > 0.968) rough = 68 + Math.round(rand() * 35);
      rough = Math.min(250, Math.max(40, rough));
      roughImg.data[idx] = rough;
      roughImg.data[idx + 1] = rough;
      roughImg.data[idx + 2] = rough;
      roughImg.data[idx + 3] = 255;
    }
  }

  colorC.ctx.putImageData(colorImg, 0, 0);
  normalC.ctx.putImageData(normalImg, 0, 0);
  roughC.ctx.putImageData(roughImg, 0, 0);

  return {
    map: finalizeTexture(colorC.canvas, { srgb: true, repeatX: 3.5, repeatY: 3.5 }),
    normalMap: finalizeTexture(normalC.canvas, { srgb: false, repeatX: 3.5, repeatY: 3.5 }),
    roughnessMap: finalizeTexture(roughC.canvas, { srgb: false, repeatX: 3.5, repeatY: 3.5 }),
  };
}

export function createSoilTextures() {
  const w = 512;
  const h = 256;
  const rand = mulberry32(195802);

  const colorC = makeCanvas(w, h);
  const bumpC = makeCanvas(w, h);

  // Layered soil gradient
  const grad = colorC.ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0.0, '#6a4a33');
  grad.addColorStop(0.18, '#5b3c27');
  grad.addColorStop(0.55, '#462c1c');
  grad.addColorStop(1.0, '#2e1b10');
  colorC.ctx.fillStyle = grad;
  colorC.ctx.fillRect(0, 0, w, h);

  bumpC.ctx.fillStyle = '#707070';
  bumpC.ctx.fillRect(0, 0, w, h);

  // Horizontal earth strata
  for (let i = 0; i < 45; i++) {
    const y = rand() * h;
    const thickness = 3 + rand() * 14;
    colorC.ctx.fillStyle = rand() > 0.5 ? 'rgba(116, 82, 54, 0.22)' : 'rgba(36, 20, 12, 0.28)';
    colorC.ctx.fillRect(0, y, w, thickness);
  }

  // Pebbles, roots and clods
  for (let i = 0; i < 950; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const rx = 2 + rand() * 9;
    const ry = 1.5 + rand() * 6;
    const rot = rand() * Math.PI;
    const isStone = rand() > 0.65;

    colorC.ctx.save();
    colorC.ctx.translate(x, y);
    colorC.ctx.rotate(rot);
    if (isStone) {
      const shade = 75 + Math.floor(rand() * 55);
      colorC.ctx.fillStyle = `rgb(${shade + 12}, ${shade}, ${shade - 10})`;
    } else {
      const r = 45 + Math.floor(rand() * 55);
      colorC.ctx.fillStyle = `rgb(${r + 22}, ${r + 4}, ${Math.max(12, r - 12)})`;
    }
    colorC.ctx.beginPath();
    colorC.ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    colorC.ctx.fill();
    colorC.ctx.restore();

    bumpC.ctx.save();
    bumpC.ctx.translate(x, y);
    bumpC.ctx.rotate(rot);
    const b = isStone ? 205 : 155;
    bumpC.ctx.fillStyle = `rgba(${b},${b},${b},0.65)`;
    bumpC.ctx.beginPath();
    bumpC.ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    bumpC.ctx.fill();
    bumpC.ctx.restore();
  }

  // Frost rim at the very top of soil edge
  const frostGrad = colorC.ctx.createLinearGradient(0, 0, 0, 26);
  frostGrad.addColorStop(0, 'rgba(210, 224, 245, 0.52)');
  frostGrad.addColorStop(1, 'rgba(210, 224, 245, 0)');
  colorC.ctx.fillStyle = frostGrad;
  colorC.ctx.fillRect(0, 0, w, 26);

  return {
    map: finalizeTexture(colorC.canvas, { srgb: true, repeatX: 2, repeatY: 1 }),
    bumpMap: finalizeTexture(bumpC.canvas, { srgb: false, repeatX: 2, repeatY: 1 }),
  };
}

export function createCorrugatedSteelTextures() {
  const size = 512;
  const colorC = makeCanvas(size, size);
  const normalC = makeCanvas(size, size);
  const roughC = makeCanvas(size, size);
  const rand = mulberry32(195803);

  const ribs = 48;
  const ribW = size / ribs;
  const height = new Float32Array(size * size);

  // Build crisp fluted stainless heightfield + vertical panel seams + subtle rivets
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const ribPhase = (x % ribW) / ribW;
      // Classic Art Deco reeded flute profile (smooth rounded ridge with sharp valley)
      let h = Math.pow(Math.sin(ribPhase * Math.PI), 0.72) * 0.78;

      // Vertical panel joint seam every 16 ribs
      if (x % Math.round(size / 3) < 2) h *= 0.25;
      // Horizontal trim seam near top and bottom
      if (y < 14 || y > size - 14) h = 0.65;

      height[y * size + x] = h;
    }
  }

  const colorImg = colorC.ctx.createImageData(size, size);
  const normalImg = normalC.ctx.createImageData(size, size);
  const roughImg = roughC.ctx.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    const vNorm = y / size;
    // Slight brushed stainless variation & cold winter frost near bottom edge
    const bottomFrost = Math.max(0, (vNorm - 0.78) / 0.22);
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      const h = height[y * size + x];
      const hL = height[y * size + ((x - 1 + size) % size)];
      const hR = height[y * size + ((x + 1) % size)];
      const hU = height[((y - 1 + size) % size) * size + x];
      const hD = height[((y + 1) % size) * size + x];

      const brush = (rand() - 0.5) * 8;
      const base = 112 + h * 116 + brush;
      const r = Math.min(255, Math.max(0, Math.round(base * 0.94 + bottomFrost * 45)));
      const g = Math.min(255, Math.max(0, Math.round(base * 0.98 + bottomFrost * 50)));
      const b = Math.min(255, Math.max(0, Math.round(base * 1.05 + bottomFrost * 55)));
      colorImg.data[idx] = r;
      colorImg.data[idx + 1] = g;
      colorImg.data[idx + 2] = b;
      colorImg.data[idx + 3] = 255;

      let nx = -(hR - hL) * 4.2;
      let ny = -(hD - hU) * 2.4;
      let nz = 1.0;
      const inv = 1 / Math.hypot(nx, ny, nz);
      nx *= inv;
      ny *= inv;
      nz *= inv;
      normalImg.data[idx] = Math.round((nx * 0.5 + 0.5) * 255);
      normalImg.data[idx + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      normalImg.data[idx + 2] = Math.round((nz * 0.5 + 0.5) * 255);
      normalImg.data[idx + 3] = 255;

      const rough = Math.min(240, Math.max(48, Math.round(78 + (1 - h) * 46 + bottomFrost * 115 + (rand() - 0.5) * 14)));
      roughImg.data[idx] = rough;
      roughImg.data[idx + 1] = rough;
      roughImg.data[idx + 2] = rough;
      roughImg.data[idx + 3] = 255;
    }
  }

  colorC.ctx.putImageData(colorImg, 0, 0);
  normalC.ctx.putImageData(normalImg, 0, 0);
  roughC.ctx.putImageData(roughImg, 0, 0);

  // Subtle stainless rivets along top and bottom trim lines
  for (let i = 0; i < 12; i++) {
    const rx = (i + 0.5) * (size / 12);
    for (const ry of [18, size - 18]) {
      colorC.ctx.fillStyle = '#eef4fc';
      colorC.ctx.beginPath();
      colorC.ctx.arc(rx, ry, 2.4, 0, Math.PI * 2);
      colorC.ctx.fill();
      colorC.ctx.strokeStyle = 'rgba(45, 58, 76, 0.7)';
      colorC.ctx.lineWidth = 1;
      colorC.ctx.stroke();
    }
  }

  return {
    map: finalizeTexture(colorC.canvas, { srgb: true, repeatX: 5, repeatY: 1 }),
    normalMap: finalizeTexture(normalC.canvas, { srgb: false, repeatX: 5, repeatY: 1 }),
    roughnessMap: finalizeTexture(roughC.canvas, { srgb: false, repeatX: 5, repeatY: 1 }),
  };
}

export function createWindowFrostTexture() {
  const size = 256;
  const rand = mulberry32(195811);
  const { canvas, ctx } = makeCanvas(size, size);
  ctx.clearRect(0, 0, size, size);

  // Very subtle cold frost condensation clinging only to bottom corners & perimeter edges
  const gradBot = ctx.createLinearGradient(0, size * 0.72, 0, size);
  gradBot.addColorStop(0, 'rgba(218, 236, 255, 0.0)');
  gradBot.addColorStop(1, 'rgba(218, 236, 255, 0.34)');
  ctx.fillStyle = gradBot;
  ctx.fillRect(0, size * 0.72, size, size * 0.28);

  // Delicate frost specks near corners & edges (leaving center 82% crystal clear!)
  for (let i = 0; i < 900; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const dx = Math.abs(x / size - 0.5) * 2;
    const dy = Math.abs(y / size - 0.5) * 2;
    const edge = Math.max(dx, dy);
    if (edge < 0.74 && y < size * 0.80) continue;
    const alpha = Math.pow(Math.max(edge, y / size), 3) * (0.12 + rand() * 0.25);
    ctx.fillStyle = `rgba(225, 240, 255, ${alpha.toFixed(3)})`;
    const r = 1 + rand() * 3.5;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  return finalizeTexture(canvas, { srgb: true, wrap: false });
}

export function createStonePaverTextures() {
  const size = 256;
  const rand = mulberry32(195804);
  const colorC = makeCanvas(size, size);
  const bumpC = makeCanvas(size, size);

  colorC.ctx.fillStyle = '#8b837b';
  colorC.ctx.fillRect(0, 0, size, size);
  bumpC.ctx.fillStyle = '#808080';
  bumpC.ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 800; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 2 + rand() * 14;
    const bright = rand() > 0.5;
    colorC.ctx.fillStyle = bright ? 'rgba(180,168,154,0.16)' : 'rgba(72,66,64,0.16)';
    colorC.ctx.beginPath();
    colorC.ctx.arc(x, y, r, 0, Math.PI * 2);
    colorC.ctx.fill();

    bumpC.ctx.fillStyle = bright ? 'rgba(190,190,190,0.22)' : 'rgba(65,65,65,0.22)';
    bumpC.ctx.beginPath();
    bumpC.ctx.arc(x, y, r, 0, Math.PI * 2);
    bumpC.ctx.fill();
  }

  // Subtle frost flecks on stone edges
  for (let i = 0; i < 400; i++) {
    const x = rand() * size;
    const y = rand() * size;
    colorC.ctx.fillStyle = 'rgba(230,238,255,0.15)';
    colorC.ctx.fillRect(x, y, 2, 2);
  }

  return {
    map: finalizeTexture(colorC.canvas, { srgb: true, repeatX: 1, repeatY: 1 }),
    bumpMap: finalizeTexture(bumpC.canvas, { srgb: false, repeatX: 1, repeatY: 1 }),
  };
}

export function createDinerSignTextures() {
  const w = 1024;
  const h = 384;
  const colorC = makeCanvas(w, h);
  const emissiveC = makeCanvas(w, h);

  const drawPill = (ctx, pad, radius) => {
    const x = pad;
    const y = pad;
    const rw = w - pad * 2;
    const rh = h - pad * 2;
    const r = Math.min(radius, rh / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + rw - r, y);
    ctx.quadraticCurveTo(x + rw, y, x + rw, y + r);
    ctx.lineTo(x + rw, y + rh - r);
    ctx.quadraticCurveTo(x + rw, y + rh, x + rw - r, y + rh);
    ctx.lineTo(x + r, y + rh);
    ctx.quadraticCurveTo(x, y + rh, x, y + rh - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  };

  // Color canvas: rich retro diner crimson enamel
  const bgGrad = colorC.ctx.createLinearGradient(0, 0, 0, h);
  bgGrad.addColorStop(0, '#c21822');
  bgGrad.addColorStop(0.5, '#9e0e18');
  bgGrad.addColorStop(1, '#720810');
  colorC.ctx.fillStyle = bgGrad;
  colorC.ctx.fillRect(0, 0, w, h);

  // Subtle retro cream inner pinstripe border
  drawPill(colorC.ctx, 26, 156);
  colorC.ctx.lineWidth = 10;
  colorC.ctx.strokeStyle = '#ffe5bc';
  colorC.ctx.stroke();

  // Emissive canvas: keep crimson background dark so bloom ONLY catches border & crisp DINER letters!
  emissiveC.ctx.fillStyle = '#080102';
  emissiveC.ctx.fillRect(0, 0, w, h);

  drawPill(emissiveC.ctx, 26, 156);
  emissiveC.ctx.shadowColor = '#ff7b24';
  emissiveC.ctx.shadowBlur = 14;
  emissiveC.ctx.lineWidth = 7;
  emissiveC.ctx.strokeStyle = '#ffcb7a';
  emissiveC.ctx.stroke();

  // Letters on both canvases
  const drawText = (ctx, isEmissive) => {
    ctx.save();
    ctx.font = '900 184px "Arial Black", "Impact", "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const text = 'DINER';
    const letters = text.split('');
    const spacing = 164;
    const startX = w / 2 - ((letters.length - 1) * spacing) / 2;
    const cy = h / 2 + 8;

    // Subtle dark drop shadow on color map for sharp 3D legibility
    if (!isEmissive) {
      ctx.fillStyle = 'rgba(42, 4, 8, 0.72)';
      letters.forEach((ch, idx) => {
        ctx.fillText(ch, startX + idx * spacing + 5, cy + 7);
      });
    }

    // Outer warm neon trim
    ctx.shadowColor = isEmissive ? '#ff6f1c' : 'rgba(60, 0, 5, 0.55)';
    ctx.shadowBlur = isEmissive ? 24 : 8;
    ctx.lineWidth = 12;
    ctx.strokeStyle = isEmissive ? '#ff8733' : '#6e0a12';
    letters.forEach((ch, idx) => {
      ctx.strokeText(ch, startX + idx * spacing, cy);
    });

    // Crisp bright neon tube core
    ctx.shadowColor = isEmissive ? '#ffe09c' : 'transparent';
    ctx.shadowBlur = isEmissive ? 10 : 0;
    ctx.fillStyle = isEmissive ? '#ffefc4' : '#fff6df';
    letters.forEach((ch, idx) => {
      ctx.fillText(ch, startX + idx * spacing, cy);
    });
    ctx.restore();
  };

  drawText(colorC.ctx, false);
  drawText(emissiveC.ctx, true);

  return {
    map: finalizeTexture(colorC.canvas, { srgb: true, wrap: false }),
    emissiveMap: finalizeTexture(emissiveC.canvas, { srgb: true, wrap: false }),
  };
}

export function createInteriorWallTexture() {
  const w = 1024;
  const h = 512;
  const { canvas, ctx } = makeCanvas(w, h);

  // Warm cream tiled upper wall + classic 1950s cherry-wood & red wainscot lower wall
  ctx.fillStyle = '#f3dfc0';
  ctx.fillRect(0, 0, w, h);

  // Subtle cream subway tile grid on upper wall
  ctx.strokeStyle = 'rgba(178, 144, 108, 0.22)';
  ctx.lineWidth = 1.5;
  for (let ty = 0; ty < h * 0.58; ty += 24) {
    ctx.beginPath();
    ctx.moveTo(0, ty);
    ctx.lineTo(w, ty);
    ctx.stroke();
    const offset = (Math.floor(ty / 24) % 2) * 28;
    for (let tx = offset; tx < w; tx += 56) {
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(tx, ty + 24);
      ctx.stroke();
    }
  }

  // Lower warm mahogany/cherry wainscot with red accent band
  ctx.fillStyle = '#8b432b';
  ctx.fillRect(0, h * 0.58, w, h * 0.42);
  ctx.fillStyle = '#b42228';
  ctx.fillRect(0, h * 0.58, w, 18);
  ctx.fillStyle = '#dce4ee';
  ctx.fillRect(0, h * 0.568, w, 9);
  ctx.fillRect(0, h * 0.618, w, 6);

  // Helper to draw a retro menu letterboard
  const drawMenuBoard = (mx, my, mw, mh, title, items) => {
    // Chrome bezel frame
    ctx.fillStyle = '#ced8e4';
    ctx.fillRect(mx - 6, my - 6, mw + 12, mh + 12);
    ctx.fillStyle = '#1d222b';
    ctx.fillRect(mx, my, mw, mh);

    // Header strip
    ctx.fillStyle = '#c4242b';
    ctx.fillRect(mx + 6, my + 6, mw - 12, 30);
    ctx.fillStyle = '#fff3d6';
    ctx.font = 'bold 17px "Arial Black", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(title, mx + mw / 2, my + 21);

    // Menu rows
    ctx.font = 'bold 13px monospace';
    ctx.textAlign = 'left';
    items.forEach(([name, price], i) => {
      const ry = my + 54 + i * 24;
      ctx.fillStyle = '#f8e9ca';
      ctx.fillText(name, mx + 12, ry);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#ffbf64';
      ctx.fillText(price, mx + mw - 12, ry);
      ctx.textAlign = 'left';
    });
  };

  drawMenuBoard(220, 44, 196, 178, 'SPECIALS', [
    ['CHEESEBURGER', '.85'],
    ['PANCAKE STACK', '.65'],
    ['CHERRY PIE', '.40'],
    ['MILKSHAKE', '.45'],
    ['HOT COFFEE', '.20'],
  ]);

  drawMenuBoard(608, 44, 196, 178, 'GRILL & PIE', [
    ['BLT CLUB', '.75'],
    ['FRENCH FRIES', '.30'],
    ['APPLE PIE', '.40'],
    ['ROOT BEER', '.25'],
    ['EGGS & BACON', '.70'],
  ]);

  // Vintage framed diner posters on far left & far right
  const posters = [
    { x: 54, y: 58, pw: 118, ph: 146, bg: '#224756', badge: '#e8483c', label: 'COFFEE' },
    { x: 852, y: 58, pw: 118, ph: 146, bg: '#9e2629', badge: '#f4c258', label: 'PIE' },
  ];
  for (const p of posters) {
    ctx.fillStyle = '#5a3822';
    ctx.fillRect(p.x - 7, p.y - 7, p.pw + 14, p.ph + 14);
    ctx.fillStyle = '#fdf0d5';
    ctx.fillRect(p.x, p.y, p.pw, p.ph);
    ctx.fillStyle = p.bg;
    ctx.fillRect(p.x + 10, p.y + 10, p.pw - 20, p.ph - 20);
    ctx.fillStyle = p.badge;
    ctx.beginPath();
    ctx.arc(p.x + p.pw / 2, p.y + p.ph * 0.46, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff5e0';
    ctx.font = 'bold 16px "Arial Black", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(p.label, p.x + p.pw / 2, p.y + p.ph * 0.78);
  }

  // Retro wall clock centered above kitchen pass-through
  const cx = w / 2;
  const cy = 62;
  ctx.fillStyle = '#d4dde8';
  ctx.beginPath();
  ctx.arc(cx, cy, 32, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#b91f28';
  ctx.beginPath();
  ctx.arc(cx, cy, 27, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff8e8';
  ctx.beginPath();
  ctx.arc(cx, cy, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#242933';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx - 4, cy - 12);
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx - 14, cy + 2);
  ctx.stroke();

  return finalizeTexture(canvas, { srgb: true, wrap: false });
}

export function createCheckerFloorTexture() {
  const size = 512;
  const { canvas, ctx } = makeCanvas(size, size);
  const cells = 8;
  const step = size / cells;

  for (let y = 0; y < cells; y++) {
    for (let x = 0; x < cells; x++) {
      const light = (x + y) % 2 === 0;
      ctx.fillStyle = light ? '#f2e0c2' : '#2d2930';
      ctx.fillRect(x * step, y * step, step, step);
      // Subtle glossy bevel inside each diner linoleum tile
      ctx.strokeStyle = light ? 'rgba(182, 154, 118, 0.35)' : 'rgba(84, 78, 92, 0.35)';
      ctx.lineWidth = 2;
      ctx.strokeRect(x * step + 1, y * step + 1, step - 2, step - 2);
    }
  }

  return finalizeTexture(canvas, { srgb: true, repeatX: 5, repeatY: 3 });
}

export function createJukeboxTextures() {
  const w = 256;
  const h = 384;
  const colorC = makeCanvas(w, h);
  const emissiveC = makeCanvas(w, h);

  // Dark mahogany cabinet body
  colorC.ctx.fillStyle = '#5a2818';
  colorC.ctx.fillRect(0, 0, w, h);
  emissiveC.ctx.fillStyle = '#000000';
  emissiveC.ctx.fillRect(0, 0, w, h);

  // Glowing Wurlitzer rainbow neon arch tubes
  const drawArch = (ctx, isEmissive) => {
    const grad = ctx.createLinearGradient(0, 20, w, 240);
    grad.addColorStop(0.0, '#ff5938');
    grad.addColorStop(0.35, '#ffbe3d');
    grad.addColorStop(0.7, '#3ce3c8');
    grad.addColorStop(1.0, '#ff4d6a');
    ctx.strokeStyle = grad;
    ctx.lineWidth = isEmissive ? 22 : 24;
    ctx.beginPath();
    ctx.arc(w / 2, 145, 96, Math.PI, 0, false);
    ctx.lineTo(w / 2 + 96, 338);
    ctx.moveTo(w / 2 - 96, 145);
    ctx.lineTo(w / 2 - 96, 338);
    ctx.stroke();

    // Inner song selection title window (warm glowing yellow)
    ctx.fillStyle = isEmissive ? '#ffda88' : '#fff1ca';
    ctx.fillRect(58, 120, w - 116, 86);
    if (!isEmissive) {
      ctx.fillStyle = '#703a1e';
      for (let r = 0; r < 6; r++) {
        ctx.fillRect(68, 130 + r * 12, w - 136, 4);
      }
    }

    // Golden speaker grille bars at bottom
    ctx.fillStyle = isEmissive ? '#4c260a' : '#d6a456';
    ctx.fillRect(56, 224, w - 112, 114);
    ctx.fillStyle = '#2c170c';
    for (let s = 0; s < 9; s++) {
      ctx.fillRect(62, 232 + s * 11, w - 124, 5);
    }
  };

  drawArch(colorC.ctx, false);
  drawArch(emissiveC.ctx, true);

  return {
    map: finalizeTexture(colorC.canvas, { srgb: true, wrap: false }),
    emissiveMap: finalizeTexture(emissiveC.canvas, { srgb: true, wrap: false }),
  };
}

export function createOpenSignTextures() {
  const w = 256;
  const h = 128;
  const colorC = makeCanvas(w, h);
  const emissiveC = makeCanvas(w, h);

  colorC.ctx.fillStyle = '#18141c';
  colorC.ctx.fillRect(0, 0, w, h);
  emissiveC.ctx.fillStyle = '#040206';
  emissiveC.ctx.fillRect(0, 0, w, h);

  const draw = (ctx, isEmissive) => {
    // Blue-cyan neon border pill
    ctx.strokeStyle = isEmissive ? '#52e0ff' : '#80ecff';
    ctx.lineWidth = 8;
    ctx.strokeRect(12, 12, w - 24, h - 24);

    // Bright red-orange OPEN neon text
    ctx.font = '900 66px "Arial Black", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = isEmissive ? '#ff3c2e' : 'transparent';
    ctx.shadowBlur = isEmissive ? 16 : 0;
    ctx.fillStyle = isEmissive ? '#ff7d66' : '#ffcdc2';
    ctx.fillText('OPEN', w / 2, h / 2 + 4);
  };

  draw(colorC.ctx, false);
  draw(emissiveC.ctx, true);

  return {
    map: finalizeTexture(colorC.canvas, { srgb: true, wrap: false }),
    emissiveMap: finalizeTexture(emissiveC.canvas, { srgb: true, wrap: false }),
  };
}

export function createSoftParticleTexture() {
  const size = 128;
  const { canvas, ctx } = makeCanvas(size, size);
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
  g.addColorStop(0.35, 'rgba(240, 248, 255, 0.85)');
  g.addColorStop(0.7, 'rgba(210, 230, 255, 0.25)');
  g.addColorStop(1.0, 'rgba(200, 225, 255, 0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);

  return finalizeTexture(canvas, { srgb: true, wrap: false });
}

export function createLouverTexture() {
  const size = 256;
  const colorC = makeCanvas(size, size);
  const bumpC = makeCanvas(size, size);

  colorC.ctx.fillStyle = '#8b99ac';
  colorC.ctx.fillRect(0, 0, size, size);
  bumpC.ctx.fillStyle = '#808080';
  bumpC.ctx.fillRect(0, 0, size, size);

  // Outer bezel frame
  colorC.ctx.strokeStyle = '#627082';
  colorC.ctx.lineWidth = 18;
  colorC.ctx.strokeRect(9, 9, size - 18, size - 18);

  const slats = 11;
  const pad = 28;
  const step = (size - pad * 2) / slats;
  for (let i = 0; i < slats; i++) {
    const y = pad + i * step;
    colorC.ctx.fillStyle = '#333d4b';
    colorC.ctx.fillRect(pad, y, size - pad * 2, step * 0.45);
    colorC.ctx.fillStyle = '#aebccc';
    colorC.ctx.fillRect(pad, y + step * 0.45, size - pad * 2, step * 0.35);

    bumpC.ctx.fillStyle = '#1d1d1d';
    bumpC.ctx.fillRect(pad, y, size - pad * 2, step * 0.45);
    bumpC.ctx.fillStyle = '#dcdcdc';
    bumpC.ctx.fillRect(pad, y + step * 0.45, size - pad * 2, step * 0.35);
  }

  return {
    map: finalizeTexture(colorC.canvas, { srgb: true, wrap: false }),
    bumpMap: finalizeTexture(bumpC.canvas, { srgb: false, wrap: false }),
  };
}

export function createPineNeedleTexture() {
  const size = 512;
  const rand = mulberry32(195809);
  const { canvas, ctx } = makeCanvas(size, size);
  ctx.clearRect(0, 0, size, size);

  const drawTwigNeedles = (x0, y0, x1, y1, needleLen, density, frostBias = 0) => {
    const dx = x1 - x0;
    const dy = y1 - y0;
    const len = Math.hypot(dx, dy);
    const angle = Math.atan2(dy, dx);

    // Draw rich layered pine needles radiating along both sides of the twig
    for (let i = 0; i <= density; i++) {
      const t = i / density;
      const bx = x0 + dx * t;
      const by = y0 + dy * t;
      const taper = 0.32 + 0.68 * Math.sin(Math.min(1, t * 0.92 + 0.08) * Math.PI * 0.88);
      const nLen = needleLen * taper * (0.78 + rand() * 0.42);

      for (const side of [-1, 1]) {
        // Two angled needles per side for plush conifer volume
        for (let k = 0; k < 2; k++) {
          const spread = (0.48 + k * 0.34 + (rand() - 0.5) * 0.24) * side;
          const na = angle + spread;
          const ex = bx + Math.cos(na) * nLen;
          const ey = by + Math.sin(na) * nLen;

          const shade = rand();
          const frosted = shade > 0.83 - frostBias && t > 0.35;
          if (frosted) {
            ctx.strokeStyle = `rgba(${176 + Math.floor(rand() * 48)}, ${202 + Math.floor(rand() * 38)}, ${214 + Math.floor(rand() * 35)}, 0.96)`;
          } else {
            const r = 18 + Math.floor(shade * 26);
            const g = 46 + Math.floor(shade * 48);
            const b = 40 + Math.floor(shade * 38);
            ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, 0.98)`;
          }
          ctx.lineWidth = 2.6 + rand() * 2.2;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(bx, by);
          ctx.lineTo(ex, ey);
          ctx.stroke();
        }
      }
    }

    // Woody dark brown twig spine
    ctx.strokeStyle = '#3a271c';
    ctx.lineWidth = Math.max(3.5, len * 0.028);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.stroke();
  };

  // Main central spruce spray growing from bottom (y=496) toward tip (y=28)
  const cx = size * 0.5;
  // Side lateral shoots branching outward like a real spruce bough
  const shoots = [
    { startY: 435, dir: -1, len: 185, ang: -0.92, nLen: 46 },
    { startY: 425, dir: 1, len: 185, ang: 0.92, nLen: 46 },
    { startY: 345, dir: -1, len: 170, ang: -0.82, nLen: 44 },
    { startY: 335, dir: 1, len: 170, ang: 0.82, nLen: 44 },
    { startY: 255, dir: -1, len: 145, ang: -0.72, nLen: 40 },
    { startY: 245, dir: 1, len: 145, ang: 0.72, nLen: 40 },
    { startY: 165, dir: -1, len: 108, ang: -0.62, nLen: 34 },
    { startY: 160, dir: 1, len: 108, ang: 0.62, nLen: 34 },
    { startY: 96, dir: -1, len: 68, ang: -0.52, nLen: 26 },
    { startY: 92, dir: 1, len: 68, ang: 0.52, nLen: 26 },
  ];

  // Draw central stalk first as deep green base
  drawTwigNeedles(cx, 492, cx, 32, 54, 62, 0.05);

  for (const s of shoots) {
    const a = -Math.PI / 2 + s.ang;
    const x1 = cx + Math.cos(a) * s.len;
    const y1 = s.startY + Math.sin(a) * s.len;
    drawTwigNeedles(cx, s.startY, x1, y1, s.nLen, 34, 0.08);
  }

  // Final plush foreground needles along central spine so spray looks rich and layered
  drawTwigNeedles(cx, 468, cx, 26, 44, 48, 0.10);

  const tex = finalizeTexture(canvas, { srgb: true, wrap: false });
  tex.generateMipmaps = true;
  return tex;
}

export function createBarkTextures() {
  const w = 256;
  const h = 512;
  const rand = mulberry32(195810);
  const colorC = makeCanvas(w, h);
  const bumpC = makeCanvas(w, h);

  colorC.ctx.fillStyle = '#3d2c22';
  colorC.ctx.fillRect(0, 0, w, h);
  bumpC.ctx.fillStyle = '#787878';
  bumpC.ctx.fillRect(0, 0, w, h);

  // Vertical rough bark furrows & ridges
  for (let i = 0; i < 240; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const bw = 2 + rand() * 8;
    const bh = 28 + rand() * 95;
    const dark = rand() > 0.48;
    colorC.ctx.fillStyle = dark ? 'rgba(26, 17, 13, 0.55)' : 'rgba(94, 72, 58, 0.42)';
    colorC.ctx.fillRect(x, y, bw, bh);

    bumpC.ctx.fillStyle = dark ? 'rgba(30, 30, 30, 0.65)' : 'rgba(215, 215, 215, 0.55)';
    bumpC.ctx.fillRect(x, y, bw, bh);
  }

  // Subtle winter frost dust caught inside bark crevices
  for (let i = 0; i < 160; i++) {
    const x = rand() * w;
    const y = rand() * h;
    colorC.ctx.fillStyle = 'rgba(205, 220, 240, 0.16)';
    colorC.ctx.fillRect(x, y, 2 + rand() * 3, 6 + rand() * 20);
  }

  return {
    map: finalizeTexture(colorC.canvas, { srgb: true, repeatX: 2, repeatY: 3 }),
    bumpMap: finalizeTexture(bumpC.canvas, { srgb: false, repeatX: 2, repeatY: 3 }),
  };
}
