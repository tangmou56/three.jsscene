import * as THREE from 'three';
import { createRealisticSnowMaterial, displaceSnowGeometry } from './snowMaterial.js';

export const DIORAMA_SIZE = 16;
export const DIORAMA_HALF = DIORAMA_SIZE / 2;
export const SOIL_DEPTH = 1.25;
export const DINER_CENTER = { x: -0.35, z: -1.75 };
export const DOOR_Z = DINER_CENTER.z + 2.45; // Front face of diner

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

// S-curved stone walkway center X for z in [DOOR_Z, DIORAMA_HALF]
export function getPathCenterX(z) {
  const t = Math.max(0, Math.min(1, (z - DOOR_Z) / (DIORAMA_HALF - DOOR_Z)));
  const drift = t * 2.15;
  const sCurve = -Math.sin(t * Math.PI * 1.85) * 1.15 * Math.sin(t * Math.PI);
  return DINER_CENTER.x + drift + sCurve;
}

export function getPathHalfWidth(z) {
  const t = Math.max(0, Math.min(1, (z - DOOR_Z) / (DIORAMA_HALF - DOOR_Z)));
  return 0.88 + 0.14 * Math.cos(t * Math.PI * 2);
}

// Smooth multi-octave snow height field used by terrain, path, trees, bushes and building placement
export function getSnowHeight(x, z) {
  // Flat pad under the diner
  const dxDiner = Math.max(0, Math.abs(x - DINER_CENTER.x) - 4.35);
  const dzDiner = Math.max(0, Math.abs(z - DINER_CENTER.z) - 2.45);
  const dinerDist = Math.hypot(dxDiner, dzDiner);
  const padMask = smoothstep(0.0, 1.35, dinerDist);

  // Rolling backyard hill behind the diner (-Z) and gentle side drifts
  const backHill =
    smoothstep(-2.4, -7.8, z) * (1.22 + 0.36 * Math.sin(x * 0.45 + 0.6)) +
    smoothstep(-4.8, -8.0, x) * smoothstep(2.0, -7.0, z) * 0.52;

  // Multi-octave organic wind-sculpted snow drifts & sastrugi ripples
  const undulation =
    0.17 * Math.sin(x * 0.52 + 0.4) * Math.cos(z * 0.46 - 0.3) +
    0.10 * Math.sin(x * 1.12 - z * 0.88 + 0.5) +
    0.065 * Math.cos((x + z * 1.15) * 0.78) +
    0.032 * Math.sin(x * 2.35 + z * 1.85) * Math.cos(x * 1.4 - z * 2.1);

  // Soft wind-piled snow bank resting right up against diner exterior foundation walls
  const wallDrift =
    Math.exp(-Math.pow((dinerDist - 0.32) / 0.52, 2)) *
    (0.11 + 0.04 * Math.sin(x * 2.1 + z * 1.9));

  let h = 0.30 + (backHill + undulation) * padMask + wallDrift;

  // Carve the S-curved stone pathway and raise fluffy irregular shoveled snowbanks along its sides
  if (z >= DOOR_Z - 0.25) {
    const pathX = getPathCenterX(z);
    const halfW = getPathHalfWidth(z);
    const distFromPath = Math.abs(x - pathX);
    const entryFade = smoothstep(DOOR_Z - 0.25, DOOR_Z + 0.35, z);

    // Recessed walkway bed with soft organic edge wiggle
    const edgeWiggle = 0.07 * Math.sin(z * 2.4 + (x > pathX ? 1.2 : -0.7));
    const carve =
      (1 - smoothstep(halfW - 0.16 + edgeWiggle, halfW + 0.36 + edgeWiggle, distFromPath)) *
      entryFade;

    // Fluffy pillowy snowbank lip piled along each side of the shoveled walkway
    const bankWave = 0.85 + 0.32 * Math.sin(z * 1.55 + (x > pathX ? 0.5 : 2.1));
    const bankBell =
      Math.exp(-Math.pow((distFromPath - (halfW + 0.68)) / 0.72, 2)) *
      entryFade *
      smoothstep(DOOR_Z + 0.08, DOOR_Z + 1.15, z) *
      bankWave;

    // Seamless organic snow piles flanking the S-curve bends (integrated directly in terrain, zero seams!)
    const bendPile1 = Math.exp(-(Math.pow(x + 1.85, 2) / 1.45 + Math.pow(z - 2.85, 2) / 1.35)) * 0.20;
    const bendPile2 = Math.exp(-(Math.pow(x - 1.55, 2) / 1.55 + Math.pow(z - 2.55, 2) / 1.40)) * 0.22;
    const bendPile3 = Math.exp(-(Math.pow(x - 2.35, 2) / 1.40 + Math.pow(z - 4.95, 2) / 1.30)) * 0.18;
    const bendPile4 = Math.exp(-(Math.pow(x + 1.15, 2) / 1.50 + Math.pow(z - 5.85, 2) / 1.35)) * 0.18;

    h = h * (1 - carve) + 0.085 * carve + (bankBell * 0.40 + bendPile1 + bendPile2 + bendPile3 + bendPile4) * (1 - carve * 0.9);
  }

  // Soft pillowy downward roll right near the diorama outer perimeter
  const edgeX = Math.max(0, Math.abs(x) - (DIORAMA_HALF - 0.65));
  const edgeZ = Math.max(0, Math.abs(z) - (DIORAMA_HALF - 0.65));
  const edgeDist = Math.max(edgeX, edgeZ) / 0.65;
  h -= smoothstep(0.18, 1.0, edgeDist) * 0.11;

  return Math.max(0.06, h);
}

