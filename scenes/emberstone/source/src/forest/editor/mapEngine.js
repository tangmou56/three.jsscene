import { fringe, fbm as stoneNoise } from "../../map.js";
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
import {
  createCliffTexture,
  createRockTexture,
  createBarkTexture,
  createCutWoodTexture,
  createBroadleafTextures,
  createPineTexture,
  createGrassTuftTexture,
  createLushFlowerTexture,
  createWaterTexture,
  createFlameTexture,
} from '../materials/pixelTextures.js';
import { createBoulderMesh } from '../scene/props.js';

export const CELL_SIZE = 0.5;
export const CHUNK_CELLS = 12; // 12 x 12 cells = 6.0 x 6.0 world units per independent chunk!

export function cellKey(gx, gz) {
  return `${gx},${gz}`;
}

export function parseKey(key) {
  const comma = key.indexOf(',');
  return [Number(key.slice(0, comma)), Number(key.slice(comma + 1))];
}

export function worldToGrid(x, z) {
  return [Math.floor(x / CELL_SIZE), Math.floor(z / CELL_SIZE)];
}

export function gridToWorld(gx, gz) {
  return [(gx + 0.5) * CELL_SIZE, (gz + 0.5) * CELL_SIZE];
}

export function chunkCoord(g) {
  return Math.floor(g / CHUNK_CELLS);
}

function mixRGB(a, b, t) {
  return [
    Math.round(lerp(a[0], b[0], t)),
    Math.round(lerp(a[1], b[1], t)),
    Math.round(lerp(a[2], b[2], t)),
  ];
}

// =========================================================
// UNBOUNDED SPARSE MAP DATA MODEL (v3: Biomes + Entity Pins)
// =========================================================
export function createMapData(seed = 2026) {
  return {
    version: 3,
    cellSize: CELL_SIZE,
    seed,
    core: new Set(),
    road: new Set(),
    water: new Set(),
    graveyard: new Set(),
    flowers: new Set(),
    ruins: new Set(),
    campfires: [],
    pins: [], // [{ id, x, z, kind, title, note }]
  };
}

export function cloneMapData(src) {
  return {
    version: src.version,
    cellSize: src.cellSize,
    seed: src.seed,
    core: new Set(src.core),
    road: new Set(src.road),
    water: new Set(src.water),
    graveyard: new Set(src.graveyard),
    flowers: new Set(src.flowers),
    ruins: new Set(src.ruins),
    campfires: src.campfires.map((c) => ({ x: c.x, z: c.z })),
    pins: src.pins.map((p) => ({ ...p })),
  };
}

export function fillDefaultMapData(data) {
  clearMapData(data);
  for (let gz = -14; gz <= 14; gz++) {
    for (let gx = -14; gx <= 14; gx++) {
      const [wx, wz] = gridToWorld(gx, gz);
      const r = Math.hypot(wx * 0.96, wz * 0.96);
      const wobble = (fbm2D(wx * 0.25 + 3.1, wz * 0.25 - 1.7, 2, 307) - 0.5) * 1.8;
      if (r < 6.4 + wobble) {
        data.core.add(cellKey(gx, gz));
      }
    }
  }
  for (const key of data.core) {
    const [gx, gz] = parseKey(key);
    const [wx, wz] = gridToWorld(gx, gz);
    if (distanceToPath(wx, wz) < 1.1) {
      data.road.add(key);
    }
  }
  data.campfires = [{ x: 0.0, z: 0.2 }];
  data.pins = [];
  return data;
}

export function clearMapData(data) {
  data.core.clear();
  data.road.clear();
  data.water.clear();
  data.graveyard.clear();
  data.flowers.clear();
  data.ruins.clear();
  data.campfires = [];
  data.pins = [];
  return data;
}

// Local magnetic edge snap & narrow-gap auto-fill (operates ONLY in local stroke bounds when provided!)
export function snapAndFillSmallGaps(cellSet, maxPasses = 2, bridgeSpan = 2, localBounds = null) {
  if (cellSet.size === 0) return 0;
  let totalAdded = 0;

  for (let pass = 0; pass < maxPasses; pass++) {
    const candidates = new Set();
    if (localBounds) {
      const minX = localBounds.minGx - bridgeSpan - 1;
      const maxX = localBounds.maxGx + bridgeSpan + 1;
      const minZ = localBounds.minGz - bridgeSpan - 1;
      const maxZ = localBounds.maxGz + bridgeSpan + 1;
      for (let gz = minZ; gz <= maxZ; gz++) {
        for (let gx = minX; gx <= maxX; gx++) {
          const nk = cellKey(gx, gz);
          if (!cellSet.has(nk)) candidates.add(nk);
        }
      }
    } else {
      for (const k of cellSet) {
        const [gx, gz] = parseKey(k);
        for (let dz = -1; dz <= 1; dz++) {
          for (let dx = -1; dx <= 1; dx++) {
            if (dx === 0 && dz === 0) continue;
            const nk = cellKey(gx + dx, gz + dz);
            if (!cellSet.has(nk)) candidates.add(nk);
          }
        }
      }
    }

    const toFill = [];
    for (const ck of candidates) {
      const [x, z] = parseKey(ck);
      let n8 = 0;
      let n4 = 0;
      for (let dz = -1; dz <= 1; dz++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (dx === 0 && dz === 0) continue;
          if (cellSet.has(cellKey(x + dx, z + dz))) {
            n8++;
            if (dx === 0 || dz === 0) n4++;
          }
        }
      }
      if (n4 >= 3 || n8 >= 5) {
        toFill.push(ck);
        continue;
      }

      let bridged = false;
      const axes = [
        [1, 0],
        [0, 1],
        [1, 1],
        [1, -1],
      ];
      for (const [ax, az] of axes) {
        let hitPos = false;
        let hitNeg = false;
        for (let step = 1; step <= bridgeSpan; step++) {
          if (cellSet.has(cellKey(x + ax * step, z + az * step))) hitPos = true;
          if (cellSet.has(cellKey(x - ax * step, z - az * step))) hitNeg = true;
        }
        if (hitPos && hitNeg) {
          bridged = true;
          break;
        }
      }
      if (bridged) toFill.push(ck);
    }

    if (toFill.length === 0) break;
    for (const fk of toFill) cellSet.add(fk);
    totalAdded += toFill.length;
  }

  return totalAdded;
}

function setToPairs(set) {
  const arr = [];
  for (const k of set) arr.push(parseKey(k));
  return arr;
}

export function serializeMapData(data) {
  return JSON.stringify(
    {
      version: 3,
      cellSize: CELL_SIZE,
      seed: data.seed,
      core: setToPairs(data.core),
      road: setToPairs(data.road),
      water: setToPairs(data.water),
      graveyard: setToPairs(data.graveyard),
      flowers: setToPairs(data.flowers),
      ruins: setToPairs(data.ruins),
      campfires: data.campfires,
      pins: data.pins,
      exportedAt: new Date().toISOString(),
    },
    null,
    2
  );
}

export function deserializeMapData(jsonStr) {
  const obj = typeof jsonStr === 'string' ? JSON.parse(jsonStr) : jsonStr;
  if (!obj) throw new Error('无效的地图 JSON');

  const data = createMapData(Number(obj.seed) || 2026);
  const loadPairs = (arr, target, requireCore = false) => {
    if (!Array.isArray(arr)) return;
    for (const pair of arr) {
      if (Array.isArray(pair) && pair.length >= 2) {
        const k = cellKey(Math.round(pair[0]), Math.round(pair[1]));
        if (!requireCore || data.core.has(k)) target.add(k);
      }
    }
  };

  if (Array.isArray(obj.core)) {
    loadPairs(obj.core, data.core, false);
    loadPairs(obj.road, data.road, true);
    loadPairs(obj.water, data.water, true);
    loadPairs(obj.graveyard, data.graveyard, true);
    loadPairs(obj.flowers, data.flowers, true);
    loadPairs(obj.ruins, data.ruins, true);
  } else if (Array.isArray(obj.land) && obj.gridSize) {
    const N = Number(obj.gridSize);
    const half = Math.floor(N / 2);
    for (let gz = 0; gz < N; gz++) {
      for (let gx = 0; gx < N; gx++) {
        const idx = gz * N + gx;
        if (obj.land[idx]) {
          const k = cellKey(gx - half, gz - half);
          data.core.add(k);
          if (obj.road && obj.road[idx]) data.road.add(k);
        }
      }
    }
  } else {
    throw new Error('无法识别的地图 JSON 格式');
  }

  if (Array.isArray(obj.campfires)) {
    data.campfires = obj.campfires
      .filter((c) => Number.isFinite(c?.x) && Number.isFinite(c?.z))
      .slice(0, 6)
      .map((c) => ({ x: Number(c.x), z: Number(c.z) }));
  }

  if (Array.isArray(obj.pins)) {
    data.pins = obj.pins
      .filter((p) => Number.isFinite(p?.x) && Number.isFinite(p?.z))
      .map((p, idx) => ({
        id: String(p.id || `pin_${Date.now()}_${idx}`),
        x: Number(p.x),
        z: Number(p.z),
        kind: ['signpost', 'enemy', 'chest', 'npc', 'waypoint'].includes(p.kind) ? p.kind : 'signpost',
        title: String(p.title || '地标批注').slice(0, 32),
        note: String(p.note || '').slice(0, 300),
      }));
  }

  return data;
}

// Auto-road centerline strictly on core terrain (avoids water!)
export function generateAutoRoadsOnCore(data) {
  data.road.clear();
  if (data.core.size < 12) return 0;

  const distIn = new Map();
  const q = [];
  const dirs = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ];

  for (const key of data.core) {
    if (data.water.has(key)) continue;
    const [gx, gz] = parseKey(key);
    let isEdge = false;
    for (const [dx, dz] of dirs) {
      const nk = cellKey(gx + dx, gz + dz);
      if (!data.core.has(nk) || data.water.has(nk)) {
        isEdge = true;
        break;
      }
    }
    if (isEdge) {
      distIn.set(key, 0);
      q.push(key);
    } else {
      distIn.set(key, 9999);
    }
  }

  let head = 0;
  while (head < q.length) {
    const curKey = q[head++];
    const [cx, cz] = parseKey(curKey);
    const nd = distIn.get(curKey) + 1;
    for (const [dx, dz] of dirs) {
      const nk = cellKey(cx + dx, cz + dz);
      if (distIn.has(nk) && distIn.get(nk) > nd) {
        distIn.set(nk, nd);
        q.push(nk);
      }
    }
  }

  const ridgeCells = [];
  for (const [key, d] of distIn.entries()) {
    if (d < 1) continue;
    const [gx, gz] = parseKey(key);
    let higher = 0;
    for (let dz = -1; dz <= 1; dz++) {
      for (let dx = -1; dx <= 1; dx++) {
        if (dx === 0 && dz === 0) continue;
        const nd = distIn.get(cellKey(gx + dx, gz + dz));
        if (nd !== undefined && nd > d) higher++;
      }
    }
    if (higher <= 1) ridgeCells.push([gx, gz]);
  }

  for (const [rx, rz] of ridgeCells) {
    for (let dz = -1; dz <= 1; dz++) {
      for (let dx = -1; dx <= 1; dx++) {
        if (Math.abs(dx) + Math.abs(dz) > 1) continue;
        const k = cellKey(rx + dx, rz + dz);
        if (data.core.has(k) && !data.water.has(k)) data.road.add(k);
      }
    }
  }

  return data.road.size;
}

