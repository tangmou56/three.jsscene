import * as THREE from 'three';

/**
 * Curated Fresh Anime / Manga Palette (Makoto Shinkai / KyoAni spring mood)
 */
export const PALETTE = {
  ink: 0x303954,
  // Sky & atmosphere presets
  skyDayTop: 0xd9f1ff,
  skyDayBottom: 0xfff3f7,
  skySunsetTop: 0xffd2c2,
  skySunsetBottom: 0xffeef0,
  skyNightTop: 0x26355a,
  skyNightBottom: 0x4b5c8c,

  // Ground & square slice cutaway
  asphalt: 0x6f7c91,
  asphaltStripe: 0xfbfcfe,
  sidewalk: 0xe9edf3,
  curb: 0xd9e0ea,
  tactileYellow: 0xf7cf47,
  padStone: 0xf2eee7,
  soilTop: 0xe6dacb,
  soilMid: 0xc9a58a,
  soilDeep: 0xa68069,
  pipeBlue: 0x73a8c9,
  pipeClay: 0xd48b6a,

  // 7-Eleven store
  wallCream: 0xfbf8f1,
  wallBase: 0xd7d1c6,
  roofGrey: 0xcfd6e0,
  sevenOrange: 0xf58220,
  sevenGreen: 0x008562,
  sevenRed: 0xe52a32,
  glassTint: 0xbfe7ff,
  interiorWarm: 0xfff1cc,
  metalSilver: 0xdbe3ec,
  metalDark: 0x525d73,

  // Sakura & foliage
  bark: 0x61494d,
  sakuraLight: 0xffeef4,
  sakuraMain: 0xffc7dc,
  sakuraMid: 0xffa6c9,
  sakuraDeep: 0xf28bb5,
  bushLight: 0x9bd98d,
  bushMid: 0x74be74,
  bushDark: 0x569c65,

  // Street props
  vendingBlue: 0x56a8e8,
  vendingWhite: 0xf8fbff,
  postRed: 0xe64d4d,
  carMint: 0x9be2d5,
  carCream: 0xfff8eb,
  bikeYellow: 0xffd166,
  bikeBlue: 0x70b5f9,
  guardrailWhite: 0xf7f9fc,
};

let cachedToonGradient3 = null;
let cachedToonGradient4 = null;

/**
 * Crisp anime cel-shading gradient map (NearestFilter for clean manga bands).
 */