function buildDioramaSoilAndSnowBlock(snowTex, soilTex) {
  const group = new THREE.Group();
  group.name = 'DioramaBase';

  // High-resolution 160x160 snow terrain mesh with soft baked vertex AO / icy-blue hollow tint
  const segs = 160;
  const topGeo = new THREE.PlaneGeometry(DIORAMA_SIZE, DIORAMA_SIZE, segs, segs);
  topGeo.rotateX(-Math.PI / 2);

  const pos = topGeo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const c = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const y = getSnowHeight(x, z);
    pos.setY(i, y);

    // Estimate local curvature / ambient occlusion for realistic icy-blue snow hollows
    const eps = 0.28;
    const avgAround =
      (getSnowHeight(x + eps, z) +
        getSnowHeight(x - eps, z) +
        getSnowHeight(x, z + eps) +
        getSnowHeight(x, z - eps)) *
      0.25;
    const concavity = Math.max(-0.18, Math.min(0.18, avgAround - y));

    // Subtle darkening right next to the diner foundation walls for grounded contact AO
    const dxDiner = Math.max(0, Math.abs(x - DINER_CENTER.x) - 4.32);
    const dzDiner = Math.max(0, Math.abs(z - DINER_CENTER.z) - 2.42);
    const wallDist = Math.hypot(dxDiner, dzDiner);
    const wallAO = 1.0 - (1.0 - smoothstep(0.0, 0.72, wallDist)) * 0.14;

    // Recessed hollows shift subtly cooler icy-blue; ridges & drifts stay crisp luminous white
    const hollowShift = Math.max(0, concavity * 2.4);
    const ridgeLift = Math.max(0, -concavity * 1.4);
    const r = Math.min(1.0, (0.97 - hollowShift * 0.16 + ridgeLift * 0.04) * wallAO);
    const g = Math.min(1.0, (0.985 - hollowShift * 0.09 + ridgeLift * 0.03) * wallAO);
    const b = Math.min(1.0, (1.0 - hollowShift * 0.02 + ridgeLift * 0.01) * wallAO);
    c.setRGB(r, g, b);
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }

  topGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  topGeo.computeVertexNormals();

  const snowMat = createRealisticSnowMaterial(snowTex, {
    color: 0xeef5ff,
    normalScale: 0.72,
    roughness: 0.87,
    sparkleStrength: 0.45,
    sparkleDensity: 32.0,
    subsurfaceTint: 0.11,
    vertexColors: true,
  });

  const snowTop = new THREE.Mesh(topGeo, snowMat);
  snowTop.receiveShadow = true;
  snowTop.castShadow = true;
  snowTop.name = 'SnowTerrain';
  group.add(snowTop);

  // Build four sculpted side walls: lower earthy soil cross-section + curved overhanging snow blanket
  const soilMat = new THREE.MeshStandardMaterial({
    color: 0x7b563c,
    map: soilTex.map,
    bumpMap: soilTex.bumpMap,
    bumpScale: 0.095,
    roughness: 0.96,
    metalness: 0.0,
  });

  const snowEdgeMat = createRealisticSnowMaterial(snowTex, {
    color: 0xdde9fc,
    normalScale: 0.62,
    roughness: 0.9,
    sparkleStrength: 0.25,
    subsurfaceTint: 0.12,
  });

  const sides = [
    { name: 'South', fixedAxis: 'z', fixedVal: DIORAMA_HALF, dir: 1 },
    { name: 'North', fixedAxis: 'z', fixedVal: -DIORAMA_HALF, dir: -1 },
    { name: 'East', fixedAxis: 'x', fixedVal: DIORAMA_HALF, dir: -1 },
    { name: 'West', fixedAxis: 'x', fixedVal: -DIORAMA_HALF, dir: 1 },
  ];

  const wallSegs = 88;
  for (const side of sides) {
    // 1. Soil cliff cross-section
    const soilGeo = buildSkirtWallGeometry(side, wallSegs, (x, z) => {
      const topH = getSnowHeight(x, z);
      const snowLip =
        0.24 +
        0.07 * Math.sin(x * 1.35 + z * 1.65) +
        0.035 * Math.cos(x * 3.1 - z * 2.7);
      return {
        yTop: Math.max(-0.08, topH - snowLip),
        yBot: -SOIL_DEPTH,
        outsetTop: 0.0,
        outsetMid: 0.0,
        outsetBot: 0.0,
      };
    });
    const soilMesh = new THREE.Mesh(soilGeo, soilMat);
    soilMesh.receiveShadow = true;
    soilMesh.castShadow = true;
    group.add(soilMesh);

    // 2. Plush curved overhanging snow cornice along top of soil wall
    const lipGeo = buildRoundedSnowCorniceGeometry(side, wallSegs);
    const lipMesh = new THREE.Mesh(lipGeo, snowEdgeMat);
    lipMesh.receiveShadow = true;
    lipMesh.castShadow = true;
    group.add(lipMesh);
  }

  // Bottom closing plate so underside is solid
  const bottomPlate = new THREE.Mesh(
    new THREE.PlaneGeometry(DIORAMA_SIZE, DIORAMA_SIZE),
    new THREE.MeshStandardMaterial({ color: 0x20130c, roughness: 1 })
  );
  bottomPlate.rotation.x = Math.PI / 2;
  bottomPlate.position.y = -SOIL_DEPTH;
  group.add(bottomPlate);

  // Embedded stones along the soil cross-section edges
  const rockGeo = new THREE.DodecahedronGeometry(0.14, 0);
  const rockMat = new THREE.MeshStandardMaterial({ color: 0x5c4f49, roughness: 0.92 });
  const rockCount = 48;
  const rockInst = new THREE.InstancedMesh(rockGeo, rockMat, rockCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < rockCount; i++) {
    const s = i % 4;
    const t = ((i * 0.6180339) % 1) * (DIORAMA_SIZE - 0.8) - (DIORAMA_HALF - 0.4);
    const y = -0.26 - (((i * 0.37) % 1) * (SOIL_DEPTH - 0.44));
    if (s === 0) dummy.position.set(t, y, DIORAMA_HALF + 0.01);
    else if (s === 1) dummy.position.set(t, y, -DIORAMA_HALF - 0.01);
    else if (s === 2) dummy.position.set(DIORAMA_HALF + 0.01, y, t);
    else dummy.position.set(-DIORAMA_HALF - 0.01, y, t);

    dummy.rotation.set(i * 1.1, i * 0.7, i * 0.4);
    dummy.scale.set(0.7 + (i % 3) * 0.4, 0.55 + (i % 2) * 0.35, 0.65);
    dummy.updateMatrix();
    rockInst.setMatrixAt(i, dummy.matrix);
  }
  rockInst.instanceMatrix.needsUpdate = true;
  group.add(rockInst);

  // Soft wind-blown snow drifts nestled seamlessly against diner foundation walls & walkway flanks
  const driftMat = createRealisticSnowMaterial(snowTex, {
    color: 0xeef5ff,
    normalScale: 0.66,
    roughness: 0.88,
    sparkleStrength: 0.42,
    subsurfaceTint: 0.11,
  });

  const driftSpecs = [
    // Subtle drifts tucked tightly against stainless lower walls (half-nested into foundation so no outer ring)
    { x: -3.25, z: 0.72, sx: 1.02, sy: 0.17, sz: 0.32, rotY: 0.05, seed: 11 },
    { x: 2.38, z: 0.74, sx: 1.08, sy: 0.18, sz: 0.34, rotY: -0.05, seed: 14 },
    { x: 4.02, z: -0.35, sx: 0.32, sy: 0.19, sz: 1.30, rotY: 0.03, seed: 15 },
    { x: 3.98, z: -2.45, sx: 0.34, sy: 0.21, sz: 1.10, rotY: -0.05, seed: 16 },
    { x: -4.64, z: -1.20, sx: 0.34, sy: 0.21, sz: 1.32, rotY: 0.04, seed: 17 },
  ];

  for (const d of driftSpecs) {
    const geo = new THREE.SphereGeometry(1, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.62);
    displaceSnowGeometry(geo, { amount: 0.12, freq: 2.8, seed: d.seed, onlyUpper: false });
    const mesh = new THREE.Mesh(geo, driftMat);
    mesh.position.set(d.x, getSnowHeight(d.x, d.z) - 0.07, d.z);
    mesh.rotation.y = d.rotY;
    mesh.scale.set(d.sx, d.sy, d.sz);
    mesh.receiveShadow = true;
    mesh.castShadow = true;
    group.add(mesh);
  }

  return group;
}

