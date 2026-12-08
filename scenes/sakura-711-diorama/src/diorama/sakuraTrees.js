import * as THREE from 'three';
import { PALETTE, createToonMesh, makeToonMaterial } from '../palette.js';
import { PAD_Y } from './baseSlice.js';

/**
 * Builds sculpted fresh-anime cel-shaded cherry blossom trees + an animated InstancedMesh
 * of gently drifting falling sakura petals across the square slice.
 */
export function buildSakuraSystem() {
  const group = new THREE.Group();
  group.name = 'SakuraTreesAndPetals';

  const canopyGroups = [];

  // 1. Hero full-bloom sakura tree in the right planter, arching gracefully over the corner
  const heroTree = createSakuraTree({
    seed: 11,
    scale: 1.14,
    trunkHeight: 2.38,
    leanX: -0.22,
    leanZ: 0.28,
    canopyPuffs: [
      [0.0, 3.72, 0.1, 1.02, PALETTE.sakuraMain],
      [-0.82, 3.45, 0.48, 0.88, PALETTE.sakuraLight],
      [0.78, 3.48, -0.2, 0.84, PALETTE.sakuraMain],
      [-0.36, 4.28, -0.18, 0.84, PALETTE.sakuraLight],
      [0.44, 4.18, 0.42, 0.78, PALETTE.sakuraLight],
      [-1.18, 3.05, 0.88, 0.68, PALETTE.sakuraMain],
      [0.92, 3.02, 0.48, 0.64, PALETTE.sakuraMid],
      [0.35, 3.12, 0.86, 0.66, PALETTE.sakuraMain],
      [0.05, 3.2, -0.82, 0.76, PALETTE.sakuraMid],
      [-0.58, 3.74, -0.72, 0.72, PALETTE.sakuraMain],
      [0.24, 4.65, 0.05, 0.62, PALETTE.sakuraLight],
      [-0.22, 3.18, 0.82, 0.58, PALETTE.sakuraLight],
      [0.98, 3.62, 0.32, 0.56, PALETTE.sakuraLight],
      [-0.96, 3.92, 0.05, 0.6, PALETTE.sakuraLight],
    ],
  });
  heroTree.tree.position.set(4.35, PAD_Y + 0.18, -2.55);
  group.add(heroTree.tree);
  canopyGroups.push({ node: heroTree.canopy, phase: 0.0, amp: 0.022 });

  // 2. Back-left lush sakura tree peeking over the 7-Eleven roof
  const backLeftTree = createSakuraTree({
    seed: 29,
    scale: 1.05,
    trunkHeight: 2.55,
    leanX: 0.25,
    leanZ: 0.18,
    canopyPuffs: [
      [0.15, 3.75, 0.1, 1.15, PALETTE.sakuraMain],
      [-0.55, 3.5, 0.45, 0.88, PALETTE.sakuraLight],
      [0.85, 3.55, 0.35, 0.92, PALETTE.sakuraLight],
      [0.1, 4.35, -0.1, 0.86, PALETTE.sakuraLight],
      [-0.4, 3.35, -0.55, 0.82, PALETTE.sakuraDeep],
      [0.6, 3.25, -0.45, 0.8, PALETTE.sakuraMid],
    ],
  });
  backLeftTree.tree.position.set(-4.92, PAD_Y + 0.16, -4.85);
  group.add(backLeftTree.tree);
  canopyGroups.push({ node: backLeftTree.canopy, phase: 1.7, amp: 0.018 });

  // 3. Front-left sidewalk sakura tree framing the road corner
  const frontLeftTree = createSakuraTree({
    seed: 47,
    scale: 0.82,
    trunkHeight: 2.05,
    leanX: 0.14,
    leanZ: 0.08,
    canopyPuffs: [
      [0.05, 3.1, 0.05, 0.98, PALETTE.sakuraMain],
      [-0.55, 2.85, 0.38, 0.74, PALETTE.sakuraLight],
      [0.62, 2.95, 0.25, 0.78, PALETTE.sakuraLight],
      [0.0, 3.62, -0.08, 0.72, PALETTE.sakuraLight],
      [0.1, 2.75, -0.52, 0.7, PALETTE.sakuraMid],
      [-0.45, 2.7, -0.32, 0.65, PALETTE.sakuraDeep],
    ],
  });
  frontLeftTree.tree.position.set(-4.95, PAD_Y + 0.1, 0.92);
  group.add(frontLeftTree.tree);
  canopyGroups.push({ node: frontLeftTree.canopy, phase: 3.1, amp: 0.025 });

  // --- 4. Scattered resting fallen sakura petal puffs ---
  const restingSpots = [
    [3.8, PAD_Y + 0.26, -1.9, 0.16],
    [4.6, PAD_Y + 0.26, -1.55, 0.18],
    [4.95, PAD_Y + 0.26, -2.95, 0.15],
    [3.65, PAD_Y + 0.26, -3.55, 0.14],
    [1.65, PAD_Y + 3.48, -1.45, 0.16],
    [1.25, PAD_Y + 3.48, -1.15, 0.12],
    [-3.75, PAD_Y + 3.48, -4.35, 0.15],
  ];
  for (const [rx, ry, rz, rr] of restingSpots) {
    const patch = createToonMesh(
      new THREE.CylinderGeometry(rr, rr * 1.15, 0.03, 9),
      { color: PALETTE.sakuraMain, steps: 3 },
      { castShadow: false, receiveShadow: true, outline: false }
    );
    patch.position.set(rx, ry, rz);
    group.add(patch);
  }

  // --- 5. Falling Sakura Petals Particle System ---
  const petalSystem = createFallingPetals(200);
  group.add(petalSystem.mesh);

  return {
    group,
    canopyGroups,
    petalSystem,
  };
}