export function getToonGradient(steps = 4) {
  if (steps === 3 && cachedToonGradient3) return cachedToonGradient3;
  if (steps === 4 && cachedToonGradient4) return cachedToonGradient4;

  const values = steps === 3
    ? [155, 212, 255]
    : [148, 192, 232, 255];

  const data = new Uint8Array(values.length * 4);
  for (let i = 0; i < values.length; i++) {
    const v = values[i];
    data[i * 4 + 0] = v;
    data[i * 4 + 1] = v;
    data[i * 4 + 2] = v;
    data[i * 4 + 3] = 255;
  }

  const tex = new THREE.DataTexture(data, values.length, 1, THREE.RGBAFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;

  if (steps === 3) cachedToonGradient3 = tex;
  else cachedToonGradient4 = tex;
  return tex;
}

/**
 * Create a fresh manga MeshToonMaterial with crisp cel-shading bands.
 */
export function makeToonMaterial(options = {}) {
  const { steps = 4, roughness: _r, metalness: _m, ...rest } = options;
  return new THREE.MeshToonMaterial({
    gradientMap: getToonGradient(steps),
    ...rest,
  });
}

// Registry of manga outline meshes so the HUD toggle can hide/show them cleanly
export const outlineMeshes = [];

const sharedEdgeLineMat = new THREE.LineBasicMaterial({
  color: PALETTE.ink,
  transparent: true,
  opacity: 0.42,
});

const sharedSoftEdgeLineMat = new THREE.LineBasicMaterial({
  color: PALETTE.ink,
  transparent: true,
  opacity: 0.24,
});

/**
 * Attach clean manga architectural ink lines along hard edges of a mesh.
 */
export function addMangaEdges(mesh, thresholdAngle = 24, soft = false) {
  const edges = new THREE.EdgesGeometry(mesh.geometry, thresholdAngle);
  const lines = new THREE.LineSegments(edges, soft ? sharedSoftEdgeLineMat : sharedEdgeLineMat);
  lines.name = 'manga-outline';
  lines.renderOrder = 2;
  mesh.add(lines);
  outlineMeshes.push(lines);
  return lines;
}

/**
 * Helper to create a cel-shaded mesh with shadows & optional manga edges.
 */
export function createToonMesh(geometry, materialOptions, {
  castShadow = true,
  receiveShadow = true,
  outline = true,
  outlineAngle = 24,
  softOutline = false,
  name = '',
} = {}) {
  const mat =
    Array.isArray(materialOptions) || materialOptions.isMaterial
      ? materialOptions
      : makeToonMaterial(materialOptions);
  const mesh = new THREE.Mesh(geometry, mat);
  mesh.castShadow = castShadow;
  mesh.receiveShadow = receiveShadow;
  if (name) mesh.name = name;
  if (outline) {
    addMangaEdges(mesh, outlineAngle, softOutline);
  }
  return mesh;
}

/**
 * Canvas helper producing an sRGB THREE.CanvasTexture.
 */
export function createCanvasTexture(width, height, drawFn, { repeatX = 1, repeatY = 1 } = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  drawFn(ctx, width, height);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  return tex;
}

/**
 * Create iconic 7-Eleven fascia texture (white top, orange/green/red bands, crisp logo).
 */
export function create711FasciaTexture({ showLogo = true } = {}) {
  return createCanvasTexture(1024, 256, (ctx, w, h) => {
    ctx.fillStyle = '#fdfcf9';
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#f58220';
    ctx.fillRect(0, 26, w, 46);

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 72, w, 12);

    ctx.fillStyle = '#008562';
    ctx.fillRect(0, 84, w, 72);

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 156, w, 12);

    ctx.fillStyle = '#e52a32';
    ctx.fillRect(0, 168, w, 46);

    ctx.fillStyle = '#e4e8ef';
    ctx.fillRect(0, h - 18, w, 18);

    if (showLogo) {
      const bw = 444;
      const bh = 168;
      const bx = (w - bw) / 2;
      const by = (h - bh) / 2 - 4;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 14);
      ctx.fill();
      ctx.strokeStyle = '#303954';
      ctx.lineWidth = 4;
      ctx.stroke();

      drawSevenEmblem(ctx, bx + 28, by + 22, 104, 124);

      ctx.fillStyle = '#008562';
      ctx.font = '900 52px "Arial Black", "Helvetica Neue", sans-serif';
      ctx.textBaseline = 'middle';
      ctx.fillText('ELEVEN', bx + 148, by + bh / 2 + 4);
    }
  });
}

export function drawSevenEmblem(ctx, x, y, w, h) {
  ctx.save();
  ctx.translate(x, y);

  ctx.fillStyle = '#f58220';
  ctx.beginPath();
  ctx.moveTo(w * 0.08, h * 0.05);
  ctx.lineTo(w * 0.90, h * 0.05);
  ctx.quadraticCurveTo(w * 0.92, h * 0.28, w * 0.65, h * 0.44);
  ctx.lineTo(w * 0.36, h * 0.44);
  ctx.quadraticCurveTo(w * 0.56, h * 0.28, w * 0.52, h * 0.24);
  ctx.lineTo(w * 0.08, h * 0.24);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#e52a32';
  ctx.beginPath();
  ctx.moveTo(w * 0.34, h * 0.56);
  ctx.lineTo(w * 0.62, h * 0.56);
  ctx.lineTo(w * 0.54, h * 0.96);
  ctx.lineTo(w * 0.28, h * 0.96);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#008562';
  ctx.fillRect(w * 0.06, h * 0.46, w * 0.88, h * 0.09);

  ctx.restore();
}

