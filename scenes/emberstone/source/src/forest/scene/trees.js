import * as THREE from 'three';
import { mulberry32, fbm2D, getGroundHeight, distanceToPath, clamp, lerp } from '../utils/rng.js';
import {
  createBarkTexture,
  createBroadleafTextures,
  createPineTexture,
  createGrassTuftTexture,
} from '../materials/pixelTextures.js';

// Build a single jagged drooping conifer bough skirt tier (non-zero top radius prevents NaN normals!)
function makePineTierGeometry(radius, height, fronds, seed) {
  const topRadius = Math.max(0.06, radius * 0.08);
  const geo = new THREE.CylinderGeometry(topRadius, radius, height, 24, 4, true);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    const hNorm = clamp((y + height * 0.5) / height, 0, 1); // 0 at bottom rim, 1 at top apex
    const rNorm = 1 - hNorm;
    const ang = Math.atan2(z, x);

    // Jagged bough arms + organic needle irregularity
    const lobe = Math.sin(ang * fronds + seed) * 0.24 + Math.cos(ang * (fronds * 2) - seed * 1.3) * 0.1;
    const noise = (fbm2D(Math.cos(ang) * 1.8 + seed, Math.sin(ang) * 1.8 - seed, 2, 313) - 0.5) * 0.24;
    const radMul = 1.0 + (lobe + noise) * rNorm;

    x *= radMul;
    z *= radMul;

    // Classic spruce drooping bough curve: tips dip gracefully downward
    const droop = Math.pow(rNorm, 1.55) * height * 0.28 + Math.max(0, lobe) * rNorm * 0.16;
    y -= droop;

    pos.setXYZ(i, x, y, z);

    // Vertex shading: cool slate-teal shadow inside/underneath, brighter cool sage-pine on upper outer tips
    const shade = clamp(0.68 + hNorm * 0.38 + lobe * 0.12, 0.58, 1.12);
    colors[i * 3] = shade * 0.9;
    colors[i * 3 + 1] = shade * 1.02;
    colors[i * 3 + 2] = shade * 1.05;
  }

  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();

  // Blend normals 55% upward so drooping pine boughs catch twilight sky light cleanly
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

// Build a sculpted organic broadleaf foliage puff with canopy-unified smooth normals
function makeLeafPuffGeometry(rx, ry, rz, centerOffset, seed) {
  const geo = new THREE.IcosahedronGeometry(1, 2);
  const pos = geo.attributes.position;
  const norm = geo.attributes.normal;
  const colors = new Float32Array(pos.count * 3);
  const v = new THREE.Vector3();
  const cDir = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    const n = fbm2D(x * 1.8 + seed, z * 1.8 - y * 1.4 + seed * 0.5, 3, 521);
    const scale = 0.8 + n * 0.42;

    x *= rx * scale;
    y *= ry * scale;
    z *= rz * scale;
    pos.setXYZ(i, x, y, z);

    // Blend local normal with outward canopy direction for painterly cohesive lighting!
    v.set(x, y, z).normalize();
    cDir.set(x + centerOffset.x, y + centerOffset.y + 0.55, z + centerOffset.z).normalize();
    v.lerp(cDir, 0.68).normalize();
    norm.setXYZ(i, v.x, v.y, v.z);

    // Subtle vertical gradient: warm olive-lit upper leaves, deep shadow under-leaves
    const up = clamp((y / (ry || 1) + 1) * 0.5, 0, 1);
    const crownUp = clamp((centerOffset.y + y + 1.4) / 3.4, 0, 1);
    const lum = clamp(0.62 + up * 0.28 + crownUp * 0.24, 0.52, 1.16);
    colors[i * 3] = lum * (0.94 + up * 0.1);
    colors[i * 3 + 1] = lum * (0.98 + up * 0.05);
    colors[i * 3 + 2] = lum * (0.92 - up * 0.08);
  }

  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return geo;
}