// =========================================================
// LOCAL INCREMENTAL OUTWARD BOUNDARY FIELD SOLVER
// Computes outward boundary ONLY inside a padded window around changed strokes!
// =========================================================
function updateBoundaryCacheRegion(data, boundaryCache, regionBounds) {
  const seed = data.seed || 2026;
  const MAX_BUDGET = 4.65;
  const PAD = 12;

  if (data.core.size === 0) {
    boundaryCache.fullLand.clear();
    boundaryCache.outCost.clear();
    return null;
  }

  // If no regionBounds passed, cover whole map
  let rMinX;
  let rMaxX;
  let rMinZ;
  let rMaxZ;
  if (regionBounds) {
    rMinX = regionBounds.minGx - PAD;
    rMaxX = regionBounds.maxGx + PAD;
    rMinZ = regionBounds.minGz - PAD;
    rMaxZ = regionBounds.maxGz + PAD;
  } else {
    rMinX = Infinity;
    rMaxX = -Infinity;
    rMinZ = Infinity;
    rMaxZ = -Infinity;
    for (const k of data.core) {
      const [gx, gz] = parseKey(k);
      if (gx < rMinX) rMinX = gx;
      if (gx > rMaxX) rMaxX = gx;
      if (gz < rMinZ) rMinZ = gz;
      if (gz > rMaxZ) rMaxZ = gz;
    }
    rMinX -= PAD;
    rMaxX += PAD;
    rMinZ -= PAD;
    rMaxZ += PAD;
    boundaryCache.fullLand.clear();
    boundaryCache.outCost.clear();
  }

  // Solve with extra solve halo so boundary costs near the window edge remain 100% accurate
  const SOLVE_HALO = 8;
  const offX = rMinX - SOLVE_HALO;
  const offZ = rMinZ - SOLVE_HALO;
  const gridW = rMaxX - rMinX + 1 + SOLVE_HALO * 2;
  const gridH = rMaxZ - rMinZ + 1 + SOLVE_HALO * 2;
  const total = gridW * gridH;

  const coreArr = new Uint8Array(total);
  const fullArr = new Uint8Array(total);
  const outArr = new Float32Array(total).fill(99);

  for (let lz = 0; lz < gridH; lz++) {
    const gz = lz + offZ;
    const row = lz * gridW;
    for (let lx = 0; lx < gridW; lx++) {
      const gx = lx + offX;
      if (data.core.has(cellKey(gx, gz))) {
        coreArr[row + lx] = 1;
        fullArr[row + lx] = 1;
        outArr[row + lx] = 0;
      }
    }
  }

  const BUCKETS = 96;
  const buckets = Array.from({ length: BUCKETS + 1 }, () => []);
  const dx8 = [-1, 1, 0, 0, -1, 1, -1, 1];
  const dz8 = [0, 0, -1, 1, -1, -1, 1, 1];
  const cost8 = [1, 1, 1, 1, 1.414, 1.414, 1.414, 1.414];

  for (let lz = 1; lz < gridH - 1; lz++) {
    const row = lz * gridW;
    for (let lx = 1; lx < gridW - 1; lx++) {
      const idx = row + lx;
      if (!coreArr[idx]) continue;
      if (!coreArr[idx - 1] || !coreArr[idx + 1] || !coreArr[idx - gridW] || !coreArr[idx + gridW]) {
        buckets[0].push(idx);
      }
    }
  }

  for (let b = 0; b <= BUCKETS; b++) {
    const q = buckets[b];
    while (q.length > 0) {
      const idx = q.pop();
      const curCost = outArr[idx];
      if (curCost > (b + 1) * (MAX_BUDGET / BUCKETS) + 0.06) continue;
      const lx = idx % gridW;
      const lz = (idx - lx) / gridW;
      if (lx <= 1 || lx >= gridW - 2 || lz <= 1 || lz >= gridH - 2) continue;

      for (let d = 0; d < 8; d++) {
        const nx = lx + dx8[d];
        const nz = lz + dz8[d];
        const nIdx = nz * gridW + nx;
        if (coreArr[nIdx] || data.stoneCache?.has(cellKey(nx+offX,nz+offZ))) continue;

        const wx = (nx + offX + 0.5) * CELL_SIZE;
        const wz = (nz + offZ + 0.5) * CELL_SIZE;
        const macroNoise = fbm2D(wx * 0.17 + seed * 0.23, wz * 0.17 - seed * 0.19, 3, seed + 503);
        const detailNoise = fbm2D(wx * 0.45 - seed * 0.11, wz * 0.45 + seed * 0.31, 2, seed + 971);
        const stepMul = clamp(0.58 + macroNoise * 0.92 + (detailNoise - 0.5) * 0.48, 0.42, 1.75);

        const nextCost = curCost + cost8[d] * stepMul;
        if (nextCost > MAX_BUDGET) continue;

        if (nextCost < outArr[nIdx]) {
          outArr[nIdx] = nextCost;
          fullArr[nIdx] = 1;
          const bi = clamp(Math.floor((nextCost / MAX_BUDGET) * BUCKETS), 0, BUCKETS);
          buckets[bi].push(nIdx);
        }
      }
    }
  }

  // Morphological closing of narrow 1-2 cell exterior cliff coves
  for (let pass = 0; pass < 2; pass++) {
    const toFill = [];
    for (let lz = 2; lz < gridH - 2; lz++) {
      const row = lz * gridW;
      for (let lx = 2; lx < gridW - 2; lx++) {
        const idx = row + lx;
        if (fullArr[idx]) continue;
        const n4 = fullArr[idx - 1] + fullArr[idx + 1] + fullArr[idx - gridW] + fullArr[idx + gridW];
        if (n4 >= 3 || (fullArr[idx - 1] && fullArr[idx + 1]) || (fullArr[idx - gridW] && fullArr[idx + gridW])) {
          toFill.push(idx);
        }
      }
    }
    for (let i = 0; i < toFill.length; i++) {
      const idx = toFill[i];
      fullArr[idx] = 1;
      outArr[idx] = MAX_BUDGET * 0.72;
    }
  }

  // Write back ONLY inside [rMinX..rMaxX, rMinZ..rMaxZ] into persistent boundaryCache!
  for (let gz = rMinZ; gz <= rMaxZ; gz++) {
    const lz = gz - offZ;
    const row = lz * gridW;
    for (let gx = rMinX; gx <= rMaxX; gx++) {
      const lx = gx - offX;
      const idx = row + lx;
      const k = cellKey(gx, gz);
      if (fullArr[idx] && !data.stoneCache?.has(k)) {
        boundaryCache.fullLand.add(k);
        boundaryCache.outCost.set(k, outArr[idx]);
      } else {
        boundaryCache.fullLand.delete(k);
        boundaryCache.outCost.delete(k);
      }
    }
  }

  return { minGx: rMinX, maxGx: rMaxX, minGz: rMinZ, maxGz: rMaxZ };
}

