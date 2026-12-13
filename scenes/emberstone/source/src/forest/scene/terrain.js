import * as THREE from 'three';
import { mulberry32, fbm2D, getGroundHeight, smoothRange, clamp } from '../utils/rng.js';
import { createGroundTextures, createCliffTexture, createRockTexture } from '../materials/pixelTextures.js';

export function buildTerrainAndCliffs() {
  const group = new THREE.Group();
  group.name = 'TerrainAndCliffs';
  const rng = mulberry32(3104);

  // 1. Displaced Meadow Surface
  const { map: groundMap, roughnessMap: groundRough } = createGroundTextures();
  const groundGeo = new THREE.PlaneGeometry(20, 20, 72, 72);
  groundGeo.rotateX(-Math.PI / 2);

  const pos = groundGeo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const cTmp = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const y = getGroundHeight(x, z);
    pos.setY(i, y);

    // Subtle vertex ambient occlusion around the tree perimeter and crevices
    const r = Math.hypot(x, z);
    const edgeAO = 1.0 - smoothRange(5.8, 9.8, r) * 0.24;
    const microAO = 0.94 + fbm2D(x * 0.65, z * 0.65, 2, 19) * 0.12;
    const v = clamp(edgeAO * microAO, 0.68, 1.06);
    cTmp.setRGB(v, v, v);
    colors[i * 3] = cTmp.r;
    colors[i * 3 + 1] = cTmp.g;
    colors[i * 3 + 2] = cTmp.b;
  }
  groundGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  groundGeo.computeVertexNormals();

  const groundMat = new THREE.MeshStandardMaterial({
    map: groundMap,
    roughnessMap: groundRough,
    roughness: 0.98,
    metalness: 0.0,
    vertexColors: true,
  });

  const groundMesh = new THREE.Mesh(groundGeo, groundMat);
  groundMesh.receiveShadow = true;
  groundMesh.name = 'MeadowGround';
  group.add(groundMesh);

  // 2. Solid Dark Inner Plinth (safely below the clearing floor so meadow never clips!)
  const cliffHeight = 2.0;
  const baseBottomY = -cliffHeight;
  const plinthHeight = cliffHeight - 0.32;
  const innerGeo = new THREE.BoxGeometry(19.65, plinthHeight, 19.65);
  const innerMat = new THREE.MeshStandardMaterial({
    color: 0x2b2429,
    roughness: 0.98,
    metalness: 0.0,
  });
  const innerPlinth = new THREE.Mesh(innerGeo, innerMat);
  innerPlinth.position.y = baseBottomY + plinthHeight * 0.5;
  innerPlinth.castShadow = true;
  innerPlinth.receiveShadow = true;
  group.add(innerPlinth);

  // 3. Sculpted Segmented Cutaway Cliff Slabs along all 4 sides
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
  const ledgeTopMat = new THREE.MeshStandardMaterial({
    map: rockTex,
    color: 0xa2ab72, // warm mossy stone cap matching front corner plateau
    roughness: 0.95,
    metalness: 0.0,
    flatShading: true,
  });

  function makeCliffSlab(w, h, d, seed) {
    const geo = new THREE.BoxGeometry(w, h, d, 3, 4, 2);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let vx = p.getX(i);
      let vy = p.getY(i);
      let vz = p.getZ(i);

      // Keep bottom edge relatively clean so the diorama base sits crisp on the void
      const bottomMask = smoothRange(-h * 0.48, -h * 0.2, vy);
      const n1 = fbm2D(vx * 1.4 + seed, vy * 1.2 - seed * 0.7, 2, 701);
      const n2 = fbm2D(vz * 1.6 - seed, vy * 1.3 + seed * 0.5, 2, 919);

      // Slight fractured rock displacement
      vx += (n1 - 0.5) * 0.16 * bottomMask;
      vz += (n2 - 0.5) * 0.16 * bottomMask;

      // Subtle taper inward near very bottom for a carved diorama block feel
      const taper = 1.0 - (1.0 - smoothRange(-h * 0.5, -h * 0.1, vy)) * 0.05;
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

  const slabsPerSide = 11;
  const span = 20.0;
  const step = span / slabsPerSide;

  // Front-left edge (z = +10, running x from -10 to +10)
  for (let i = 0; i < slabsPerSide; i++) {
    const cx = -10 + (i + 0.5) * step;
    const cz = 10.0;
    const topY = getGroundHeight(cx, cz - 0.25) - 0.02 + (rng() - 0.5) * 0.14;
    const slabH = topY - baseBottomY;
    const depth = 0.85 + rng() * 0.36;
    const width = step * (0.94 + rng() * 0.1);
    const slab = makeCliffSlab(width, slabH, depth, i * 17.3 + 1.1);
    slab.position.set(cx, baseBottomY + slabH * 0.5, cz - depth * 0.28 + (rng() - 0.5) * 0.14);
    group.add(slab);
  }

  // Front-right edge (x = +10, running z from -10 to +10)
  for (let i = 0; i < slabsPerSide; i++) {
    const cz = -10 + (i + 0.5) * step;
    const cx = 10.0;
    const topY = getGroundHeight(cx - 0.25, cz) - 0.02 + (rng() - 0.5) * 0.14;
    const slabH = topY - baseBottomY;
    const depth = 0.85 + rng() * 0.36;
    const width = step * (0.94 + rng() * 0.1);
    const slab = makeCliffSlab(depth, slabH, width, i * 23.1 + 4.7);
    slab.position.set(cx - depth * 0.28 + (rng() - 0.5) * 0.14, baseBottomY + slabH * 0.5, cz);
    group.add(slab);
  }

  // Back-left edge (x = -10) and Back-right edge (z = -10) so 360-degree rotation looks solid
  for (let i = 0; i < slabsPerSide; i++) {
    const cz = -10 + (i + 0.5) * step;
    const topY = getGroundHeight(-9.75, cz) + 0.05;
    const slabH = topY - baseBottomY;
    const slab = makeCliffSlab(0.75, slabH, step * 1.02, i * 13.7 + 9.2);
    slab.position.set(-9.76, baseBottomY + slabH * 0.5, cz);
    group.add(slab);
  }
  for (let i = 0; i < slabsPerSide; i++) {
    const cx = -10 + (i + 0.5) * step;
    const topY = getGroundHeight(cx, -9.75) + 0.05;
    const slabH = topY - baseBottomY;
    const slab = makeCliffSlab(step * 1.02, slabH, 0.75, i * 19.3 + 2.9);
    slab.position.set(cx, baseBottomY + slabH * 0.5, -9.76);
    group.add(slab);
  }

  // 4. Iconic Raised Stepped Rock Outcrop at the Front-Bottom Corner (x ~ 8.6, z ~ 8.6)
  // Matches the distinctive prominent rectangular mossy stone ledge on the front point of the reference!
  const cornerLedgeH = cliffHeight + 0.78;
  const cornerLedge = makeCliffSlab(3.15, cornerLedgeH, 2.95, 421.7);
  cornerLedge.position.set(8.62, baseBottomY + cornerLedgeH * 0.5, 8.66);
  group.add(cornerLedge);

  // Mossy turf cap sitting neatly on top of the front-bottom raised ledge
  const capGeo = new THREE.BoxGeometry(3.05, 0.24, 2.86, 4, 1, 4);
  const cp = capGeo.attributes.position;
  for (let i = 0; i < cp.count; i++) {
    const vx = cp.getX(i);
    const vy = cp.getY(i);
    const vz = cp.getZ(i);
    if (vy > 0) {
      cp.setY(i, vy + (fbm2D(vx * 0.9 + 3, vz * 0.9 - 2, 2, 31) - 0.45) * 0.14);
    }
  }
  capGeo.computeVertexNormals();
  const capMesh = new THREE.Mesh(capGeo, ledgeTopMat);
  capMesh.position.set(8.62, baseBottomY + cornerLedgeH + 0.04, 8.66);
  capMesh.castShadow = true;
  capMesh.receiveShadow = true;
  group.add(capMesh);

  // Secondary smaller raised cliff shoulder block along the front-right edge (x ~ 9.4, z ~ 1.4)
  const sideShoulderH = cliffHeight + 0.52;
  const sideShoulder = makeCliffSlab(1.85, sideShoulderH, 2.15, 512.3);
  sideShoulder.position.set(9.32, baseBottomY + sideShoulderH * 0.5, 1.35);
  group.add(sideShoulder);

  const sideCap = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.2, 2.05), ledgeTopMat);
  sideCap.position.set(9.32, baseBottomY + sideShoulderH + 0.03, 1.35);
  sideCap.castShadow = true;
  sideCap.receiveShadow = true;
  group.add(sideCap);

  // Small stepped corner stone on the far-left cliff lip (x ~ -9.2, z ~ 9.2)
  const leftCornerH = cliffHeight + 0.35;
  const leftCorner = makeCliffSlab(1.6, leftCornerH, 1.6, 619.1);
  leftCorner.position.set(-9.35, baseBottomY + leftCornerH * 0.5, 9.35);
  group.add(leftCorner);

  return { group };
}