export function buildForestAndFoliage() {
  const group = new THREE.Group();
  group.name = 'ForestAndFoliage';
  const rng = mulberry32(90210);
  const swayTargets = [];

  const barkTex = createBarkTexture();
  const barkMat = new THREE.MeshStandardMaterial({
    map: barkTex,
    roughness: 0.96,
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

  const leafMats = {};
  for (const pal of ['olive', 'warm', 'deep', 'berry', 'lavender']) {
    const { coreMap, cardMap } = createBroadleafTextures(pal);
    leafMats[pal] = {
      core: new THREE.MeshStandardMaterial({
        map: coreMap,
        roughness: 0.95,
        metalness: 0.0,
        vertexColors: true,
      }),
      card: new THREE.MeshStandardMaterial({
        map: cardMap,
        roughness: 0.94,
        metalness: 0.0,
        alphaTest: 0.45,
        side: THREE.DoubleSide,
      }),
    };
  }

  // =========================================================
  // 1. UNIFIED FIR / SPRUCE CONIFER BUILDER (Varied Silhouettes & Hues)
  // =========================================================
  function addPineTree(x, z, height = 5.4, baseRadius = 1.65, seed = 1.0, hueShift = 0) {
    const tree = new THREE.Group();
    const gy = getGroundHeight(x, z);
    tree.position.set(x, gy - 0.08, z);

    // Tapered gnarled trunk with base root flare
    const trunkH = height * 0.72;
    const trunkR = baseRadius * 0.14;
    const trunkGeo = new THREE.CylinderGeometry(trunkR * 0.28, trunkR, trunkH, 7);
    const trunk = new THREE.Mesh(trunkGeo, barkMat);
    trunk.position.y = trunkH * 0.5;
    trunk.castShadow = true;
    trunk.receiveShadow = true;
    tree.add(trunk);

    // Exposed root buttresses for larger firs
    if (height > 3.5) {
      for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + seed;
        const rGeo = new THREE.CylinderGeometry(trunkR * 0.25, trunkR * 0.55, 0.7, 5);
        const root = new THREE.Mesh(rGeo, barkMat);
        root.position.set(Math.cos(ang) * trunkR * 1.1, 0.18, Math.sin(ang) * trunkR * 1.1);
        root.rotation.z = Math.cos(ang) * 0.75;
        root.rotation.x = -Math.sin(ang) * 0.75;
        root.castShadow = true;
        tree.add(root);
      }
    }

    // Stacked drooping bough tiers
    const canopyGroup = new THREE.Group();
    const tiers = height > 5.0 ? 8 : height > 3.8 ? 6 : 4;
    const startY = height * 0.22;
    const topY = height * 0.98;

    for (let t = 0; t < tiers; t++) {
      const frac = t / Math.max(1, tiers - 1);
      const yPos = lerp(startY, topY, frac);
      const tierRad = baseRadius * lerp(1.06, 0.22, Math.pow(frac, 0.92));
      const tierH = (height / tiers) * lerp(1.68, 1.35, frac);
      const fronds = t < 3 ? 7 : 6;

      const tierGeo = makePineTierGeometry(tierRad, tierH, fronds, seed + t * 2.13);
      if (hueShift !== 0) {
        const cAttr = tierGeo.attributes.color;
        for (let ci = 0; ci < cAttr.count; ci++) {
          cAttr.setXYZ(
            ci,
            clamp(cAttr.getX(ci) * (1 + hueShift * 0.14), 0.4, 1.25),
            clamp(cAttr.getY(ci) * (1 + hueShift * 0.08), 0.4, 1.25),
            clamp(cAttr.getZ(ci) * (1 - hueShift * 0.1), 0.4, 1.25)
          );
        }
      }
      const tierMesh = new THREE.Mesh(tierGeo, pineMat);
      tierMesh.position.y = yPos;
      tierMesh.rotation.y = seed + t * 0.78;
      tierMesh.castShadow = true;
      tierMesh.receiveShadow = false;
      canopyGroup.add(tierMesh);
    }

    // Sharp feathery spire crown at the very top
    const tipGeo = makePineTierGeometry(baseRadius * 0.22, height * 0.22, 5, seed + 19.4);
    const tipMesh = new THREE.Mesh(tipGeo, pineMat);
    tipMesh.position.y = height * 1.04;
    tipMesh.castShadow = true;
    tipMesh.receiveShadow = false;
    canopyGroup.add(tipMesh);

    tree.add(canopyGroup);
    group.add(tree);

    swayTargets.push({
      node: canopyGroup,
      phase: seed * 1.7,
      amp: 0.011 + (height / 8) * 0.006,
      speed: 1.05 + (seed % 0.6),
    });
  }

  // =========================================================
  // 2. BROADLEAF OAK TREE BUILDER (Painterly Clustered Crown)
  // =========================================================
  function addBroadleafTree(x, z, scale = 1.0, palette = 'olive', seed = 1.0) {
    const tree = new THREE.Group();
    const gy = getGroundHeight(x, z);
    tree.position.set(x, gy - 0.1, z);

    const trunkH = 2.45 * scale;
    const trunkR = 0.34 * scale;

    // Slightly curved main trunk
    const trunkGeo = new THREE.CylinderGeometry(trunkR * 0.56, trunkR * 1.08, trunkH, 8, 3);
    const tp = trunkGeo.attributes.position;
    for (let i = 0; i < tp.count; i++) {
      const vy = tp.getY(i);
      const t = (vy + trunkH * 0.5) / trunkH;
      tp.setX(i, tp.getX(i) + Math.sin(t * 2.6 + seed) * 0.14 * scale);
      tp.setZ(i, tp.getZ(i) + Math.cos(t * 2.1 - seed) * 0.1 * scale);
    }
    trunkGeo.computeVertexNormals();
    const trunk = new THREE.Mesh(trunkGeo, barkMat);
    trunk.position.y = trunkH * 0.48;
    trunk.castShadow = true;
    trunk.receiveShadow = true;
    tree.add(trunk);

    // Flared roots
    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2 + seed * 0.9;
      const rGeo = new THREE.CylinderGeometry(trunkR * 0.25, trunkR * 0.65, 0.85 * scale, 5);
      const root = new THREE.Mesh(rGeo, barkMat);
      root.position.set(Math.cos(ang) * trunkR * 1.25, 0.22 * scale, Math.sin(ang) * trunkR * 1.25);
      root.rotation.z = Math.cos(ang) * 0.85;
      root.rotation.x = -Math.sin(ang) * 0.85;
      root.castShadow = true;
      tree.add(root);
    }

    // 3 gnarled main limbs reaching into the crown
    for (let b = 0; b < 3; b++) {
      const ang = (b / 3) * Math.PI * 2 + seed;
      const bLen = 1.45 * scale;
      const bGeo = new THREE.CylinderGeometry(trunkR * 0.22, trunkR * 0.48, bLen, 6);
      const branch = new THREE.Mesh(bGeo, barkMat);
      branch.position.set(
        Math.cos(ang) * 0.42 * scale,
        trunkH * 0.88,
        Math.sin(ang) * 0.42 * scale
      );
      branch.rotation.z = -Math.cos(ang) * 0.62;
      branch.rotation.x = Math.sin(ang) * 0.62;
      branch.castShadow = true;
      tree.add(branch);
    }

    // Lush painterly canopy cluster
    const canopyGroup = new THREE.Group();
    canopyGroup.position.set(0, trunkH * 1.08, 0);
    const mats = leafMats[palette] || leafMats.olive;

    const puffSpecs = [
      // Core crown center
      { x: 0.0, y: 0.65, z: 0.0, rx: 1.45, ry: 1.05, rz: 1.4 },
      // Upper crown dome
      { x: -0.25, y: 1.28, z: -0.18, rx: 1.15, ry: 0.88, rz: 1.1 },
      { x: 0.42, y: 1.12, z: 0.24, rx: 1.02, ry: 0.82, rz: 1.0 },
      // Side billowy boughs
      { x: -1.12, y: 0.25, z: 0.48, rx: 1.08, ry: 0.82, rz: 1.02 },
      { x: 1.08, y: 0.3, z: -0.35, rx: 1.05, ry: 0.84, rz: 1.02 },
      { x: 0.58, y: 0.18, z: 1.05, rx: 1.02, ry: 0.76, rz: 0.96 },
      { x: -0.58, y: 0.34, z: -1.04, rx: 1.08, ry: 0.84, rz: 1.0 },
      // Extra asymmetric foliage tufts
      { x: -0.95, y: 0.82, z: -0.52, rx: 0.88, ry: 0.72, rz: 0.88 },
      { x: 0.92, y: 0.78, z: 0.64, rx: 0.85, ry: 0.68, rz: 0.84 },
    ];

    const lRng = mulberry32(Math.floor(seed * 1000) + 17);
    const cardGeo = new THREE.PlaneGeometry(1.45 * scale, 1.45 * scale);

    for (let i = 0; i < puffSpecs.length; i++) {
      const p = puffSpecs[i];
      const ox = (p.x + (lRng() - 0.5) * 0.24) * scale;
      const oy = (p.y + (lRng() - 0.5) * 0.16) * scale;
      const oz = (p.z + (lRng() - 0.5) * 0.24) * scale;

      const pGeo = makeLeafPuffGeometry(
        p.rx * scale,
        p.ry * scale,
        p.rz * scale,
        new THREE.Vector3(ox, oy, oz),
        seed + i * 3.7
      );
      const puff = new THREE.Mesh(pGeo, mats.core);
      puff.position.set(ox, oy, oz);
      puff.castShadow = true;
      puff.receiveShadow = true;
      canopyGroup.add(puff);

      // Pair each volume puff with 2 intersecting pixel-leaf cutout cards on the shell
      // so the outer silhouette reads as crisp pixel-art leaf tufts!
      for (let c = 0; c < 2; c++) {
        const card = new THREE.Mesh(cardGeo, mats.card);
        const dir = new THREE.Vector3(ox, oy + 0.35 * scale, oz).normalize();
        const dist = (0.68 + lRng() * 0.45) * scale;
        card.position.set(
          ox + dir.x * dist * 0.48,
          oy + dir.y * dist * 0.32 + 0.1 * scale,
          oz + dir.z * dist * 0.48
        );
        // Orient roughly facing camera diagonal & crossed so every orbit angle stays rich
        card.rotation.set(
          (lRng() - 0.5) * 0.55 - 0.22,
          c === 0 ? Math.PI * 0.25 + (lRng() - 0.5) * 0.5 : -Math.PI * 0.25 + (lRng() - 0.5) * 0.5,
          (lRng() - 0.5) * 0.4
        );
        const cs = 0.78 + lRng() * 0.42;
        card.scale.setScalar(cs);
        card.castShadow = true;
        card.receiveShadow = true;
        canopyGroup.add(card);
      }
    }

    tree.add(canopyGroup);
    group.add(tree);

    swayTargets.push({
      node: canopyGroup,
      phase: seed * 2.3,
      amp: 0.013,
      speed: 0.85 + (seed % 0.5),
    });
  }

  // =========================================================
  // 3. SHRUBS / BUSHES / SAPLINGS BUILDER
  // =========================================================
  function addBush(x, z, scale = 1.0, palette = 'deep', seed = 1.0) {
    const bush = new THREE.Group();
    const gy = getGroundHeight(x, z);
    bush.position.set(x, gy - 0.04, z);

    const mats = leafMats[palette] || leafMats.deep;
    const bRng = mulberry32(Math.floor(seed * 777) + 9);

    // Optional thin woody stems for taller shrubs like the front-left berry bush
    if (scale > 0.85) {
      const stem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.06 * scale, 0.1 * scale, 0.85 * scale, 5),
        barkMat
      );
      stem.position.y = 0.4 * scale;
      stem.castShadow = true;
      bush.add(stem);
    }

    const clusters = scale > 0.85 ? 5 : 3;
    const cardGeo = new THREE.PlaneGeometry(1.05 * scale, 1.05 * scale);
    for (let i = 0; i < clusters; i++) {
      const ang = (i / clusters) * Math.PI * 2 + seed;
      const rad = i === 0 ? 0 : 0.36 * scale;
      const ox = Math.cos(ang) * rad;
      const oz = Math.sin(ang) * rad;
      const oy = (i === 0 ? 0.65 : 0.42 + bRng() * 0.25) * scale;
      const r = (i === 0 ? 0.64 : 0.48 + bRng() * 0.15) * scale;

      const geo = makeLeafPuffGeometry(r, r * 0.82, r, new THREE.Vector3(ox, oy, oz), seed + i * 2.1);
      const mesh = new THREE.Mesh(geo, mats.core);
      mesh.position.set(ox, oy, oz);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      bush.add(mesh);

      const card = new THREE.Mesh(cardGeo, mats.card);
      card.position.set(ox, oy + 0.1 * scale, oz);
      card.rotation.set(-0.2, Math.PI * 0.25 + (i % 2 ? 0.9 : 0), (bRng() - 0.5) * 0.4);
      card.castShadow = true;
      bush.add(card);
    }

    group.add(bush);
  }

  // =========================================================
  // 4. UNIFIED FIR FOREST LAYOUT
  // =========================================================

  // --- LEFT & FRONT-LEFT SIDE ---
  addPineTree(-5.3, 6.2, 5.8, 2.25, 1.2, 0.0);
  addPineTree(-7.8, 7.3, 4.9, 1.95, 2.4, 0.55);
  addPineTree(-8.3, 3.0, 6.4, 2.35, 3.6, -0.35);
  addPineTree(-8.2, -0.4, 5.2, 2.0, 4.8, 0.45);
  addPineTree(-7.2, -3.4, 5.5, 2.1, 5.5, 0.65);
  addBush(-2.4, 7.1, 1.15, 'berry', 6.3);

  // --- BACK-LEFT TO BACK-CENTER WALL ---
  addPineTree(-8.7, -6.4, 7.0, 2.45, 7.1, -0.2);
  addPineTree(-6.2, -6.6, 6.6, 2.5, 8.4, 0.5);
  addPineTree(-7.5, -8.5, 6.1, 2.2, 9.2, -0.4);
  addPineTree(-4.5, -5.0, 3.6, 1.45, 10.1, 0.35);
  addPineTree(-3.8, -8.6, 7.3, 2.45, 11.3, 0.0);

  // --- BACK-RIGHT TO FAR-RIGHT WALL ---
  addPineTree(-1.8, -8.6, 6.8, 2.28, 12.6, -0.25);
  addPineTree(-1.1, -7.2, 5.4, 2.05, 13.7, 0.45);
  addPineTree(0.2, -9.1, 6.0, 2.15, 14.5, -0.3);
  addBush(2.1, -8.9, 1.12, 'lavender', 15.2);
  addPineTree(6.2, -8.4, 6.7, 2.38, 16.4, 0.0);
  addPineTree(8.5, -4.6, 5.2, 1.92, 17.8, -0.2);
  addPineTree(8.0, -7.0, 5.7, 2.12, 18.6, 0.6);

  // --- RIGHT-FRONT & FRONT-BOTTOM FRAMING ---
  addPineTree(6.7, -2.2, 4.5, 1.75, 19.3, -0.15);
  addPineTree(8.2, -0.6, 5.1, 1.9, 20.5, 0.2);
  addPineTree(8.2, 2.5, 4.8, 1.85, 21.7, 0.5);
  addPineTree(7.8, 4.7, 4.2, 1.65, 22.9, -0.25);
  addBush(8.5, 1.1, 0.85, 'olive', 23.4);
  // Trio of charming young fir saplings at the front-bottom cliff rim
  addPineTree(1.5, 8.3, 2.95, 1.22, 24.1, 0.25);
  addPineTree(3.2, 8.9, 2.55, 1.1, 25.3, -0.1);
  addPineTree(4.4, 8.0, 3.15, 1.28, 26.7, 0.4);

  // --- LOW MOSSY UNDERGROWTH BUSHES AROUND ROCKS, LOG, & CLIFF RIMS ---
  const bushSpots = [
    [-4.3, 1.1, 0.65, 'deep'],
    [-6.6, 3.9, 0.72, 'olive'],
    [-7.8, 5.4, 0.7, 'deep'],
    [-3.8, -6.2, 0.72, 'deep'],
    [-0.5, -5.8, 0.62, 'olive'],
    [1.8, -6.9, 0.78, 'deep'],
    [5.8, -6.4, 0.76, 'olive'],
    [7.4, -2.5, 0.74, 'deep'],
    [8.2, 0.3, 0.66, 'olive'],
    [4.4, 6.2, 0.7, 'deep'],
    [6.4, 6.2, 0.62, 'olive'],
    [-1.2, 8.2, 0.62, 'deep'],
    [-4.2, 8.2, 0.66, 'olive'],
  ];
  for (let i = 0; i < bushSpots.length; i++) {
    const [bx, bz, bs, bp] = bushSpots[i];
    addBush(bx, bz, bs, bp, 40 + i * 2.3);
  }

  // =========================================================
  // 5. INSTANCED PIXEL GRASS TUFTS & WILDFLOWERS
  // =========================================================
  const grassTex = createGrassTuftTexture(false);
  const flowerTex = createGrassTuftTexture(true);

  function buildCrossedTuftGeometry() {
    // Build 4 front-facing quads (2 crossed pairs, both sides wound front-facing)
    // so explicit upward normals (0, 1, 0) NEVER get flipped to (0, -1, 0) by DoubleSide!
    const planes = [];
    for (const ang of [0, Math.PI, Math.PI * 0.5, Math.PI * 1.5]) {
      const p = new THREE.PlaneGeometry(0.54, 0.54);
      p.rotateY(ang);
      p.translate(0, 0.24, 0);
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

    const merged = new THREE.BufferGeometry();
    merged.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    merged.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
    merged.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    merged.setIndex(indices);
    return merged;
  }

  const tuftGeo = buildCrossedTuftGeometry();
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

  const grassTransforms = [];
  const flowerTransforms = [];
  const dummy = new THREE.Object3D();

  for (let i = 0; i < 340; i++) {
    const gx = (rng() - 0.5) * 18.8;
    const gz = (rng() - 0.5) * 18.8;
    const rFire = Math.hypot(gx, gz - 0.2);

    // Keep central campfire & bench ring clean
    if (rFire < 2.65) continue;
    // Keep dirt path mostly clear
    if (distanceToPath(gx, gz) < 1.05) continue;
    // Denser near edges/trees/rocks, sparser in mid meadow
    if (rFire < 5.0 && rng() > 0.28) continue;

    const gy = getGroundHeight(gx, gz);
    const scale = 0.65 + rng() * 0.72;
    const isFlower = rFire > 4.2 && rng() > 0.72;

    dummy.position.set(gx, gy - 0.03, gz);
    dummy.rotation.set(0, rng() * Math.PI * 2, 0);
    dummy.scale.set(scale, scale * (0.8 + rng() * 0.45), scale);
    dummy.updateMatrix();

    if (isFlower) {
      flowerTransforms.push(dummy.matrix.clone());
    } else {
      grassTransforms.push(dummy.matrix.clone());
    }
  }

  // Extra wildflower & moss tufts right on top of the front-bottom raised corner ledge!
  for (let i = 0; i < 14; i++) {
    const gx = 7.45 + rng() * 2.35;
    const gz = 7.5 + rng() * 2.2;
    dummy.position.set(gx, 0.88, gz);
    dummy.rotation.set(0, rng() * Math.PI, 0);
    const s = 0.62 + rng() * 0.45;
    dummy.scale.setScalar(s);
    dummy.updateMatrix();
    if (i % 2 === 0) flowerTransforms.push(dummy.matrix.clone());
    else grassTransforms.push(dummy.matrix.clone());
  }

  const grassInst = new THREE.InstancedMesh(tuftGeo, grassMat, grassTransforms.length);
  grassInst.receiveShadow = true;
  grassTransforms.forEach((m, i) => grassInst.setMatrixAt(i, m));
  grassInst.instanceMatrix.needsUpdate = true;
  group.add(grassInst);

  const flowerInst = new THREE.InstancedMesh(tuftGeo, flowerMat, flowerTransforms.length);
  flowerInst.receiveShadow = true;
  flowerTransforms.forEach((m, i) => flowerInst.setMatrixAt(i, m));
  flowerInst.instanceMatrix.needsUpdate = true;
  group.add(flowerInst);

  function updateFoliage(elapsed) {
    for (let i = 0; i < swayTargets.length; i++) {
      const s = swayTargets[i];
      s.node.rotation.z = Math.sin(elapsed * s.speed + s.phase) * s.amp;
      s.node.rotation.x = Math.cos(elapsed * (s.speed * 0.78) + s.phase) * s.amp * 0.7;
    }
  }

  return { group, updateFoliage };
}