// =========================================================
// TRUE CHUNKED INCREMENTAL PROCEDURAL DIORAMA ENGINE
// =========================================================
export function createProceduralDioramaEngine() {
  const rootGroup = new THREE.Group();
  rootGroup.name = 'ProceduralEditorDiorama';

  const chunksRoot = new THREE.Group();
  chunksRoot.name = 'TerrainChunksRoot';
  const campfireLayer = new THREE.Group();
  campfireLayer.name = 'EditorCampfireLayer';
  const pinsLayer = new THREE.Group();
  pinsLayer.name = 'EntityPinsLayer';

  rootGroup.add(chunksRoot, campfireLayer, pinsLayer);

  // Persistent boundary cache & chunk map (untouched chunks NEVER recompute!)
  const boundaryCache = {
    fullLand: new Set(),
    outCost: new Map(),
  };
  const chunkEntries = new Map(); // chunkKey -> { group, groundTex, swayTargets, wisps, waterMeshes }

  // Shared materials (unified twilight pixel-art aesthetic)
  const cliffTex = createCliffTexture();
  const cliffMat = new THREE.MeshStandardMaterial({
    map: cliffTex,
    roughness: 0.95,
    metalness: 0.0,
    flatShading: true,
  });
  const mossTopMat = new THREE.MeshStandardMaterial({
    color: 0x4d5935,
    roughness: 0.97,
    metalness: 0.0,
    flatShading: true,
  });
  const cliffBoxMats = [cliffMat, cliffMat, mossTopMat, cliffMat, cliffMat, cliffMat];

  const rockTex = createRockTexture();
  const rockMat = new THREE.MeshStandardMaterial({
    map: rockTex,
    roughness: 0.95,
    metalness: 0.0,
    vertexColors: true,
    flatShading: true,
  });
  const ledgeTopMat = new THREE.MeshStandardMaterial({
    map: rockTex,
    color: 0xa2ab72,
    roughness: 0.95,
    metalness: 0.0,
    flatShading: true,
  });

  // Graveyard weathered stone & iron materials
  const graveStoneMat = new THREE.MeshStandardMaterial({
    map: rockTex,
    color: 0x8d959a,
    roughness: 0.94,
    metalness: 0.05,
    flatShading: true,
  });
  const ruinStoneMat = new THREE.MeshStandardMaterial({
    map: rockTex,
    color: 0xa8a08e,
    roughness: 0.94,
    metalness: 0.0,
    flatShading: true,
  });
  const darkIronMat = new THREE.MeshStandardMaterial({
    color: 0x2c3036,
    roughness: 0.72,
    metalness: 0.45,
  });

  // Animated shimmering twilight water material (vertexColors for soft shallow-to-deep shore blend!)
  const waterTex = createWaterTexture();
  const waterMat = new THREE.MeshStandardMaterial({
    map: waterTex,
    color: 0xffffff,
    roughness: 0.2,
    metalness: 0.14,
    transparent: true,
    opacity: 0.88,
    vertexColors: true,
    depthWrite: false,
  });

  const barkTex = createBarkTexture();
  const barkMat = new THREE.MeshStandardMaterial({
    map: barkTex,
    roughness: 0.96,
    metalness: 0.0,
  });
  const cutWoodTex = createCutWoodTexture();
  const cutWoodMat = new THREE.MeshStandardMaterial({
    map: cutWoodTex,
    roughness: 0.92,
    metalness: 0.0,
  });

  const pineTex = createPineTexture();
  const pineMat = new THREE.MeshStandardMaterial({
    map: pineTex,
    roughness: 0.94,
    metalness: 0.0,
    vertexColors: true,
    alphaTest: 0.42,
    side: THREE.DoubleSide,
  });

  const bushMats = {};
  for (const pal of ['olive', 'deep', 'berry', 'lavender']) {
    const { coreMap } = createBroadleafTextures(pal);
    bushMats[pal] = new THREE.MeshStandardMaterial({
      map: coreMap,
      roughness: 0.95,
      metalness: 0.0,
      vertexColors: true,
    });
  }

  const grassTex = createGrassTuftTexture(false);
  const flowerTex = createGrassTuftTexture(true);
  const lushFlowerTex = createLushFlowerTexture();

  const grassMat = new THREE.MeshStandardMaterial({
    map: grassTex,
    alphaTest: 0.45,
    roughness: 0.96,
    metalness: 0.0,
    side: THREE.FrontSide,
  });
  const flowerMat = new THREE.MeshStandardMaterial({
    map: flowerTex,
    alphaTest: 0.45,
    roughness: 0.96,
    metalness: 0.0,
    side: THREE.FrontSide,
  });
  const lushFlowerMat = new THREE.MeshStandardMaterial({
    map: lushFlowerTex,
    alphaTest: 0.42,
    roughness: 0.94,
    metalness: 0.0,
    side: THREE.FrontSide,
  });

  const underSkirtMat = new THREE.MeshStandardMaterial({
    color: 0x2a2328,
    roughness: 0.98,
    metalness: 0.0,
    flatShading: true,
  });

  const flameTex = createFlameTexture();

  // Reusable 4-quad upward-normal tuft geometry
  const tuftGeo = (() => {
    const planes = [];
    for (const ang of [0, Math.PI, Math.PI * 0.5, Math.PI * 1.5]) {
      const p = new THREE.PlaneGeometry(0.52, 0.52);
      p.rotateY(ang);
      p.translate(0, 0.23, 0);
      planes.push(p);
    }
    const vertCount = planes.length * 4;
    const positions = new Float32Array(vertCount * 3);
    const uvs = new Float32Array(vertCount * 2);
    const normals = new Float32Array(vertCount * 3);
    const indices = [];
    planes.forEach((p, k) => {
      positions.set(p.attributes.position.array, k * 12);
      uvs.set(p.attributes.uv.array, k * 8);
      for (let v = 0; v < 4; v++) {
        normals[(k * 4 + v) * 3] = 0;
        normals[(k * 4 + v) * 3 + 1] = 1;
        normals[(k * 4 + v) * 3 + 2] = 0;
      }
      const base = k * 4;
      for (const idx of p.index.array) indices.push(idx + base);
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    g.setIndex(indices);
    return g;
  })();

  // Pin entity materials
  const pinMats = {
    signpost: new THREE.MeshStandardMaterial({ color: 0x9b744d, roughness: 0.9 }),
    enemy: new THREE.MeshStandardMaterial({ color: 0xb83b32, emissive: 0x6e1410, emissiveIntensity: 0.7, roughness: 0.7 }),
    chest: new THREE.MeshStandardMaterial({ color: 0xb58638, emissive: 0x4a2f08, emissiveIntensity: 0.45, roughness: 0.65 }),
    npc: new THREE.MeshStandardMaterial({ color: 0x5ca8d6, emissive: 0x26658c, emissiveIntensity: 0.85, roughness: 0.45 }),
    waypoint: new THREE.MeshStandardMaterial({ color: 0x8cc973, emissive: 0x3b7a38, emissiveIntensity: 0.9, roughness: 0.5 }),
  };

  let campfireAnimators = [];
  let dynamicFireLights = [];
  let pinAnimators = [];
  let latestWorldBounds = { minX: -10, maxX: 10, minZ: -10, maxZ: 10 };
  let currentWetness = 0.0;

  // Smooth Gaussian-filtered continuous water influence (eliminates blocky grid stairs!)
  const WATER_Y = -0.36;

  function evalSmoothWaterField(wx, wz, data) {
    if (data.water.size === 0) return 0;
    const seed = data.seed || 2026;
    const fx = wx / CELL_SIZE - 0.5;
    const fz = wz / CELL_SIZE - 0.5;
    const cx = Math.round(fx);
    const cz = Math.round(fz);

    // 5x5 Gaussian kernel over water cells for silky-smooth rounded shoreline contours
    let sum = 0;
    let wTotal = 0;
    for (let dz = -2; dz <= 2; dz++) {
      const gz = cz + dz;
      const dzF = gz - fz;
      for (let dx = -2; dx <= 2; dx++) {
        const gx = cx + dx;
        const dxF = gx - fx;
        const d2 = dxF * dxF + dzF * dzF;
        if (d2 > 5.2) continue;
        const w = Math.exp(-d2 * 0.52);
        wTotal += w;
        if (data.water.has(cellKey(gx, gz))) sum += w;
      }
    }
    let val = wTotal > 0 ? sum / wTotal : 0;
    if (data.stoneCache?.size && fringe(cx,cz,k=>data.stoneCache.has(k))>0)
      return val + (stoneNoise(fx*.46, fz*.46, 2026)-.5)*.113*Math.sin(val*Math.PI);
    if (val > 0.01 && val < 0.99) {
      // Subtle organic fBM shoreline ripple so ponds look naturally hand-carved, never pixelated squares
      const shoreNoise = (fbm2D(wx * 0.85 + seed * 0.11, wz * 0.85 - seed * 0.07, 2, seed + 613) - 0.5) * 0.16;
      val = clamp(val + shoreNoise * Math.sin(val * Math.PI), 0, 1);
    }
    return val;
  }

  // Continuous deterministic world height evaluation (consistent across chunk seams!)
  function evalWorldHeight(wx, wz, data) {
    const seed = data.seed || 2026;
    const fx = wx / CELL_SIZE - 0.5;
    const fz = wz / CELL_SIZE - 0.5;
    const ix = Math.floor(fx);
    const iz = Math.floor(fz);
    const tx = clamp(fx - ix, 0, 1);
    const tz = clamp(fz - iz, 0, 1);

    const sampleOut = (gx, gz) => {
      if (data.stoneCache?.has(cellKey(gx,gz))) return 0;
      const v = boundaryCache.outCost.get(cellKey(gx, gz));
      return v === undefined ? 3.5 : v;
    };
    const outC = lerp(
      lerp(sampleOut(ix, iz), sampleOut(ix + 1, iz), tx),
      lerp(sampleOut(ix, iz + 1), sampleOut(ix + 1, iz + 1), tx),
      tz
    );

    const sampleSet = (set, gx, gz) => (set.has(cellKey(gx, gz)) ? 1 : 0);
    const roadF = lerp(
      lerp(sampleSet(data.road, ix, iz), sampleSet(data.road, ix + 1, iz), tx),
      lerp(sampleSet(data.road, ix, iz + 1), sampleSet(data.road, ix + 1, iz + 1), tx),
      tz
    );
    const ruinsF = lerp(
      lerp(sampleSet(data.ruins, ix, iz), sampleSet(data.ruins, ix + 1, iz), tx),
      lerp(sampleSet(data.ruins, ix, iz + 1), sampleSet(data.ruins, ix + 1, iz + 1), tx),
      tz
    );

    // Smooth 3-tier shoreline depression:
    // 0.08..0.42: gentle mossy/sandy transition bank sloping smoothly down to waterline
    // 0.42..0.85: deeper submerged pond basin underneath WATER_Y (-0.36) down to ~-0.84
    const waterSmooth = evalSmoothWaterField(wx, wz, data);
    const bankSlope = smoothRange(0.06, 0.48, waterSmooth) * 0.44;
    const basinDepth = smoothRange(0.36, 0.88, waterSmooth) * 0.46;
    const waterDepression = bankSlope + basinDepth;

    const undul = (fbm2D(wx * 0.26 + seed * 0.13, wz * 0.26 - seed * 0.09, 3, seed + 41) - 0.5) * 0.32;
    const micro = (fbm2D(wx * 0.85, wz * 0.85, 2, seed + 173) - 0.5) * 0.07;
    const boundaryRise = smoothRange(0.0, 2.2, outC) * 0.38 * (1 - smoothRange(0.1, 0.5, waterSmooth));

    let fireFlat = 1.0;
    for (const cf of data.campfires) {
      const df = Math.hypot(wx - cf.x, wz - cf.z);
      fireFlat = Math.min(fireFlat, smoothRange(0.8, 2.4, df));
    }
    const flatMul = fireFlat * (1 - ruinsF * 0.72) * (1 - smoothRange(0.12, 0.55, waterSmooth) * 0.85);
    // Match the shared editor's ground plane and retain relief outside the walkable core.
    return (undul + micro) * flatMul * smoothRange(0,1,outC) + boundaryRise - waterDepression;
  }

  function disposeGroupChildren(grp) {
    while (grp.children.length > 0) {
      const child = grp.children[0];
      grp.remove(child);
      child.traverse((o) => {
        if (o.isMesh && o.geometry && o.geometry !== tuftGeo) o.geometry.dispose();
        if (o.isPoints && o.geometry) o.geometry.dispose();
      });
    }
  }

  function disposeChunk(cKey) {
    const entry = chunkEntries.get(cKey);
    if (!entry) return;
    chunksRoot.remove(entry.group);
    disposeGroupChildren(entry.group);
    if (entry.groundTex) entry.groundTex.dispose();
    if (entry.groundMat) entry.groundMat.dispose();
    chunkEntries.delete(cKey);
  }

  // =========================================================
  // UNIFIED FIR / SPRUCE BUILDER + BIOME PROPS BUILDERS
  // =========================================================
  function makeCliffSlab(w, h, d, slabSeed) {
    const geo = new THREE.BoxGeometry(w, h, d, 3, 4, 2);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let vx = p.getX(i);
      let vy = p.getY(i);
      let vz = p.getZ(i);
      const bottomMask = smoothRange(-h * 0.48, -h * 0.18, vy);
      const n1 = fbm2D(vx * 1.45 + slabSeed, vy * 1.25 - slabSeed * 0.7, 2, 701);
      const n2 = fbm2D(vz * 1.55 - slabSeed, vy * 1.3 + slabSeed * 0.5, 2, 919);
      vx += (n1 - 0.5) * 0.18 * bottomMask;
      vz += (n2 - 0.5) * 0.18 * bottomMask;
      const taper = 1.0 - (1.0 - smoothRange(-h * 0.5, -h * 0.08, vy)) * 0.06;
      vx *= taper;
      vz *= taper;
      p.setXYZ(i, vx, vy, vz);
    }
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, cliffBoxMats);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  }

  function makeFirTierGeometry(radius, height, fronds, seed, hueShift = 0) {
    const topRadius = Math.max(0.06, radius * 0.08);
    const geo = new THREE.CylinderGeometry(topRadius, radius, height, 18, 3, true);
    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);

    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i);
      let y = pos.getY(i);
      let z = pos.getZ(i);
      const hNorm = clamp((y + height * 0.5) / height, 0, 1);
      const rNorm = 1 - hNorm;
      const ang = Math.atan2(z, x);

      const lobe = Math.sin(ang * fronds + seed) * 0.24 + Math.cos(ang * (fronds * 2) - seed * 1.3) * 0.1;
      const noise = (fbm2D(Math.cos(ang) * 1.8 + seed, Math.sin(ang) * 1.8 - seed, 2, 313) - 0.5) * 0.22;
      const radMul = 1.0 + (lobe + noise) * rNorm;
      x *= radMul;
      z *= radMul;
      y -= Math.pow(rNorm, 1.55) * height * 0.28 + Math.max(0, lobe) * rNorm * 0.15;
      pos.setXYZ(i, x, y, z);

      const shade = clamp(0.68 + hNorm * 0.38 + lobe * 0.12, 0.58, 1.12);
      colors[i * 3] = clamp(shade * (0.9 + hueShift * 0.14), 0.4, 1.2);
      colors[i * 3 + 1] = clamp(shade * (1.02 + hueShift * 0.08), 0.4, 1.2);
      colors[i * 3 + 2] = clamp(shade * (1.05 - hueShift * 0.1), 0.4, 1.2);
    }

    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    const norm = geo.attributes.normal;
    const nTmp = new THREE.Vector3();
    const up = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i < norm.count; i++) {
      const nx = norm.getX(i);
      const ny = norm.getY(i);
      const nz = norm.getZ(i);
      if (!Number.isFinite(nx) || !Number.isFinite(ny) || !Number.isFinite(nz)) {
        norm.setXYZ(i, 0, 1, 0);
        continue;
      }
      nTmp.set(nx, ny, nz);
      if (nTmp.lengthSq() < 1e-4) nTmp.set(0, 1, 0);
      nTmp.normalize().lerp(up, 0.55).normalize();
      norm.setXYZ(i, nTmp.x, nTmp.y, nTmp.z);
    }
    return geo;
  }

  function addChunkFirTree(parentGroup, swayArr, x, y, z, height, baseRadius, seed, hueShift) {
    const tree = new THREE.Group();
    tree.position.set(x, y - 0.08, z);
    tree.userData.blocks=true;

    const trunkH = height * 0.7;
    const trunkR = baseRadius * 0.135;
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(trunkR * 0.28, trunkR, trunkH, 6), barkMat);
    trunk.position.y = trunkH * 0.5;
    trunk.castShadow = true;
    trunk.receiveShadow = true;
    tree.add(trunk);

    const canopyGroup = new THREE.Group();
    const tiers = height > 5.0 ? 7 : height > 3.6 ? 5 : 4;
    for (let t = 0; t < tiers; t++) {
      const frac = t / Math.max(1, tiers - 1);
      const yPos = lerp(height * 0.22, height * 0.98, frac);
      const tierRad = baseRadius * lerp(1.06, 0.22, Math.pow(frac, 0.92));
      const tierH = (height / tiers) * lerp(1.66, 1.34, frac);
      const tierMesh = new THREE.Mesh(
        makeFirTierGeometry(tierRad, tierH, t < 2 ? 7 : 6, seed + t * 2.13, hueShift),
        pineMat
      );
      tierMesh.position.y = yPos;
      tierMesh.rotation.y = seed + t * 0.85;
      tierMesh.castShadow = true;
      tierMesh.receiveShadow = false;
      canopyGroup.add(tierMesh);
    }

    const tipMesh = new THREE.Mesh(
      makeFirTierGeometry(baseRadius * 0.22, height * 0.22, 5, seed + 19.4, hueShift),
      pineMat
    );
    tipMesh.position.y = height * 1.03;
    tipMesh.castShadow = true;
    canopyGroup.add(tipMesh);

    tree.add(canopyGroup);
    parentGroup.add(tree);
    swayArr.push({ node: canopyGroup, phase: seed * 1.7, amp: 0.011, speed: 1.05 + (Math.abs(seed) % 0.5) });
  }

  function addChunkBush(parentGroup, x, y, z, scale, palette, seed) {
    const bush = new THREE.Group();
    bush.position.set(x, y - 0.04, z);
    const mat = bushMats[palette] || bushMats.deep;
    const bRng = mulberry32(Math.floor(Math.abs(seed) * 777) + 9);
    for (let i = 0; i < 3; i++) {
      const ang = (i / 3) * Math.PI * 2 + seed;
      const rad = i === 0 ? 0 : 0.32 * scale;
      const r = (i === 0 ? 0.55 : 0.42 + bRng() * 0.12) * scale;
      const geo = new THREE.IcosahedronGeometry(r, 1);
      const colors = new Float32Array(geo.attributes.position.count * 3);
      for (let c = 0; c < geo.attributes.position.count; c++) {
        const up = clamp((geo.attributes.position.getY(c) / r + 1) * 0.5, 0, 1);
        const lum = 0.68 + up * 0.36;
        colors[c * 3] = lum;
        colors[c * 3 + 1] = lum;
        colors[c * 3 + 2] = lum;
      }
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(Math.cos(ang) * rad, (i === 0 ? 0.48 : 0.32) * scale, Math.sin(ang) * rad);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      bush.add(mesh);
    }
    parentGroup.add(bush);
  }

  // Graveyard tombstones, crosses & eerie stone lanterns
  function addTombstone(parentGroup, wispArr, x, y, z, rng) {
    const grp = new THREE.Group();
    grp.position.set(x, y - 0.04, z);
    grp.userData.blocks=true;
    grp.rotation.y = (rng() - 0.5) * 0.9;
    grp.rotation.z = (rng() - 0.5) * 0.18;
    grp.rotation.x = (rng() - 0.5) * 0.12;

    const style = rng();
    if (style < 0.48) {
      // Classic arched headstone
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.12, 0.24), graveStoneMat);
      base.position.y = 0.06;
      const slab = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.68, 0.13), graveStoneMat);
      slab.position.y = 0.42;
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.13, 6), graveStoneMat);
      cap.rotation.x = Math.PI * 0.5;
      cap.position.y = 0.74;
      base.castShadow = slab.castShadow = cap.castShadow = true;
      base.receiveShadow = slab.receiveShadow = true;
      grp.add(base, slab, cap);
    } else if (style < 0.82) {
      // Weathered stone cross
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.88, 0.12), graveStoneMat);
      post.position.y = 0.44;
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.12, 0.11), graveStoneMat);
      arm.position.y = 0.64;
      post.castShadow = arm.castShadow = true;
      grp.add(post, arm);
    } else {
      // Crooked wrought-iron grave fence post + faint spectral wisp orb
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.85, 5), darkIronMat);
      post.position.y = 0.42;
      const top = new THREE.Mesh(new THREE.OctahedronGeometry(0.08, 0), darkIronMat);
      top.position.y = 0.88;
      post.castShadow = true;
      grp.add(post, top);

      const wispMat = new THREE.MeshBasicMaterial({
        color: 0x7be0d8,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
      });
      const wisp = new THREE.Mesh(new THREE.SphereGeometry(0.075, 6, 6), wispMat);
      wisp.position.set(0, 1.15, 0);
      grp.add(wisp);
      wispArr.push({ mesh: wisp, baseY: 1.15, phase: rng() * Math.PI * 2 });
    }
    parentGroup.add(grp);
  }

  // Ancient mossy stone ruin pillar / broken column
  function addRuinProp(parentGroup, x, y, z, rng) {
    const grp = new THREE.Group();
    grp.position.set(x, y - 0.03, z);
    grp.userData.blocks=true;
    grp.rotation.y = Math.floor(rng() * 4) * (Math.PI * 0.5) + (rng() - 0.5) * 0.15;

    if (rng() < 0.6) {
      // Broken fluted/blocky pillar
      const h = 0.55 + rng() * 0.95;
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.16, 0.56), ruinStoneMat);
      plinth.position.y = 0.08;
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.21, h, 7), ruinStoneMat);
      col.position.y = 0.16 + h * 0.5;
      plinth.castShadow = col.castShadow = true;
      plinth.receiveShadow = col.receiveShadow = true;
      grp.add(plinth, col);
    } else {
      // Low mossy ruin stone wall segment
      const wall = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.48 + rng() * 0.35, 0.26), ruinStoneMat);
      wall.position.y = 0.24;
      wall.castShadow = true;
      wall.receiveShadow = true;
      grp.add(wall);
    }
    parentGroup.add(grp);
  }

  // =========================================================
  // BUILD SINGLE INDEPENDENT CHUNK (cx, cz) — Incremental & Seam-Consistent!
  // =========================================================
  function buildSingleChunk(cx, cz, data) {
    const solid = k => boundaryCache.fullLand.has(k) || data.stoneCache?.has(k);
    const cKey = cellKey(cx, cz);
    disposeChunk(cKey);

    const gMinX = cx * CHUNK_CELLS;
    const gMaxX = gMinX + CHUNK_CELLS - 1;
    const gMinZ = cz * CHUNK_CELLS;
    const gMaxZ = gMinZ + CHUNK_CELLS - 1;

    // Collect active cells in this chunk
    const activeCells = [];
    for (let gz = gMinZ; gz <= gMaxZ; gz++) {
      for (let gx = gMinX; gx <= gMaxX; gx++) {
        const k = cellKey(gx, gz);
        if (boundaryCache.fullLand.has(k)) {
          activeCells.push([gx, gz, k]);
        }
      }
    }
    if (activeCells.length === 0) return;

    const chunkGroup = new THREE.Group();
    chunkGroup.name = `Chunk_${cx}_${cz}`;
    const chunkSway = [];
    const chunkWisps = [];
    const seed = data.seed || 2026;

    const minX = gMinX * CELL_SIZE;
    const minZ = gMinZ * CELL_SIZE;
    const span = CHUNK_CELLS * CELL_SIZE; // 6.0 world units

    // 1. Local 72x72 Pixel-Art Ground Texture for ONLY this chunk (~1ms!)
    const texSize = 72;
    const cCanvas = document.createElement('canvas');
    cCanvas.width = texSize;
    cCanvas.height = texSize;
    const cCtx = cCanvas.getContext('2d');
    const img = cCtx.createImageData(texSize, texSize);
    const pxData = img.data;

    const grassBright = [116, 122, 66];
    const grassMid = [82, 92, 52];
    const grassDark = [52, 63, 41];
    const forestFloor = [33, 43, 33];
    const dirtWarm = [126, 95, 69];
    const dirtMid = [98, 75, 57];
    const dirtDark = [72, 55, 43];
    const waterBankMoss = [62, 74, 46];
    const waterShoreSand = [108, 96, 76];
    const waterWetMud = [58, 54, 45];
    const waterBedDeep = [30, 42, 44];
    const graveSoil = [62, 67, 64];
    const graveDark = [42, 47, 48];
    const ruinTileA = [120, 114, 100];
    const ruinTileB = [92, 88, 79];
    const fireAsh = [56, 44, 36];

    // Local padded lookup arrays (pad=3 so 5x5 Gaussian water blur is 100% seamless across chunk borders!)
    const pad = 3;
    const lW = CHUNK_CELLS + pad * 2;
    const lOut = new Float32Array(lW * lW).fill(4.0);
    const lRoad = new Uint8Array(lW * lW);
    const lWater = new Uint8Array(lW * lW);
    const lWaterBlur = new Float32Array(lW * lW);
    const lGrave = new Uint8Array(lW * lW);
    const lFlower = new Uint8Array(lW * lW);
    const lStone = new Float32Array(lW * lW);
    const lRuin = new Uint8Array(lW * lW);

    let chunkHasWater = false;
    for (let lz = 0; lz < lW; lz++) {
      const gz = gMinZ - pad + lz;
      for (let lx = 0; lx < lW; lx++) {
        const gx = gMinX - pad + lx;
        const k = cellKey(gx, gz);
        const idx = lz * lW + lx;
        const oc = boundaryCache.outCost.get(k);
        if (oc !== undefined) lOut[idx] = oc;
        if (data.road.has(k)) lRoad[idx] = 1;
        if (data.water.has(k)) {
          lWater[idx] = 1;
          chunkHasWater = true;
        }
        if (data.graveyard.has(k)) lGrave[idx] = 1;
        if (data.flowers.has(k)) lFlower[idx] = 1;
        if (data.ruins.has(k)) lRuin[idx] = 1;
        if (data.stoneCache?.size)
          lStone[idx] = fringe(gx,gz,n=>data.stoneCache.get(n)===0);
      }
    }

    // Precompute smooth 5x5 Gaussian-blurred water mask for soft shoreline texture blending
    if (chunkHasWater) {
      for (let lz = 0; lz < lW; lz++) {
        for (let lx = 0; lx < lW; lx++) {
          let sum = 0;
          let wt = 0;
          for (let dz = -2; dz <= 2; dz++) {
            const nz = lz + dz;
            if (nz < 0 || nz >= lW) continue;
            for (let dx = -2; dx <= 2; dx++) {
              const nx = lx + dx;
              if (nx < 0 || nx >= lW) continue;
              const d2 = dx * dx + dz * dz;
              if (d2 > 5) continue;
              const w = Math.exp(-d2 * 0.52);
              wt += w;
              sum += lWater[nz * lW + nx] * w;
            }
          }
          lWaterBlur[lz * lW + lx] = wt > 0 ? sum / wt : 0;
        }
      }
    }

    const sampleLocal = (arr, wx, wz) => {
      const fx = wx / CELL_SIZE - 0.5 - (gMinX - pad);
      const fz = wz / CELL_SIZE - 0.5 - (gMinZ - pad);
      const ix = clamp(Math.floor(fx), 0, lW - 2);
      const iz = clamp(Math.floor(fz), 0, lW - 2);
      const tx = clamp(fx - ix, 0, 1);
      const tz = clamp(fz - iz, 0, 1);
      return lerp(
        lerp(arr[iz * lW + ix], arr[iz * lW + ix + 1], tx),
        lerp(arr[(iz + 1) * lW + ix], arr[(iz + 1) * lW + ix + 1], tx),
        tz
      );
    };

    for (let py = 0; py < texSize; py++) {
      const wz = minZ + (py / (texSize - 1)) * span;
      for (let px = 0; px < texSize; px++) {
        const wx = minX + (px / (texSize - 1)) * span;
        const outC = sampleLocal(lOut, wx, wz);
        const roadF = sampleLocal(lRoad, wx, wz);
        const waterBlur = chunkHasWater ? sampleLocal(lWaterBlur, wx, wz) : 0;
        const graveF = sampleLocal(lGrave, wx, wz);
        const flowerF = sampleLocal(lFlower, wx, wz);
        const ruinF = sampleLocal(lRuin, wx, wz);

        const nLarge = fbm2D(wx * 0.35 + 11.2 + seed * 0.05, wz * 0.35 - 7.4, 2, seed + 101);
        const nMed = fbm2D(wx * 1.15 - 3.1, wz * 1.15 + 4.7, 2, seed + 223);
        const nGrain = hash2D(Math.floor(wx * 12), Math.floor(wz * 12), seed + 709);

        // Soft organic shoreline transition scalar
        const waterF =
          waterBlur > 0.01
            ? clamp(waterBlur + (nMed - 0.5) * 0.16 * Math.sin(waterBlur * Math.PI), 0, 1)
            : 0;

        const grassMix = clamp(nLarge * 0.7 + nMed * 0.3 + (nGrain - 0.5) * 0.14, 0, 1);
        let rgb =
          grassMix > 0.52
            ? mixRGB(grassMid, grassBright, (grassMix - 0.52) / 0.48)
            : mixRGB(grassDark, grassMid, grassMix / 0.52);

        const boundaryShade = smoothRange(0.05, 2.2, outC);
        rgb = mixRGB(rgb, forestFloor, boundaryShade * 0.68);
        rgb = mixRGB(rgb, [126, 124, 68], (1 - boundaryShade) * 0.24);

        const dirtPatch = smoothRange(0.58, 0.78, fbm2D(wx * 0.55 + 2.1, wz * 0.55 + 7.3, 2, seed + 541));
        rgb = mixRGB(rgb, dirtMid, dirtPatch * 0.34 * (1 - boundaryShade * 0.5));

        // Graveyard misty slate-moss earth
        if (graveF > 0.02) {
          const gCol = mixRGB(graveDark, graveSoil, clamp(nMed * 0.7 + nGrain * 0.3, 0, 1));
          rgb = mixRGB(rgb, gCol, clamp(graveF * 1.15, 0, 0.92));
        }

        // Ancient stone ruins tiled plaza floor
        if (ruinF > 0.05) {
          const tileX = Math.floor(wx * 2.2);
          const tileZ = Math.floor(wz * 2.2);
          const fxT = (wx * 2.2) - tileX;
          const fzT = (wz * 2.2) - tileZ;
          const isSeam = fxT < 0.1 || fzT < 0.1;
          const checker = (tileX + tileZ) & 1;
          let stCol = checker ? ruinTileA : ruinTileB;
          if (isSeam) stCol = [54, 58, 44]; // mossy mortar seam!
          rgb = mixRGB(rgb, stCol, clamp(ruinF * 1.2, 0, 0.94));
        }

        // Clean stone-free packed-earth road
        if (roadF > 0.05 && boundaryShade < 0.45) {
          const rAlpha = clamp((roadF + (nMed - 0.5) * 0.28) * 1.35, 0, 0.94) * (1 - boundaryShade);
          const pCol = mixRGB(dirtDark, dirtWarm, clamp(nMed * 0.62 + nGrain * 0.28, 0, 1));
          rgb = mixRGB(rgb, pCol, rAlpha);
        }

        // Soft 4-stage shoreline transition: Meadow -> Damp Moss Verge -> Warm Sandy Silt Bank -> Wet Mud -> Deep Bed
        if (waterF > 0.04) {
          const dampVerge = smoothRange(0.04, 0.24, waterF) * (1 - smoothRange(0.24, 0.45, waterF));
          const sandyShore = smoothRange(0.18, 0.38, waterF) * (1 - smoothRange(0.45, 0.65, waterF));
          const wetMud = smoothRange(0.36, 0.58, waterF);
          const deepBed = smoothRange(0.56, 0.85, waterF);

          rgb = mixRGB(rgb, waterBankMoss, dampVerge * 0.72);
          rgb = mixRGB(rgb, mixRGB(waterWetMud, waterShoreSand, clamp(0.45 + nGrain * 0.4, 0, 1)), sandyShore * 0.82);
          rgb = mixRGB(rgb, waterWetMud, wetMud * 0.84);
          rgb = mixRGB(rgb, waterBedDeep, deepBed * 0.9);
        }

        // Lush wildflower meadow dabs
        if (flowerF > 0.15 && roadF < 0.2 && waterF < 0.2 && nGrain > 0.78) {
          const fp = hash2D(Math.floor(wx * 14) + 7, Math.floor(wz * 14) - 11, seed + 503);
          const fCol =
            fp < 0.25 ? [226, 204, 108] : fp < 0.5 ? [216, 134, 178] : fp < 0.75 ? [224, 126, 94] : [224, 218, 170];
          rgb = mixRGB(rgb, fCol, clamp(flowerF * 1.2, 0, 0.95));
        }

        // Campfire ash rings
        for (const cf of data.campfires) {
          const dFire = Math.hypot(wx - cf.x, wz - cf.z);
          if (dFire < 3.4) {
            const cDirt = 1 - smoothRange(0.95, 2.45 + (nMed - 0.5) * 0.5, dFire);
            if (cDirt > 0.01) rgb = mixRGB(rgb, mixRGB(dirtDark, dirtWarm, 0.4 + nGrain * 0.35), cDirt * 0.62);
            const ash = 1 - smoothRange(0.55, 1.12, dFire);
            if (ash > 0.01) rgb = mixRGB(rgb, fireAsh, ash * 0.88);
          }
        }

        const border = sampleLocal(lStone, wx, wz);
        if (border > 0 && waterF < .2) {
          const worn = smoothRange(.05,.88,border+(nMed-.5)*.55+(nGrain-.5)*.26);
          rgb = mixRGB(rgb, mixRGB([66,58,47],[127,107,77],nGrain), worn*.94);
        }
        // Grass grain
        if (roadF < 0.2 && ruinF < 0.2 && waterF < 0.2) {
          if (nGrain > 0.87) {
            rgb = [clamp(rgb[0] + 13, 0, 255), clamp(rgb[1] + 15, 0, 255), clamp(rgb[2] + 8, 0, 255)];
          } else if (nGrain < 0.13) {
            rgb = [clamp(rgb[0] - 12, 0, 255), clamp(rgb[1] - 12, 0, 255), clamp(rgb[2] - 8, 0, 255)];
          }
        }

        const idx = (py * texSize + px) * 4;
        pxData[idx] = rgb[0];
        pxData[idx + 1] = rgb[1];
        pxData[idx + 2] = rgb[2];
        pxData[idx + 3] = 255;
      }
    }
    cCtx.putImageData(img, 0, 0);

    const chunkTex = new THREE.CanvasTexture(cCanvas);
    chunkTex.magFilter = THREE.NearestFilter;
    chunkTex.minFilter = THREE.NearestFilter;
    chunkTex.generateMipmaps = false;
    chunkTex.colorSpace = THREE.SRGBColorSpace;
    chunkTex.wrapS = THREE.ClampToEdgeWrapping;
    chunkTex.wrapT = THREE.ClampToEdgeWrapping;

    const chunkGroundMat = new THREE.MeshStandardMaterial({
      map: chunkTex,
      roughness: lerp(0.97, 0.54, currentWetness),
      metalness: 0.0,
      vertexColors: true,
    });

    // 2. Chunk Terrain Mesh + Under-Skirt + Water Surface Mesh
    const topPositions = [];
    const topUvs = [];
    const topColors = [];
    const topIndices = [];
    const vertMap = new Map();
    const vertCoords = new Map();

    function getOrCreateVertex(ix, iz) {
      const vk = cellKey(ix, iz);
      if (vertMap.has(vk)) return vertMap.get(vk);

      let wx = ix * CELL_SIZE;
      let wz = iz * CELL_SIZE;

      const c00 = solid(cellKey(ix - 1, iz - 1)) ? 1 : 0;
      const c10 = solid(cellKey(ix, iz - 1)) ? 1 : 0;
      const c01 = solid(cellKey(ix - 1, iz)) ? 1 : 0;
      const c11 = solid(cellKey(ix, iz)) ? 1 : 0;
      const sum = c00 + c10 + c01 + c11;
      if (sum > 0 && sum < 4) {
        wx += (fbm2D(wx * 0.72 + seed * 0.17, wz * 0.72, 2, seed + 307) - 0.5) * 0.24;
        wz += (fbm2D(wx * 0.72, wz * 0.72 - seed * 0.23, 2, seed + 619) - 0.5) * 0.24;
      }

      const wy = evalWorldHeight(wx, wz, data);
      const idx = topPositions.length / 3;
      vertMap.set(vk, idx);
      vertCoords.set(vk, [wx, wy, wz]);

      topPositions.push(wx, wy, wz);
      topUvs.push(clamp((wx - minX) / span, 0, 1), clamp(1 - (wz - minZ) / span, 0, 1));

      const outC = sampleLocal(lOut, wx, wz);
      const ao = clamp(1.0 - smoothRange(0.2, 3.5, outC) * 0.18, 0.78, 1.02);
      topColors.push(ao, ao, ao);
      return idx;
    }

    const skirtPositions = [];
    const waterPositions = [];
    const waterUvs = [];
    const waterColors = [];
    const cliffBottomY = -2.0;

    function pushSkirtQuad(a, b) {
      skirtPositions.push(
        a[0], a[1] - 0.04, a[2],
        a[0], cliffBottomY, a[2],
        b[0], b[1] - 0.04, b[2],

        b[0], b[1] - 0.04, b[2],
        a[0], cliffBottomY, a[2],
        b[0], cliffBottomY, b[2]
      );
    }

    // Track exposed outer boundary edges inside this chunk for local non-repeating cliff slabs!
    const exposedEdges = [];

    for (const [gx, gz, k] of activeCells) {
      const v00 = getOrCreateVertex(gx, gz);
      const v10 = getOrCreateVertex(gx + 1, gz);
      const v01 = getOrCreateVertex(gx, gz + 1);
      const v11 = getOrCreateVertex(gx + 1, gz + 1);

      const p00 = vertCoords.get(cellKey(gx, gz));
      const p10 = vertCoords.get(cellKey(gx + 1, gz));
      const p01 = vertCoords.get(cellKey(gx, gz + 1));
      const p11 = vertCoords.get(cellKey(gx + 1, gz + 1));

      // Check if this cell is part of a water basin or its sloping transition shoreline!
      const lx = gx - (gMinX - pad);
      const lz = gz - (gMinZ - pad);
      const localWater = chunkHasWater ? lWaterBlur[lz * lW + lx] : 0;

      if (localWater > 0.05) {
        // Adaptive center-vertex 4-triangle fan (zero T-junctions, 2x smoother curved shorelines!)
        const mWx = (p00[0] + p10[0] + p01[0] + p11[0]) * 0.25;
        const mWz = (p00[2] + p10[2] + p01[2] + p11[2]) * 0.25;
        const mWy = evalWorldHeight(mWx, mWz, data);
        const vc = topPositions.length / 3;
        topPositions.push(mWx, mWy, mWz);
        topUvs.push(clamp((mWx - minX) / span, 0, 1), clamp(1 - (mWz - minZ) / span, 0, 1));
        const mOutC = sampleLocal(lOut, mWx, mWz);
        const mAo = clamp(1.0 - smoothRange(0.2, 3.5, mOutC) * 0.18, 0.78, 1.02);
        topColors.push(mAo, mAo, mAo);

        topIndices.push(v00, v01, vc);
        topIndices.push(v01, v11, vc);
        topIndices.push(v11, v10, vc);
        topIndices.push(v10, v00, vc);
      } else {
        topIndices.push(v00, v01, v10);
        topIndices.push(v10, v01, v11);
      }

      if (!solid(cellKey(gx, gz - 1))) {
        pushSkirtQuad(p10, p00);
        exposedEdges.push({ a: p10, b: p00, gx, gz, dir: 0 });
      }
      if (!solid(cellKey(gx, gz + 1))) {
        pushSkirtQuad(p01, p11);
        exposedEdges.push({ a: p01, b: p11, gx, gz, dir: 1 });
      }
      if (!solid(cellKey(gx - 1, gz))) {
        pushSkirtQuad(p00, p01);
        exposedEdges.push({ a: p00, b: p01, gx, gz, dir: 2 });
      }
      if (!solid(cellKey(gx + 1, gz))) {
        pushSkirtQuad(p11, p10);
        exposedEdges.push({ a: p11, b: p10, gx, gz, dir: 3 });
      }

      // Emit smooth water plane slightly extending UNDER the sloping shoreline bank (where terrain dips near WATER_Y)
      // Because terrain smoothly slopes down past WATER_Y (-0.36), the intersection forms a silky-smooth curved shore!
      const minCornerY = Math.min(p00[1], p10[1], p01[1], p11[1]);
      if (chunkHasWater && (localWater > 0.14 || minCornerY < WATER_Y + 0.08)) {
        const corners = [
          [gx * CELL_SIZE, gz * CELL_SIZE],
          [gx * CELL_SIZE, (gz + 1) * CELL_SIZE],
          [(gx + 1) * CELL_SIZE, gz * CELL_SIZE],
          [(gx + 1) * CELL_SIZE, (gz + 1) * CELL_SIZE],
        ];
        // Per-vertex shallow-to-deep color tint (bright aqua-mist near shore, rich twilight teal in deeper center)
        const cCol = corners.map(([wx, wz]) => {
          const depth = clamp((WATER_Y - evalWorldHeight(wx, wz, data)) / 0.42, 0, 1);
          return [
            lerp(0.78, 0.34, depth),
            lerp(0.92, 0.56, depth),
            lerp(0.94, 0.72, depth),
          ];
        });

        const pushWVert = (idx) => {
          const [wx, wz] = corners[idx];
          waterPositions.push(wx, WATER_Y, wz);
          waterUvs.push(wx * 0.25, wz * 0.25);
          waterColors.push(cCol[idx][0], cCol[idx][1], cCol[idx][2]);
        };
        pushWVert(0); pushWVert(1); pushWVert(2);
        pushWVert(2); pushWVert(1); pushWVert(3);
      }
    }

    const topGeo = new THREE.BufferGeometry();
    topGeo.setAttribute('position', new THREE.Float32BufferAttribute(topPositions, 3));
    topGeo.setAttribute('uv', new THREE.Float32BufferAttribute(topUvs, 2));
    topGeo.setAttribute('color', new THREE.Float32BufferAttribute(topColors, 3));
    topGeo.setIndex(topIndices);
    topGeo.computeVertexNormals();

    const topMesh = new THREE.Mesh(topGeo, chunkGroundMat);
    topMesh.receiveShadow = true;
    chunkGroup.add(topMesh);

    if (skirtPositions.length > 0) {
      const skirtGeo = new THREE.BufferGeometry();
      skirtGeo.setAttribute('position', new THREE.Float32BufferAttribute(skirtPositions, 3));
      skirtGeo.computeVertexNormals();
      const skirtMesh = new THREE.Mesh(skirtGeo, underSkirtMat);
      skirtMesh.castShadow = true;
      skirtMesh.receiveShadow = true;
      chunkGroup.add(skirtMesh);
    }

    if (waterPositions.length > 0) {
      const wGeo = new THREE.BufferGeometry();
      wGeo.setAttribute('position', new THREE.Float32BufferAttribute(waterPositions, 3));
      wGeo.setAttribute('uv', new THREE.Float32BufferAttribute(waterUvs, 2));
      wGeo.setAttribute('color', new THREE.Float32BufferAttribute(waterColors, 3));
      wGeo.computeVertexNormals();
      const wMesh = new THREE.Mesh(wGeo, waterMat);
      wMesh.receiveShadow = true;
      wMesh.name = 'WaterSurface';
      chunkGroup.add(wMesh);
    }

    // 3. Chunk-Local Non-Repeating Cliff Slabs (spatial hash groups edges into varied rock spans!)
    // Deterministic thinning by spatial hash ensures slabs have variable non-repeating widths (~1.1..1.8u)
    const cliffPlaced = [];
    for (let i = 0; i < exposedEdges.length; i++) {
      const e = exposedEdges[i];
      const mx = (e.a[0] + e.b[0]) * 0.5;
      const mz = (e.a[2] + e.b[2]) * 0.5;
      const hVal = hash2D(e.gx * 3 + e.dir, e.gz * 5 - e.dir, seed + 617);

      // Minimum spacing between slab centers varies stochastically (0.85..1.45u) -> non-repeating rhythm!
      const minSpacing = 0.85 + hVal * 0.62;
      let tooClose = false;
      for (let j = 0; j < cliffPlaced.length; j++) {
        const cp = cliffPlaced[j];
        if (Math.hypot(mx - cp[0], mz - cp[1]) < minSpacing) {
          tooClose = true;
          break;
        }
      }
      if (tooClose) continue;
      cliffPlaced.push([mx, mz]);

      const dx = e.b[0] - e.a[0];
      const dz = e.b[2] - e.a[2];
      const chord = Math.hypot(dx, dz) || CELL_SIZE;
      const angleY = Math.atan2(-dz, dx);
      const outX = -dz / chord;
      const outZ = dx / chord;

      const h2 = hash2D(e.gx + 19, e.gz - 23, seed + 911);
      const rockNoise = fbm2D(mx * 0.36 + seed * 0.2, mz * 0.36, 2, seed + 887);
      const slabType = h2 > 0.78 && rockNoise > 0.46 ? 2 : h2 < 0.24 ? 1 : 0;

      const gY = (e.a[1] + e.b[1]) * 0.5;
      let slabW = 1.15 + hVal * 0.95;
      let depth = 0.68 + h2 * 0.42;
      let topY = gY + (hVal - 0.45) * 0.14;
      let pushOut = 0.08 + (h2 - 0.5) * 0.14;

      if (slabType === 1) {
        depth = 0.52 + h2 * 0.22;
        pushOut = -0.12;
        topY = gY - 0.06;
      } else if (slabType === 2) {
        depth = 1.05 + h2 * 0.46;
        pushOut = 0.16 + hVal * 0.14;
        topY = gY + 0.3 + hVal * 0.28;
      }

      const slabH = Math.max(1.2, topY - cliffBottomY);
      const slab = makeCliffSlab(slabW, slabH, depth, mx * 7.1 + mz * 11.3 + seed * 0.1);
      slab.position.set(mx + outX * pushOut, cliffBottomY + slabH * 0.5, mz + outZ * pushOut);
      slab.rotation.y = angleY;
      chunkGroup.add(slab);

      if (slabType === 2) {
        const cap = new THREE.Mesh(new THREE.BoxGeometry(slabW * 0.94, 0.18, depth * 0.92), ledgeTopMat);
        cap.position.set(mx + outX * pushOut, topY + 0.04, mz + outZ * pushOut);
        cap.rotation.y = angleY;
        cap.castShadow = true;
        cap.receiveShadow = true;
        chunkGroup.add(cap);
      }
    }

    // 4. Chunk-Local Unified Fir Forest, Boulders, Graveyard Tombstones, Ruins Pillars & Flowers!
    const chunkSeed = Math.imul(cx, 73856093) ^ Math.imul(cz, 19349663) ^ Math.imul(seed, 83492791);
    const propRng = mulberry32(chunkSeed >>> 0);

    // Shuffle cells deterministically inside this chunk
    const shuffled = activeCells.slice();
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(propRng() * (i + 1));
      const tmp = shuffled[i];
      shuffled[i] = shuffled[j];
      shuffled[j] = tmp;
    }

    const placed = [];
    const canPlace = (wx, wz, minR) => {
      for (let i = 0; i < placed.length; i++) {
        const p = placed[i];
        const md = minR + p.r;
        const dx = wx - p.x;
        const dz = wz - p.z;
        if (dx * dx + dz * dz < md * md) return false;
      }
      return true;
    };

    const grassMatrices = [];
    const flowerMatrices = [];
    const lushFlowerMatrices = [];
    const dummy = new THREE.Object3D();

    for (let i = 0; i < shuffled.length; i++) {
      const [gx, gz, k] = shuffled[i];
      const isCore = data.core.has(k);
      const isWater = data.water.has(k);
      const isRoad = data.road.has(k);
      const isGrave = data.graveyard.has(k);
      const isFlower = data.flowers.has(k);
      const isRuin = data.ruins.has(k);
      const outC = boundaryCache.outCost.get(k) || 0;

      const [bx, bz] = gridToWorld(gx, gz);
      const wx = bx + (propRng() - 0.5) * CELL_SIZE * 0.85;
      const wz = bz + (propRng() - 0.5) * CELL_SIZE * 0.85;
      const gy = evalWorldHeight(wx, wz, data);

      let nearFire = false;
      for (const cf of data.campfires) {
        if (Math.hypot(wx - cf.x, wz - cf.z) < 2.4) {
          nearFire = true;
          break;
        }
      }

      // A) Outer Boundary Zone -> UNIFIED FIR TREES + Stratified Boulders + Bushes!
      const edge = sampleLocal(lStone, bx, bz);
      if (isCore && edge > 0 && !isWater && !nearFire && gy > -.025 && propRng() < edge) {
        const size = .09 + .35*edge*propRng();
        const chip = new THREE.Mesh(new THREE.CylinderGeometry(size*.92,size,.056,6),ruinStoneMat);
        chip.position.set(bx+(wx-bx)*.52,gy-.012,bz+(wz-bz)*.52);
        chip.scale.z = .55+propRng()*.32;
        chip.rotation.y = propRng()*Math.PI;
        chunkGroup.add(chip);
      }
      if (!isCore && edge > 0) continue;
      if (!isCore && outC >= 0.62) {
        // Check not right on sheer outer drop-off
        const hasAll4 =
          solid(cellKey(gx - 1, gz)) &&
          solid(cellKey(gx + 1, gz)) &&
          solid(cellKey(gx, gz - 1)) &&
          solid(cellKey(gx, gz + 1));

        const rockField = fbm2D(wx * 0.34 - seed * 0.2, wz * 0.34 + seed * 0.15, 2, seed + 2347);
        const itemSeed = (wx * 13.7 + wz * 29.3 + seed * 0.73) % 1000;

        // Check nearby road clearance so rocks never intrude on adjacent roads
        let roadNear = false;
        for (let rz = -2; rz <= 2 && !roadNear; rz++) {
          for (let rx = -2; rx <= 2; rx++) {
            if (data.road.has(cellKey(gx + rx, gz + rz))) {
              roadNear = true;
              break;
            }
          }
        }

        if (rockField > 0.66 && outC < 3.4 && !roadNear && canPlace(wx, wz, 1.32)) {
          const isTall = rockField > 0.75 && outC > 1.15;
          const rx = isTall ? 1.15 + propRng() * 0.6 : 0.62 + propRng() * 0.42;
          const ry = isTall ? 1.5 + propRng() * 1.05 : 0.5 + propRng() * 0.48;
          const rz = isTall ? 1.0 + propRng() * 0.5 : 0.58 + propRng() * 0.38;
          const rock = createBoulderMesh(rx, ry, rz, Math.abs(itemSeed) + 11, rockMat, 0.62);
          rock.position.set(wx, gy + ry * 0.35, wz);
          rock.rotation.y = propRng() * Math.PI * 2;
          chunkGroup.add(rock);
          placed.push({ x: wx, z: wz, r: rx * 0.9 });
        } else if (hasAll4 && canPlace(wx, wz, 1.32)) {
          // Unified Fir / Spruce Conifer with rich organic variety (tall alpine, hero broad fir, sage sapling)
          const sub = propRng();
          let h;
          let rad;
          let hueShift;
          if (sub < 0.36) {
            // Tall slender alpine spruce
            h = 5.0 + propRng() * 2.2;
            rad = h * (0.31 + propRng() * 0.05);
            hueShift = -0.35 + propRng() * 0.3;
          } else if (sub < 0.78) {
            // Broad full-skirted twilight fir
            h = 4.0 + propRng() * 1.9;
            rad = h * (0.38 + propRng() * 0.06);
            hueShift = 0.1 + propRng() * 0.45;
          } else {
            // Dense young fir sapling
            h = 2.4 + propRng() * 1.4;
            rad = h * (0.38 + propRng() * 0.06);
            hueShift = 0.25 + propRng() * 0.35;
          }
          addChunkFirTree(chunkGroup, chunkSway, wx, gy, wz, h, rad, Math.abs(itemSeed) + 1.5, hueShift);
          placed.push({ x: wx, z: wz, r: Math.max(1.18, rad * 0.68) });
        } else if (propRng() < 0.14 && canPlace(wx, wz, 0.68)) {
          const palR = propRng();
          const pal = palR < 0.12 ? 'berry' : palR < 0.18 ? 'lavender' : palR < 0.58 ? 'deep' : 'olive';
          addChunkBush(chunkGroup, wx, gy, wz, 0.55 + propRng() * 0.4, pal, Math.abs(itemSeed) + 5);
          placed.push({ x: wx, z: wz, r: 0.6 });
        }
      }

      // B) Core Biome Props: Graveyard Tombstones & Ruins Pillars (never on road/water/campfire!)
      if (isCore && !isRoad && !isWater && !nearFire) {
        if (isGrave && propRng() < 0.24 && canPlace(wx, wz, 0.88)) {
          addTombstone(chunkGroup, chunkWisps, wx, gy, wz, propRng);
          placed.push({ x: wx, z: wz, r: 0.72 });
        } else if (isRuin && propRng() < 0.14 && canPlace(wx, wz, 1.15)) {
          addRuinProp(chunkGroup, wx, gy, wz, propRng);
          placed.push({ x: wx, z: wz, r: 0.95 });
        }
      }

      // C) Ground Vegetation Tufts (Lush flowers on flower biome, grass/wildflowers elsewhere; keep off wet water bank!)
      const cellWaterBlur = chunkHasWater ? lWaterBlur[(gz - (gMinZ - pad)) * lW + (gx - (gMinX - pad))] : 0;
      if (!isRoad && !isWater && cellWaterBlur < 0.22 && !isRuin && !nearFire) {
        if (isFlower && propRng() < 0.72) {
          const sc = 0.72 + propRng() * 0.55;
          dummy.position.set(wx, gy - 0.03, wz);
          dummy.rotation.set(0, propRng() * Math.PI * 2, 0);
          dummy.scale.set(sc, sc * (0.85 + propRng() * 0.35), sc);
          dummy.updateMatrix();
          lushFlowerMatrices.push(dummy.matrix.clone());
        } else if (propRng() < (isCore ? 0.14 : 0.28)) {
          const sc = 0.6 + propRng() * 0.58;
          dummy.position.set(wx, gy - 0.03, wz);
          dummy.rotation.set(0, propRng() * Math.PI * 2, 0);
          dummy.scale.set(sc, sc * (0.82 + propRng() * 0.38), sc);
          dummy.updateMatrix();
          if (!isCore && propRng() > 0.68) flowerMatrices.push(dummy.matrix.clone());
          else grassMatrices.push(dummy.matrix.clone());
        }
      }
    }

    if (grassMatrices.length > 0) {
      const inst = new THREE.InstancedMesh(tuftGeo, grassMat, grassMatrices.length);
      inst.receiveShadow = true;
      grassMatrices.forEach((m, idx) => inst.setMatrixAt(idx, m));
      inst.instanceMatrix.needsUpdate = true;
      chunkGroup.add(inst);
    }
    if (flowerMatrices.length > 0) {
      const inst = new THREE.InstancedMesh(tuftGeo, flowerMat, flowerMatrices.length);
      inst.receiveShadow = true;
      flowerMatrices.forEach((m, idx) => inst.setMatrixAt(idx, m));
      inst.instanceMatrix.needsUpdate = true;
      chunkGroup.add(inst);
    }
    if (lushFlowerMatrices.length > 0) {
      const inst = new THREE.InstancedMesh(tuftGeo, lushFlowerMat, lushFlowerMatrices.length);
      inst.receiveShadow = true;
      lushFlowerMatrices.forEach((m, idx) => inst.setMatrixAt(idx, m));
      inst.instanceMatrix.needsUpdate = true;
      chunkGroup.add(inst);
    }

    chunksRoot.add(chunkGroup);
    chunkEntries.set(cKey, {
      group: chunkGroup,
      groundTex: chunkTex,
      groundMat: chunkGroundMat,
      swayTargets: chunkSway,
      wisps: chunkWisps,
    });
  }

  // =========================================================
  // CAMPFIRES & 3D ENTITY ANNOTATION PINS
  // =========================================================
  function rebuildCampfires(data, sceneRef) {
    disposeGroupChildren(campfireLayer);
    campfireAnimators = [];
    for (const l of dynamicFireLights) {
      if (l.parent) l.parent.remove(l);
    }
    dynamicFireLights = [];

    const rng = mulberry32((data.seed || 2026) + 8821);
    for (let ci = 0; ci < data.campfires.length; ci++) {
      const cf = data.campfires[ci];
      const [gx, gz] = worldToGrid(cf.x, cf.z);
      if (!(data.allCore ?? boundaryCache.fullLand).has(cellKey(gx, gz))) continue;

      const cy = evalWorldHeight(cf.x, cf.z, data);
      const cfGroup = new THREE.Group();
      cfGroup.position.set(cf.x, cy, cf.z);
      campfireLayer.add(cfGroup);

      for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2 + (rng() - 0.5) * 0.15;
        const rad = 0.92 + (rng() - 0.5) * 0.08;
        const stone = createBoulderMesh(0.24, 0.18, 0.21, 500 + ci * 99 + i * 17, rockMat, 0.06);
        stone.position.set(Math.cos(ang) * rad, 0.08, Math.sin(ang) * rad);
        stone.rotation.y = ang;
        cfGroup.add(stone);
      }

      const emberBedMat = new THREE.MeshStandardMaterial({
        color: 0x2b1810,
        emissive: 0xff4e0a,
        emissiveIntensity: 1.85,
        roughness: 0.9,
      });
      const emberBed = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.76, 0.12, 10), emberBedMat);
      emberBed.position.y = 0.03;
      cfGroup.add(emberBed);

      const charredMat = new THREE.MeshStandardMaterial({
        map: barkTex,
        color: 0x5c3e2e,
        emissive: 0x802204,
        emissiveIntensity: 0.45,
        roughness: 0.95,
      });
      for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2 + 0.35;
        const fLog = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.085, 1.0, 6), charredMat);
        fLog.position.set(Math.cos(ang) * 0.2, 0.25, Math.sin(ang) * 0.2);
        fLog.rotation.order = 'YXZ';
        fLog.rotation.y = ang;
        fLog.rotation.x = 0.88;
        fLog.castShadow = true;
        cfGroup.add(fLog);
      }

      const flamePlanes = [];
      const specs = [
        { w: 0.94, h: 1.24, y: 0.65, rotY: Math.PI * 0.25, tint: 0xffcc66, phase: ci * 1.1, speed: 5.2 },
        { w: 0.86, h: 1.16, y: 0.62, rotY: -Math.PI * 0.25, tint: 0xffa638, phase: ci * 1.1 + 1.7, speed: 6.1 },
        { w: 0.62, h: 0.9, y: 0.5, rotY: 0, tint: 0xffe699, phase: ci * 1.1 + 3.1, speed: 7.4 },
      ];
      for (const sp of specs) {
        const fMat = new THREE.MeshBasicMaterial({
          map: flameTex,
          color: sp.tint,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          side: THREE.DoubleSide,
        });
        const fMesh = new THREE.Mesh(new THREE.PlaneGeometry(sp.w, sp.h), fMat);
        fMesh.position.y = sp.y;
        fMesh.rotation.y = sp.rotY;
        cfGroup.add(fMesh);
        flamePlanes.push({ mesh: fMesh, baseY: sp.y, phase: sp.phase, speed: sp.speed });
      }

      const benchOffsets = [
        [-1.58, -0.45, Math.PI * 0.36],
        [0.55, -1.55, -Math.PI * 0.24],
        [1.62, 0.72, Math.PI * 0.34],
      ];
      for (const [dx, dz, angle] of benchOffsets) {
        const yaw=(cf.rot||0)*Math.PI/2;
        const bx=dx*Math.cos(yaw)+dz*Math.sin(yaw), bz=dz*Math.cos(yaw)-dx*Math.sin(yaw), rot=angle+yaw;
        const [bgx, bgz] = worldToGrid(cf.x + bx, cf.z + bz);
        const bk = cellKey(bgx, bgz);
        if (data.core.has(bk) && !data.road.has(bk) && !data.water.has(bk)) {
          const bGeo = new THREE.CylinderGeometry(0.18, 0.2, 1.58, 7);
          bGeo.rotateZ(Math.PI / 2);
          const bMesh = new THREE.Mesh(bGeo, [barkMat, cutWoodMat, cutWoodMat]);
          const by = evalWorldHeight(cf.x + bx, cf.z + bz, data) - cy;
          bMesh.position.set(bx, by + 0.18, bz);
          bMesh.rotation.y = rot;
          bMesh.userData.blocks="bench";
          bMesh.castShadow = true;
          bMesh.receiveShadow = true;
          cfGroup.add(bMesh);
        }
      }

      const emberCount = 16;
      const ePosArr = new Float32Array(emberCount * 3);
      const eColArr = new Float32Array(emberCount * 3);
      const eData = [];
      for (let i = 0; i < emberCount; i++) {
        eData.push({
          age: rng(),
          speed: 0.22 + rng() * 0.28,
          angle: rng() * Math.PI * 2,
          radius: 0.1 + rng() * 0.42,
          drift: (rng() - 0.5) * 0.6,
          maxH: 1.45 + rng() * 1.8,
        });
      }
      const eGeo = new THREE.BufferGeometry();
      eGeo.setAttribute('position', new THREE.BufferAttribute(ePosArr, 3));
      eGeo.setAttribute('color', new THREE.BufferAttribute(eColArr, 3));
      const eMat = new THREE.PointsMaterial({
        size: 1.45,
        sizeAttenuation: false,
        vertexColors: true,
        transparent: true,
        opacity: 0.88,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      cfGroup.add(new THREE.Points(eGeo, eMat));

      let pLight = null;
      let bLight = null;
      if (sceneRef && dynamicFireLights.length < 8) {
        pLight = new THREE.PointLight(0xff9630, 14.5, 8.2, 1.85);
        pLight.position.set(cf.x, cy + 0.85, cf.z);
        sceneRef.add(pLight);

        bLight = new THREE.PointLight(0xffbb54, 5.4, 14.0, 1.5);
        bLight.position.set(cf.x, cy + 2.15, cf.z);
        sceneRef.add(bLight);

        dynamicFireLights.push(pLight, bLight);
      }

      campfireAnimators.push({
        cx: cf.x,
        cz: cf.z,
        flamePlanes,
        emberBedMat,
        eGeo,
        eData,
        pLight,
        bLight,
        phase: ci * 2.3,
      });
    }
  }

  // Build stylized 3D in-world entities for every Map Annotation Pin!
  function rebuildPins(data) {
    disposeGroupChildren(pinsLayer);
    pinAnimators = [];

    for (let i = 0; i < data.pins.length; i++) {
      const p = data.pins[i];
      const py = boundaryCache.fullLand.size > 0 ? evalWorldHeight(p.x, p.z, data) : 0;
      const g = new THREE.Group();
      g.position.set(p.x, py, p.z);
      g.userData = { pinId: p.id };

      const mat = pinMats[p.kind] || pinMats.signpost;
      let floater = null;

      if (p.kind === 'chest') {
        // Wooden & brass RPG treasure chest
        const box = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.36, 0.46), barkMat);
        box.position.y = 0.18;
        const lid = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.16, 0.48), mat);
        lid.position.y = 0.42;
        const clasp = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.14, 0.52), mat);
        clasp.position.y = 0.34;
        box.castShadow = lid.castShadow = true;
        g.add(box, lid, clasp);
        floater = new THREE.Mesh(new THREE.OctahedronGeometry(0.12, 0), mat);
        floater.position.y = 1.05;
        g.add(floater);
      } else if (p.kind === 'enemy') {
        // Crimson warning war-banner / totem
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 1.35, 6), darkIronMat);
        pole.position.y = 0.68;
        const banner = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.42, 0.08), mat);
        banner.position.set(0.24, 1.05, 0);
        pole.castShadow = banner.castShadow = true;
        g.add(pole, banner);
        floater = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 0), mat);
        floater.position.y = 1.62;
        g.add(floater);
      } else if (p.kind === 'npc') {
        // Stone pedestal + glowing blue crystal lantern
        const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.3, 0.65, 6), ruinStoneMat);
        ped.position.y = 0.32;
        ped.castShadow = true;
        g.add(ped);
        floater = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), mat);
        floater.position.y = 1.12;
        g.add(floater);
      } else if (p.kind === 'waypoint') {
        // Ancient stone obelisk with emerald glowing apex
        const ob = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.28, 1.25, 4), ruinStoneMat);
        ob.position.y = 0.62;
        ob.castShadow = true;
        g.add(ob);
        floater = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), mat);
        floater.position.y = 1.56;
        g.add(floater);
      } else {
        // Classic RPG wooden signpost
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 1.2, 6), barkMat);
        post.position.y = 0.6;
        const board = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.28, 0.09), mat);
        board.position.set(0.12, 1.0, 0);
        board.rotation.y = 0.3;
        post.castShadow = board.castShadow = true;
        g.add(post, board);
        floater = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), pinMats.chest);
        floater.position.y = 1.45;
        g.add(floater);
      }

      pinsLayer.add(g);
      if (floater) {
        pinAnimators.push({ mesh: floater, baseY: floater.position.y, phase: i * 1.4 });
      }
    }
  }

  function recomputeWorldBounds() {
    if (boundaryCache.fullLand.size === 0) {
      latestWorldBounds = { minX: -10, maxX: 10, minZ: -10, maxZ: 10 };
      return latestWorldBounds;
    }
    let minGx = Infinity;
    let maxGx = -Infinity;
    let minGz = Infinity;
    let maxGz = -Infinity;
    for (const k of boundaryCache.fullLand) {
      const [gx, gz] = parseKey(k);
      if (gx < minGx) minGx = gx;
      if (gx > maxGx) maxGx = gx;
      if (gz < minGz) minGz = gz;
      if (gz > maxGz) maxGz = gz;
    }
    latestWorldBounds = {
      minX: minGx * CELL_SIZE,
      maxX: (maxGx + 1) * CELL_SIZE,
      minZ: minGz * CELL_SIZE,
      maxZ: (maxGz + 1) * CELL_SIZE,
    };
    return latestWorldBounds;
  }

  // =========================================================
  // INCREMENTAL REBUILD (Recomputes ONLY dirty chunks around changed area!)
  // =========================================================
  function rebuildRegion(data, sceneRef, dirtyBounds) {
    const affected = updateBoundaryCacheRegion(data, boundaryCache, dirtyBounds);
    if (!affected) {
      for (const cKey of Array.from(chunkEntries.keys())) disposeChunk(cKey);
      rebuildCampfires(data, sceneRef);
      rebuildPins(data);
      return recomputeWorldBounds();
    }

    // Expand by 1 cell margin so adjacent seam vertices & cliffs update cleanly
    const cMinX = chunkCoord(affected.minGx - 1);
    const cMaxX = chunkCoord(affected.maxGx + 1);
    const cMinZ = chunkCoord(affected.minGz - 1);
    const cMaxZ = chunkCoord(affected.maxGz + 1);

    let rebuiltCount = 0;
    for (let cz = cMinZ; cz <= cMaxZ; cz++) {
      for (let cx = cMinX; cx <= cMaxX; cx++) {
        buildSingleChunk(cx, cz, data);
        rebuiltCount++;
      }
    }

    rebuildCampfires(data, sceneRef);
    rebuildPins(data);
    const bounds = recomputeWorldBounds();
    return { bounds, rebuiltChunks: rebuiltCount, totalChunks: chunkEntries.size };
  }

  // Full rebuild (only for Re-seed, Clear, Default Map, Import JSON, Undo)
  function rebuildAll(data, sceneRef) {
    for (const cKey of Array.from(chunkEntries.keys())) disposeChunk(cKey);
    const affected = updateBoundaryCacheRegion(data, boundaryCache, null);
    if (affected) {
      const cMinX = chunkCoord(affected.minGx - 1);
      const cMaxX = chunkCoord(affected.maxGx + 1);
      const cMinZ = chunkCoord(affected.minGz - 1);
      const cMaxZ = chunkCoord(affected.maxGz + 1);
      for (let cz = cMinZ; cz <= cMaxZ; cz++) {
        for (let cx = cMinX; cx <= cMaxX; cx++) {
          buildSingleChunk(cx, cz, data);
        }
      }
    }
    rebuildCampfires(data, sceneRef);
    rebuildPins(data);
    return recomputeWorldBounds();
  }

  function setDynamicLightsVisible(visible) {
    for (const l of dynamicFireLights) l.visible = visible;
  }

  function setWetness(wet) {
    currentWetness = wet;
    const gRough = lerp(0.97, 0.54, wet);
    const rRough = lerp(0.95, 0.58, wet);
    rockMat.roughness = rRough;
    cliffMat.roughness = rRough;
    ledgeTopMat.roughness = rRough;
    graveStoneMat.roughness = rRough;
    ruinStoneMat.roughness = rRough;
    for (const entry of chunkEntries.values()) {
      if (entry.groundMat) entry.groundMat.roughness = gRough;
    }
  }

  function updateAnimation(elapsed, dt, fireMultiplier, windMultiplier = 1.0) {
    // Animate gentle pixel water ripples
    waterTex.offset.x = (elapsed * 0.04) % 1;
    waterTex.offset.y = (elapsed * 0.025) % 1;

    // Animate fir canopy sway & graveyard ghostly wisps per chunk
    for (const entry of chunkEntries.values()) {
      for (let i = 0; i < entry.swayTargets.length; i++) {
        const s = entry.swayTargets[i];
        const wAmp = s.amp * windMultiplier;
        const wSpd = s.speed * (0.85 + windMultiplier * 0.35);
        s.node.rotation.z = Math.sin(elapsed * wSpd + s.phase) * wAmp;
        s.node.rotation.x = Math.cos(elapsed * (wSpd * 0.78) + s.phase) * wAmp * 0.7;
      }
      for (let i = 0; i < entry.wisps.length; i++) {
        const w = entry.wisps[i];
        w.mesh.position.y = w.baseY + Math.sin(elapsed * 2.1 + w.phase) * 0.16;
      }
    }

    // Animate floating entity pin crystals
    for (let i = 0; i < pinAnimators.length; i++) {
      const pa = pinAnimators[i];
      pa.mesh.position.y = pa.baseY + Math.sin(elapsed * 2.6 + pa.phase) * 0.12;
      pa.mesh.rotation.y = elapsed * 1.4 + pa.phase;
    }

    // Animate campfires
    for (let c = 0; c < campfireAnimators.length; c++) {
      const anim = campfireAnimators[c];
      for (const f of anim.flamePlanes) {
        const w1 = Math.sin(elapsed * f.speed + f.phase);
        const w2 = Math.cos(elapsed * (f.speed * 1.63) + f.phase * 1.9);
        const sy = 0.88 + w1 * 0.14 + w2 * 0.08;
        const sx = 0.94 - w1 * 0.07 + w2 * 0.05;
        f.mesh.scale.set(sx, sy, 1);
        f.mesh.position.y = f.baseY + (sy - 1.0) * 0.4;
        f.mesh.rotation.z = w2 * 0.08;
      }

      const flicker =
        1.0 +
        Math.sin(elapsed * 7.8 + anim.phase) * 0.09 +
        Math.sin(elapsed * 14.3 + anim.phase + 1.2) * 0.06;

      anim.emberBedMat.emissiveIntensity = 1.45 + flicker * 0.6;
      if (anim.pLight) {
        anim.pLight.intensity = 14.5 * flicker * fireMultiplier;
        anim.pLight.position.x = anim.cx + Math.sin(elapsed * 11.2 + anim.phase) * 0.04;
        anim.pLight.position.z = anim.cz + Math.cos(elapsed * 9.7 + anim.phase) * 0.04;
      }
      if (anim.bLight) {
        anim.bLight.intensity = 5.4 * (0.94 + flicker * 0.06) * fireMultiplier;
      }

      const ePos = anim.eGeo.attributes.position;
      const eCol = anim.eGeo.attributes.color;
      for (let i = 0; i < anim.eData.length; i++) {
        const ed = anim.eData[i];
        ed.age = (ed.age + dt * ed.speed) % 1.0;
        const t = ed.age;
        const sw = ed.angle + t * 3.2 + Math.sin(elapsed * 2.0 + i) * 0.5;
        const rad = ed.radius * (1.0 - t * 0.35) + Math.sin(t * 6.0 + i) * 0.1;
        ePos.setXYZ(
          i,
          Math.cos(sw) * rad + ed.drift * t,
          0.36 + t * ed.maxH,
          Math.sin(sw) * rad + ed.drift * t * 0.5
        );
        const fade = Math.sin(t * Math.PI);
        eCol.setXYZ(
          i,
          clamp(1.0 * fade * 1.3, 0, 1),
          clamp((0.88 - t * 0.65) * fade * 1.2, 0, 1),
          clamp((0.42 - t * 0.42) * fade, 0, 1)
        );
      }
      ePos.needsUpdate = true;
      eCol.needsUpdate = true;
    }
  }

  return {
    group: rootGroup,
    rebuildRegion,
    rebuildAll,
    rebuildPins,
    getHeightAt: (wx, wz, data) => evalWorldHeight(wx, wz, data),
    getWorldBounds: () => latestWorldBounds,
    getChunkCount: () => chunkEntries.size,
    setDynamicLightsVisible,
    setWetness,
    updateAnimation,
  };
}