function createSakuraTree({ seed, scale, trunkHeight, leanX, leanZ, canopyPuffs }) {
  const tree = new THREE.Group();
  const barkMat = makeToonMaterial({ color: PALETTE.bark, steps: 3 });

  const lowerH = trunkHeight * 0.56;
  const lowerTrunk = createToonMesh(
    new THREE.CylinderGeometry(0.17 * scale, 0.27 * scale, lowerH, 9),
    barkMat,
    { outline: true, outlineAngle: 40, softOutline: true }
  );
  lowerTrunk.position.set(0, lowerH / 2, 0);
  tree.add(lowerTrunk);

  const upperH = trunkHeight * 0.52;
  const upperTrunk = createToonMesh(
    new THREE.CylinderGeometry(0.11 * scale, 0.17 * scale, upperH, 9),
    barkMat,
    { outline: true, outlineAngle: 40, softOutline: true }
  );
  upperTrunk.position.set(leanX * 0.5, lowerH + upperH * 0.42, leanZ * 0.5);
  upperTrunk.rotation.z = -leanX * 0.55;
  upperTrunk.rotation.x = leanZ * 0.55;
  tree.add(upperTrunk);

  for (let r = 0; r < 4; r++) {
    const angle = (r / 4) * Math.PI * 2 + seed * 0.3;
    const root = createToonMesh(
      new THREE.CylinderGeometry(0.05 * scale, 0.1 * scale, 0.42 * scale, 6),
      barkMat,
      { outline: false }
    );
    root.position.set(Math.cos(angle) * 0.19 * scale, 0.08, Math.sin(angle) * 0.19 * scale);
    root.rotation.z = -Math.cos(angle) * 0.85;
    root.rotation.x = Math.sin(angle) * 0.85;
    tree.add(root);
  }

  const branchSpecs = [
    { dx: -0.55, dy: 0.72, dz: 0.35, rz: 0.62, rx: 0.38 },
    { dx: 0.52, dy: 0.78, dz: -0.18, rz: -0.55, rx: -0.22 },
    { dx: 0.18, dy: 0.68, dz: 0.48, rz: -0.2, rx: 0.55 },
    { dx: -0.22, dy: 0.65, dz: -0.45, rz: 0.25, rx: -0.52 },
  ];
  for (const b of branchSpecs) {
    const br = createToonMesh(
      new THREE.CylinderGeometry(0.045 * scale, 0.095 * scale, 1.1 * scale, 7),
      barkMat,
      { outline: false }
    );
    br.position.set(
      leanX + b.dx * 0.55 * scale,
      trunkHeight * 0.82 + b.dy * 0.45 * scale,
      leanZ + b.dz * 0.55 * scale
    );
    br.rotation.set(b.rx, 0, b.rz);
    tree.add(br);
  }

  const canopy = new THREE.Group();
  canopy.position.set(leanX, 0, leanZ);
  tree.add(canopy);

  canopyPuffs.forEach(([px, py, pz, pr, colorHex], idx) => {
    const puffGeo = makeOrganicPuffGeometry(pr * scale, seed + idx * 7);
    const puff = createToonMesh(
      puffGeo,
      { color: colorHex, steps: 3 },
      { castShadow: true, receiveShadow: true, outline: false }
    );
    puff.position.set(px * scale, py * scale, pz * scale);
    puff.scale.set(1.08, 0.84, 1.05);
    canopy.add(puff);
  });

  return { tree, canopy };
}