export function createPoleSignTexture() {
  return createCanvasTexture(256, 512, (ctx, w, h) => {
    ctx.fillStyle = '#fffdf9';
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(14, 14, w - 28, 224);
    ctx.strokeStyle = '#303954';
    ctx.lineWidth = 6;
    ctx.strokeRect(14, 14, w - 28, 224);

    ctx.fillStyle = '#f58220';
    ctx.fillRect(20, 20, w - 40, 20);
    ctx.fillStyle = '#008562';
    ctx.fillRect(20, 44, w - 40, 14);
    ctx.fillStyle = '#e52a32';
    ctx.fillRect(20, 212, w - 40, 20);

    drawSevenEmblem(ctx, 72, 68, 112, 134);

    ctx.fillStyle = '#008562';
    ctx.fillRect(14, 254, w - 28, 62);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 32px "Arial Black", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('OPEN 24H', w / 2, 286);

    ctx.fillStyle = '#fff7ec';
    ctx.fillRect(14, 332, w - 28, 72);
    ctx.strokeStyle = '#f58220';
    ctx.lineWidth = 6;
    ctx.strokeRect(14, 332, w - 28, 72);
    ctx.fillStyle = '#2c3550';
    ctx.font = '800 32px "Hiragino Sans", "Noto Sans SC", sans-serif';
    ctx.fillText('酒・たばこ', w / 2, 370);

    ctx.fillStyle = '#eaf6ff';
    ctx.fillRect(14, 420, w - 28, 76);
    ctx.strokeStyle = '#3894d6';
    ctx.lineWidth = 6;
    ctx.strokeRect(14, 420, w - 28, 76);
    ctx.fillStyle = '#1b6ca8';
    ctx.font = '900 42px "Arial Black", sans-serif';
    ctx.fillText('ATM', w / 2, 460);
  });
}

export function createWallTileTexture() {
  return createCanvasTexture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#fbf8f1';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(130, 125, 115, 0.22)';
    ctx.lineWidth = 2;
    const cols = 8;
    const rows = 16;
    const cw = w / cols;
    const rh = h / rows;

    for (let r = 0; r < rows; r++) {
      const offset = (r % 2) * (cw / 2);
      ctx.beginPath();
      ctx.moveTo(0, r * rh);
      ctx.lineTo(w, r * rh);
      ctx.stroke();
      for (let c = 0; c <= cols; c++) {
        const x = (c * cw + offset) % w;
        ctx.beginPath();
        ctx.moveTo(x, r * rh);
        ctx.lineTo(x, (r + 1) * rh);
        ctx.stroke();
      }
    }
  }, { repeatX: 2, repeatY: 1 });
}

export function createRoadTexture() {
  return createCanvasTexture(1024, 512, (ctx, w, h) => {
    ctx.fillStyle = '#738096';
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 1600; i++) {
      const rx = (Math.sin(i * 12.9898) * 43758.5453) % 1;
      const ry = (Math.sin(i * 78.233) * 43758.5453) % 1;
      const x = Math.abs(rx) * w;
      const y = Math.abs(ry) * h;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.05)' : 'rgba(42,52,74,0.06)';
      ctx.fillRect(x, y, 4, 3);
    }

    ctx.fillStyle = '#f8fbff';
    ctx.fillRect(0, 26, w, 12);
    ctx.fillRect(0, h - 38, w, 12);

    ctx.fillStyle = '#fff9ec';
    for (let x = 28; x < 640; x += 110) {
      ctx.fillRect(x, h / 2 - 7, 66, 14);
    }

    ctx.fillStyle = '#fbfdff';
    ctx.fillRect(670, h / 2 + 12, 22, h / 2 - 52);

    const cwX = 735;
    const cwW = 195;
    const stripeCount = 6;
    const margin = 52;
    const availH = h - margin * 2;
    const step = availH / stripeCount;
    ctx.fillStyle = '#fbfdff';
    for (let i = 0; i < stripeCount; i++) {
      ctx.fillRect(cwX, margin + i * step + 8, cwW, step * 0.56);
    }

    const petalColors = ['#ffd4e5', '#ffb3cf', '#fff0f6'];
    for (let i = 0; i < 55; i++) {
      const px = Math.abs(Math.sin(i * 91.7) * 999) % w;
      const py = 12 + (Math.abs(Math.cos(i * 37.3) * 999) % 125);
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(i * 0.7);
      ctx.fillStyle = petalColors[i % petalColors.length];
      ctx.beginPath();
      ctx.ellipse(0, 0, 5.5, 3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  });
}