function buildSkirtWallGeometry(side, segs, heightFn) {
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let i = 0; i <= segs; i++) {
    const u = i / segs;
    const span = (u - 0.5) * DIORAMA_SIZE * side.dir;
    const x = side.fixedAxis === 'x' ? side.fixedVal : span;
    const z = side.fixedAxis === 'z' ? side.fixedVal : span;
    const nx = side.fixedAxis === 'x' ? Math.sign(side.fixedVal) : 0;
    const nz = side.fixedAxis === 'z' ? Math.sign(side.fixedVal) : 0;

    const { yTop, yBot, outsetTop, outsetBot } = heightFn(x, z);

    positions.push(x + nx * outsetTop, yTop, z + nz * outsetTop);
    uvs.push(u, 1);

    positions.push(x + nx * outsetBot, yBot, z + nz * outsetBot);
    uvs.push(u, 0);
  }

  for (let i = 0; i < segs; i++) {
    const a = i * 2;
    const b = a + 1;
    const c = a + 2;
    const d = a + 3;
    indices.push(a, b, c, b, d, c);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

// 4-row softly rounded overhanging snow blanket lip along diorama edges
function buildRoundedSnowCorniceGeometry(side, segs) {
  const rows = 4;
  const positions = [];
  const uvs = [];
  const indices = [];

  // Profile curve: starts flush at top snow surface, bulges softly outward like thick frosting/snow, tucks into soil
  const profile = [
    { frac: 0.0, outset: 0.0 },
    { frac: 0.32, outset: 0.075 },
    { frac: 0.72, outset: 0.095 },
    { frac: 1.0, outset: 0.01 },
  ];

  for (let i = 0; i <= segs; i++) {
    const u = i / segs;
    const span = (u - 0.5) * DIORAMA_SIZE * side.dir;
    const x = side.fixedAxis === 'x' ? side.fixedVal : span;
    const z = side.fixedAxis === 'z' ? side.fixedVal : span;
    const nx = side.fixedAxis === 'x' ? Math.sign(side.fixedVal) : 0;
    const nz = side.fixedAxis === 'z' ? Math.sign(side.fixedVal) : 0;

    const topH = getSnowHeight(x, z);
    const lipDepth =
      0.27 +
      0.075 * Math.sin(x * 1.35 + z * 1.65) +
      0.035 * Math.cos(x * 3.1 - z * 2.7);
    const bulgeMod = 0.85 + 0.3 * Math.sin(x * 2.2 - z * 1.9);

    for (let r = 0; r < rows; r++) {
      const p = profile[r];
      const y = topH + 0.004 - p.frac * lipDepth;
      const out = p.outset * bulgeMod;
      positions.push(x + nx * out, y, z + nz * out);
      uvs.push(u * 2.5, 1 - p.frac * 0.35);
    }
  }

  for (let i = 0; i < segs; i++) {
    for (let r = 0; r < rows - 1; r++) {
      const a = i * rows + r;
      const b = a + 1;
      const c = (i + 1) * rows + r;
      const d = c + 1;
      indices.push(a, b, c, b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function buildStoneWalkway(stoneTex, snowTex) {
  const group = new THREE.Group();
  group.name = 'StoneWalkway';

  const bedPoints = [];
  const samples = 48;
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const z = DOOR_Z + t * (DIORAMA_HALF - DOOR_Z);
    const x = getPathCenterX(z);
    bedPoints.push(new THREE.Vector3(x, 0.095, z));
  }

  // Packed frosty snow filling the crevices between flagstones (instead of flat dark grey mortar)
  const packedSnowMat = createRealisticSnowMaterial(snowTex, {
    color: 0xc2d4ed,
    normalScale: 0.45,
    roughness: 0.82,
    sparkleStrength: 0.32,
    subsurfaceTint: 0.08,
  });

  const bedPos = [];
  const bedUv = [];
  const bedIdx = [];
  for (let i = 0; i < bedPoints.length; i++) {
    const p = bedPoints[i];
    const prev = bedPoints[Math.max(0, i - 1)];
    const next = bedPoints[Math.min(bedPoints.length - 1, i + 1)];
    const tangent = new THREE.Vector3().subVectors(next, prev).normalize();
    const right = new THREE.Vector3(tangent.z, 0, -tangent.x).normalize();
    const hw = getPathHalfWidth(p.z) - 0.03;

    const leftP = p.clone().addScaledVector(right, -hw);
    const rightP = p.clone().addScaledVector(right, hw);
    bedPos.push(leftP.x, p.y, leftP.z, rightP.x, p.y, rightP.z);
    bedUv.push(0, i / samples * 4, 1, i / samples * 4);

    if (i < bedPoints.length - 1) {
      const a = i * 2;
      bedIdx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const bedGeo = new THREE.BufferGeometry();
  bedGeo.setAttribute('position', new THREE.Float32BufferAttribute(bedPos, 3));
  bedGeo.setAttribute('uv', new THREE.Float32BufferAttribute(bedUv, 2));
  bedGeo.setIndex(bedIdx);
  bedGeo.computeVertexNormals();
  const bedMesh = new THREE.Mesh(bedGeo, packedSnowMat);
  bedMesh.receiveShadow = true;
  group.add(bedMesh);

  // Individual stone pavers laid along the S-curve
  const paverGeo = new THREE.BoxGeometry(1, 0.09, 1);
  const paverMat = new THREE.MeshStandardMaterial({
    color: 0xbeb3a6,
    map: stoneTex.map,
    bumpMap: stoneTex.bumpMap,
    bumpScale: 0.035,
    roughness: 0.8,
    metalness: 0.04,
  });

  const rows = 20;
  const matrices = [];
  const colors = [];
  const dummy = new THREE.Object3D();
  const baseColor = new THREE.Color();

  // Also collect delicate lingering snow patches encroaching onto outer stones & walkway margins
  const patchMatrices = [];

  let seed = 42;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  for (let r = 0; r < rows; r++) {
    const t = (r + 0.5) / rows;
    const z = DOOR_Z + 0.08 + t * (DIORAMA_HALF - DOOR_Z - 0.22);
    const cx = getPathCenterX(z);
    const zNext = Math.min(DIORAMA_HALF, z + 0.15);
    const cxNext = getPathCenterX(zNext);
    const angle = Math.atan2(cxNext - cx, zNext - z);

    const hw = getPathHalfWidth(z) - 0.08;
    const totalW = hw * 2;
    const cols = r % 2 === 0 ? 3 : 4;
    const step = totalW / cols;

    for (let c = 0; c < cols; c++) {
      const localX = -hw + (c + 0.5) * step + (rand() - 0.5) * 0.04;
      const w = step * (0.84 + rand() * 0.08);
      const l = 0.29 + rand() * 0.07;

      const wx = cx + Math.cos(angle) * localX;
      const wz = z - Math.sin(angle) * localX;
      const wy = 0.098 + (rand() - 0.5) * 0.015;

      dummy.position.set(wx, wy, wz);
      dummy.rotation.set(
        (rand() - 0.5) * 0.03,
        angle + (rand() - 0.5) * 0.05,
        (rand() - 0.5) * 0.03
      );
      dummy.scale.set(w, 1, l);
      dummy.updateMatrix();
      matrices.push(dummy.matrix.clone());

      // Slightly frost-dusted edge stones vs warmer dry stones near door
      const isEdge = c === 0 || c === cols - 1;
      const shade = 0.78 + rand() * 0.25;
      baseColor.setRGB(
        shade * (isEdge ? 1.01 : 1.04),
        shade * (isEdge ? 1.0 : 0.98),
        shade * (isEdge ? 1.04 : 0.93)
      );
      colors.push(baseColor.clone());

      // Delicate snow drift tongues spilling over outer flagstones & occasional light patches
      if ((isEdge && rand() > 0.32) || (!isEdge && r > 4 && rand() > 0.78)) {
        const sideSign = localX >= 0 ? 1 : -1;
        const px = wx + Math.cos(angle) * (isEdge ? sideSign * w * 0.36 : (rand() - 0.5) * 0.15);
        const pz = wz - Math.sin(angle) * (isEdge ? sideSign * w * 0.36 : (rand() - 0.5) * 0.15);
        dummy.position.set(px, wy + 0.042, pz);
        dummy.rotation.set(0, rand() * Math.PI * 2, 0);
        const pw = (isEdge ? 0.22 : 0.14) + rand() * 0.18;
        const pl = (isEdge ? 0.16 : 0.12) + rand() * 0.14;
        dummy.scale.set(pw, 0.045 + rand() * 0.035, pl);
        dummy.updateMatrix();
        patchMatrices.push(dummy.matrix.clone());
      }
    }
  }

  // Front stone step slab at the outer edge
  const edgeZ = DIORAMA_HALF - 0.14;
  const edgeX = getPathCenterX(edgeZ);
  dummy.position.set(edgeX, 0.095, edgeZ);
  dummy.rotation.set(0, 0, 0);
  dummy.scale.set(1.85, 1.3, 0.32);
  dummy.updateMatrix();
  matrices.push(dummy.matrix.clone());
  colors.push(new THREE.Color(0xb2a699));

  const inst = new THREE.InstancedMesh(paverGeo, paverMat, matrices.length);
  inst.receiveShadow = true;
  inst.castShadow = true;
  matrices.forEach((m, idx) => {
    inst.setMatrixAt(idx, m);
    inst.setColorAt(idx, colors[idx]);
  });
  inst.instanceMatrix.needsUpdate = true;
  if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
  group.add(inst);

  // Soft snow patches resting naturally on flagstone edges
  if (patchMatrices.length > 0) {
    const patchGeo = new THREE.SphereGeometry(1, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55);
    displaceSnowGeometry(patchGeo, { amount: 0.14, freq: 3.5, seed: 88 });
    const patchMat = createRealisticSnowMaterial(snowTex, {
      color: 0xeef5ff,
      normalScale: 0.55,
      roughness: 0.86,
      sparkleStrength: 0.45,
      subsurfaceTint: 0.08,
    });
    const patchInst = new THREE.InstancedMesh(patchGeo, patchMat, patchMatrices.length);
    patchInst.receiveShadow = true;
    patchMatrices.forEach((m, idx) => patchInst.setMatrixAt(idx, m));
    patchInst.instanceMatrix.needsUpdate = true;
    group.add(patchInst);
  }

  return group;
}

export function createTerrain(textures) {
  const terrainGroup = new THREE.Group();
  terrainGroup.name = 'WinterTerrain';

  terrainGroup.add(buildDioramaSoilAndSnowBlock(textures.snow, textures.soil));
  terrainGroup.add(buildStoneWalkway(textures.stone, textures.snow));

  return terrainGroup;
}