function makeOrganicPuffGeometry(radius, seed) {
  const geo = new THREE.IcosahedronGeometry(radius, 2);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const n =
      Math.sin(v.x * 3.1 + seed) *
      Math.cos(v.y * 3.5 + seed * 1.3) *
      Math.sin(v.z * 2.9 - seed * 0.7);
    v.multiplyScalar(1 + n * 0.11);
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return geo;
}

function createFallingPetals(count) {
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.06);
  shape.bezierCurveTo(0.05, -0.02, 0.06, 0.04, 0.025, 0.065);
  shape.lineTo(0, 0.045);
  shape.lineTo(-0.025, 0.065);
  shape.bezierCurveTo(-0.06, 0.04, -0.05, -0.02, 0, -0.06);

  const geo = new THREE.ShapeGeometry(shape, 4);
  const mat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    side: THREE.DoubleSide,
  });

  const mesh = new THREE.InstancedMesh(geo, mat, count);
  mesh.name = 'FallingSakuraPetals';
  mesh.frustumCulled = false;

  const palette = [
    new THREE.Color(PALETTE.sakuraLight),
    new THREE.Color(PALETTE.sakuraMain),
    new THREE.Color(PALETTE.sakuraMid),
  ];

  const particles = [];
  const dummy = new THREE.Object3D();

  const rand = (n) => {
    const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return s - Math.floor(s);
  };

  for (let i = 0; i < count; i++) {
    const p = {
      x: (rand(i * 5 + 1) - 0.5) * 11.4,
      y: 0.35 + rand(i * 5 + 2) * 6.2,
      z: (rand(i * 5 + 3) - 0.5) * 11.2,
      vx: -0.28 - rand(i * 5 + 4) * 0.25,
      vy: -0.34 - rand(i * 5 + 5) * 0.22,
      vz: 0.14 + rand(i * 7 + 1) * 0.2,
      rx: rand(i * 7 + 2) * Math.PI * 2,
      ry: rand(i * 7 + 3) * Math.PI * 2,
      rz: rand(i * 7 + 4) * Math.PI * 2,
      spinX: (rand(i * 7 + 5) - 0.5) * 2.4,
      spinY: (rand(i * 7 + 6) - 0.5) * 2.4,
      swayPhase: rand(i * 7 + 7) * Math.PI * 2,
      scale: 0.78 + rand(i * 7 + 8) * 0.65,
    };
    particles.push(p);

    mesh.setColorAt(i, palette[i % palette.length]);
    dummy.position.set(p.x, p.y, p.z);
    dummy.rotation.set(p.rx, p.ry, p.rz);
    dummy.scale.setScalar(p.scale);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  }
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;

  function update(dt, elapsed) {
    if (!mesh.visible) return;
    for (let i = 0; i < count; i++) {
      const p = particles[i];
      p.x += (p.vx + Math.sin(elapsed * 1.3 + p.swayPhase) * 0.24) * dt;
      p.y += p.vy * dt;
      p.z += (p.vz + Math.cos(elapsed * 1.1 + p.swayPhase) * 0.18) * dt;
      p.rx += p.spinX * dt;
      p.ry += p.spinY * dt;

      if (p.y < 0.22 || p.x < -6.0 || p.z > 6.0) {
        p.y = 4.6 + (i % 7) * 0.32;
        p.x = -2.2 + ((i * 1.73) % 8.2);
        p.z = -5.2 + ((i * 2.37) % 8.8);
      }

      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.set(p.rx, p.ry, p.rz);
      dummy.scale.setScalar(p.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }

  return { mesh, update };
}