export function createSidewalkTexture() {
  return createCanvasTexture(1024, 256, (ctx, w, h) => {
    ctx.fillStyle = '#ebeff5';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(110, 124, 150, 0.25)';
    ctx.lineWidth = 2;
    const cols = 24;
    const rows = 4;
    for (let c = 0; c <= cols; c++) {
      const x = (c / cols) * w;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let r = 0; r <= rows; r++) {
      const y = (r / rows) * h;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    const petalColors = ['#ffc7dc', '#ff9fc4', '#ffe9f2'];
    for (let i = 0; i < 70; i++) {
      const px = Math.abs(Math.sin(i * 53.1) * 999) % w;
      const py = Math.abs(Math.cos(i * 29.7) * 999) % h;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(i * 1.1);
      ctx.fillStyle = petalColors[i % petalColors.length];
      ctx.beginPath();
      ctx.ellipse(0, 0, 6, 3.3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  });
}

export function createVendingTexture() {
  return createCanvasTexture(256, 512, (ctx, w, h) => {
    ctx.fillStyle = '#f8fbff';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#4ea5e6';
    ctx.fillRect(0, 0, w, 58);
    ctx.fillRect(0, h - 78, w, 78);

    ctx.fillStyle = '#dff2ff';
    ctx.fillRect(18, 72, w - 36, 224);
    ctx.strokeStyle = '#303954';
    ctx.lineWidth = 4;
    ctx.strokeRect(18, 72, w - 36, 224);

    const drinkColors = ['#ff6b81', '#54a0ff', '#1dd1a1', '#feca57', '#ff9f43', '#48dbfb', '#ff9ff3'];
    for (let row = 0; row < 3; row++) {
      const shelfY = 136 + row * 68;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(22, shelfY, w - 44, 10);
      for (let col = 0; col < 6; col++) {
        const dx = 30 + col * 33;
        ctx.fillStyle = drinkColors[(row * 5 + col) % drinkColors.length];
        ctx.beginPath();
        ctx.roundRect(dx, shelfY - 38, 22, 36, 4);
        ctx.fill();
        ctx.fillStyle = row === 2 && col > 3 ? '#ff5e57' : '#34ace0';
        ctx.fillRect(dx + 3, shelfY + 3, 16, 5);
      }
    }

    ctx.fillStyle = '#3c4763';
    ctx.fillRect(168, 316, 62, 74);
    ctx.fillStyle = '#7ef9ff';
    ctx.fillRect(178, 326, 42, 16);

    ctx.fillStyle = '#2d3752';
    ctx.beginPath();
    ctx.roundRect(24, 344, 130, 74, 8);
    ctx.fill();
    ctx.fillStyle = '#47567a';
    ctx.fillRect(34, 356, 110, 18);
  });
}

export function createNoboriTexture() {
  return createCanvasTexture(128, 384, (ctx, w, h) => {
    ctx.fillStyle = '#fff5f8';
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#ff8fb8';
    ctx.fillRect(0, 0, w, 66);
    ctx.fillStyle = '#008562';
    ctx.fillRect(0, h - 54, w, 54);

    ctx.strokeStyle = '#ff8fb8';
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, w - 8, h - 8);

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 32px "Hiragino Sans", "Noto Sans SC", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('春限定', w / 2, 36);

    ctx.fillStyle = '#e52a32';
    ctx.font = '900 44px "Hiragino Sans", "Noto Sans SC", sans-serif';
    const chars = ['桜', 'ス', 'イ', 'ー', 'ツ'];
    chars.forEach((ch, idx) => {
      ctx.fillText(ch, w / 2, 110 + idx * 45);
    });

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 22px "Arial", sans-serif';
    ctx.fillText('7-CAFÉ', w / 2, h - 27);
  });
}

export function createCrosswalkSignTexture() {
  return createCanvasTexture(128, 128, (ctx, w, h) => {
    ctx.fillStyle = '#2d84d8';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 8;
    ctx.strokeRect(8, 8, w - 16, h - 16);

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(w * 0.52, h * 0.28, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(w * 0.45, h * 0.39, 14, 28);
    ctx.lineWidth = 9;
    ctx.strokeStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(w * 0.49, h * 0.65);
    ctx.lineTo(w * 0.34, h * 0.84);
    ctx.moveTo(w * 0.55, h * 0.65);
    ctx.lineTo(w * 0.70, h * 0.84);
    ctx.stroke();
    ctx.fillRect(22, 102, 20, 8);
    ctx.fillRect(54, 102, 20, 8);
    ctx.fillRect(86, 102, 20, 8);
  });
}
