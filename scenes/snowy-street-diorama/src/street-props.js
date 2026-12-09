import * as THREE from 'three';
import { enableShadows } from './geometry-helpers.js';
import {
  fbm2D,
  noise2D,
  createSnowField,
  createSnowLedge,
  createSnowCap,
  createSnowClumpScatter,
} from './snow-details.js';
import { createRadialGlowTexture } from './textures.js';

/**
 * Helper: lays down individual 1:1 textured beveled concrete paving slabs
 * across a rectangular sidewalk zone (ZERO stretched sidewalk textures!).
 */
function buildPavingSlabGrid(xMin, xMax, zMin, zMax, yTop, mats, seed = 1) {
  const slabSize = 1.24;
  const gap = 0.032;
  const cols = Math.max(1, Math.round((xMax - xMin) / slabSize));
  const rows = Math.max(1, Math.round((zMax - zMin) / slabSize));
  const stepX = (xMax - xMin) / cols;
  const stepZ = (zMax - zMin) / rows;

  const geo = new THREE.BoxGeometry(stepX - gap, 0.06, stepZ - gap);
  const inst = new THREE.InstancedMesh(geo, mats.sidewalkSlab, cols * rows);
  inst.receiveShadow = true;
  inst.castShadow = true;

  const dummy = new THREE.Object3D();
  let idx = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cx = xMin + (c + 0.5) * stepX;
      const cz = zMin + (r + 0.5) * stepZ;
      const hJitter = (noise2D(c * 2.3 + seed, r * 2.3 - seed, seed) - 0.5) * 0.012;
      const tiltX = (noise2D(c * 4.1, r * 1.9, seed + 7) - 0.5) * 0.012;
      const tiltZ = (noise2D(c * 1.7, r * 3.7, seed + 13) - 0.5) * 0.012;

      dummy.position.set(cx, yTop - 0.028 + hJitter, cz);
      dummy.rotation.set(tiltX, 0, tiltZ);
      dummy.updateMatrix();
      inst.setMatrixAt(idx++, dummy.matrix);
    }
  }
  inst.instanceMatrix.needsUpdate = true;
  return inst;
}

/**
 * Diorama Base Slab + 1:1 Wet Asphalt Road + Double Yellow Lines +
 * Individual Concrete Paving Slabs + High-Resolution Sculpted 3D Snow Blankets & Gutter Slush!
 */
export function buildGroundAndRoad(mats) {
  const g = new THREE.Group();

  const totalW = 23.0; // x in [-11.4, +11.6]
  const totalD = 23.6; // z in [-11.8, +11.8]
  const baseH = 0.88;
  const sidewalkY = 0.2;

  // Weathered foundation slab
  const slab = new THREE.Mesh(new THREE.BoxGeometry(totalW, baseH, totalD), mats.baseEdge);
  slab.position.set(0.1, -baseH / 2, 0);
  slab.receiveShadow = true;
  slab.castShadow = true;
  g.add(slab);

  const rim = new THREE.Mesh(new THREE.BoxGeometry(totalW + 0.14, 0.16, totalD + 0.14), mats.stoneDark);
  rim.position.set(0.1, -baseH + 0.08, 0);
  g.add(rim);

  // ---- 1. 1:1 Isotropic Wet Charcoal Asphalt Road ----
  const roadW = 6.9;
  const roadGeo = new THREE.PlaneGeometry(roadW, totalD, 1, 1);
  roadGeo.rotateX(-Math.PI / 2);
  const road = new THREE.Mesh(roadGeo, mats.road);
  road.position.set(0.15, 0.012, 0);
  road.receiveShadow = true;
  g.add(road);

  // Weathered double yellow centerlines built as crisp segmented strips (no texture blur!)
  const lineSegs = 28;
  const segLen = totalD / lineSegs;
  for (const lx of [-0.01, 0.27]) {
    for (let i = 0; i < lineSegs; i++) {
      const n = noise2D(i * 1.7, lx * 10, 88);
      if (n < 0.14) continue; // realistic worn paint break
      const zc = -totalD / 2 + (i + 0.5) * segLen;
      const len = segLen * (0.68 + n * 0.34);
      const strip = new THREE.Mesh(new THREE.PlaneGeometry(0.11, len), mats.roadLineYellow);
      strip.rotation.x = -Math.PI / 2;
      strip.position.set(lx, 0.018, zc);
      strip.receiveShadow = true;
      g.add(strip);
    }
  }

  // ---- 2. Sidewalk Expansion-Joint Sub-Bases + Individual 1:1 Concrete Paving Slabs ----
  // Left sidewalk & building pad sub-base
  const leftSub = new THREE.Mesh(new THREE.BoxGeometry(8.1, 0.18, totalD), mats.sidewalkSeam);
  leftSub.position.set(-11.4 + 4.05, 0.09, 0);
  leftSub.receiveShadow = true;
  leftSub.castShadow = true;
  g.add(leftSub);

  // Right sidewalk & building pad sub-base
  const rightSub = new THREE.Mesh(new THREE.BoxGeometry(8.0, 0.18, totalD), mats.sidewalkSeam);
  rightSub.position.set(3.6 + 4.0, 0.09, 0);
  rightSub.receiveShadow = true;
  rightSub.castShadow = true;
  g.add(rightSub);

  // Individual concrete paving slabs (crisp 1:1 square world UVs!)
  g.add(buildPavingSlabGrid(-5.85, -3.38, -11.75, 11.75, sidewalkY, mats, 11));
  g.add(buildPavingSlabGrid(3.68, 11.55, 1.05, 11.75, sidewalkY, mats, 23));
  g.add(buildPavingSlabGrid(3.68, 4.72, -11.75, 1.05, sidewalkY, mats, 37));

  // Segmented granite curb stones with subtle individual weathering
  const curbSegs = 20;
  const curbLen = totalD / curbSegs;
  for (let i = 0; i < curbSegs; i++) {
    const cz = -totalD / 2 + (i + 0.5) * curbLen;
    const hVar = (noise2D(i * 2.1, 1, 55) - 0.5) * 0.015;
    const curbL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22 + hVar, curbLen - 0.03), mats.curb);
    curbL.position.set(-3.3 + 0.04, 0.11 + hVar / 2, cz);
    curbL.receiveShadow = true;
    curbL.castShadow = true;

    const curbR = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22 - hVar, curbLen - 0.03), mats.curb);
    curbR.position.set(3.6 - 0.04, 0.11 - hVar / 2, cz);
    curbR.receiveShadow = true;
    curbR.castShadow = true;

    g.add(curbL, curbR);
  }

  // ---- 3. High-Resolution Sculpted 3D Snow Blankets on Sidewalks (Multi-Scale Wind Drifts & Slush Borders!) ----

  // Shared right-plaza height profile so we can build BOTH the icy slush rim AND the powdery 3D snow blanket cleanly!
  const rightPlazaProfile = (lx, lz) => {
    const wx = lx + 7.585;
    const wz = lz + 6.4;

    const fbmBig = fbm2D(wx * 0.48, wz * 0.48, 101, 4);
    const fbmMed = fbm2D(wx * 1.25, wz * 1.25, 207, 4);
    const fbmFine = fbm2D(wx * 2.8, wz * 2.8, 251, 3);
    const windRipple = Math.sin(wx * 2.4 + wz * 1.6 + fbmMed * 3.0) * 0.016;

    // Thick drifts banked against the curb (x near 3.7), right building wall/stoop (z near 1.25),
    // and around the trash can (6.95, 4.95) & fire hydrant (4.55, 8.85)
    const curbDrift = Math.exp(-Math.pow((wx - 3.72) / 1.15, 2)) * (0.14 + fbmMed * 0.06);
    const wallDrift = Math.exp(-Math.pow((wz - 1.35) / 1.35, 2)) * (0.16 + fbmMed * 0.06);

    const dTrash = Math.hypot(wx - 6.95, wz - 4.95);
    const dHydrant = Math.hypot(wx - 4.55, wz - 8.85);
    const dStoop = Math.hypot(wx - 5.5, wz - 2.95);
    const propBanks =
      Math.exp(-dTrash * dTrash * 1.8) * 0.11 +
      Math.exp(-dHydrant * dHydrant * 2.4) * 0.12 +
      Math.exp(-dStoop * dStoop * 1.1) * 0.095;

    // Multiple organic wind-swept / trodden bare concrete slab pockets (matching reference patchy sidewalk!)
    const dBare1 = Math.hypot((wx - 7.8) * 0.78, (wz - 8.8) * 0.72);
    const dBare2 = Math.hypot((wx - 9.8) * 0.85, (wz - 5.2) * 0.85);
    const dBare3 = Math.hypot((wx - 5.6) * 0.95, (wz - 6.9) * 0.85);
    const dBare4 = Math.hypot((wx - 10.6) * 0.9, (wz - 9.6) * 0.9);
    const cleared =
      Math.exp(-dBare1 * dBare1 * 0.42) * 0.125 +
      Math.exp(-dBare2 * dBare2 * 0.48) * 0.12 +
      Math.exp(-dBare3 * dBare3 * 0.58) * 0.1 +
      Math.exp(-dBare4 * dBare4 * 0.45) * 0.11;

    const baseSnow = (fbmBig - 0.39) * 0.19 + (fbmMed - 0.46) * 0.09 + (fbmFine - 0.5) * 0.032 + windRipple;
    return baseSnow + curbDrift + wallDrift + propBanks - cleared;
  };

  // Thin icy slush transition skirt slightly wider than the powdery snow blanket
  const rightPlazaSlush = createSnowField({
    width: 7.93,
    depth: 10.7,
    segX: 68,
    segZ: 90,
    uvScale: 0.7,
    worldOffsetX: 7.585,
    worldOffsetZ: 6.4,
    maxColorHeight: 0.04,
    material: mats.slush,
    mats,
    heightFn: (lx, lz) => {
      const h = rightPlazaProfile(lx, lz);
      if (h < -0.022) return -0.04;
      return Math.min(0.018, (h + 0.022) * 0.32);
    },
  });
  rightPlazaSlush.position.set(7.585, sidewalkY + 0.002, 6.4);
  g.add(rightPlazaSlush);

  // Sculpted 3D powdery snow blanket over the individual concrete paving slabs
  const rightPlazaSnow = createSnowField({
    width: 7.93,
    depth: 10.7,
    segX: 68,
    segZ: 90,
    uvScale: 0.65,
    worldOffsetX: 7.585,
    worldOffsetZ: 6.4,
    maxColorHeight: 0.16,
    mats,
    heightFn: rightPlazaProfile,
  });
  rightPlazaSnow.position.set(7.585, sidewalkY + 0.004, 6.4);
  g.add(rightPlazaSnow);

  // B) Left Sidewalk Snow Terrain (x in [-5.84, -3.28], z in [-11.75, 11.75])
  const leftWalkSnow = createSnowField({
    width: 2.56,
    depth: 23.5,
    segX: 24,
    segZ: 124,
    uvScale: 0.65,
    worldOffsetX: -4.56,
    worldOffsetZ: 0,
    maxColorHeight: 0.15,
    mats,
    heightFn: (lx, lz) => {
      const wx = lx - 4.56;
      const wz = lz;

      const fbmBig = fbm2D(wx * 0.56, wz * 0.52, 311, 4);
      const fbmMed = fbm2D(wx * 1.5, wz * 1.5, 419, 3);

      const wallDrift = Math.exp(-Math.pow((wx + 5.75) / 0.85, 2)) * (0.14 + fbmMed * 0.05);
      const curbDrift = Math.exp(-Math.pow((wx + 3.38) / 0.72, 2)) * (0.13 + fbmMed * 0.05);

      const dL1 = Math.hypot(wx + 3.72, wz - 4.15);
      const dL2 = Math.hypot(wx + 3.72, wz + 10.35);
      const dCrates = Math.hypot(wx + 4.9, wz - 9.2);
      const propBanks =
        Math.exp(-dL1 * dL1 * 2.2) * 0.09 +
        Math.exp(-dL2 * dL2 * 2.2) * 0.09 +
        Math.exp(-dCrates * dCrates * 1.1) * 0.08;

      const footStrip = Math.exp(-Math.pow((wx + 4.55) / 0.58, 2)) * (0.075 + (1 - fbmBig) * 0.1);

      return (fbmBig - 0.37) * 0.16 + (fbmMed - 0.46) * 0.068 + wallDrift + curbDrift + propBanks - footStrip;
    },
  });
  leftWalkSnow.position.set(-4.56, sidewalkY + 0.004, 0);
  g.add(leftWalkSnow);

  // C) Right Narrow Sidewalk beside Right Building (x in [3.62, 4.72], z in [-11.75, 1.05])
  const rightNarrowSnow = createSnowField({
    width: 1.1,
    depth: 12.8,
    segX: 12,
    segZ: 68,
    uvScale: 0.65,
    worldOffsetX: 4.17,
    worldOffsetZ: -5.35,
    maxColorHeight: 0.13,
    mats,
    heightFn: (lx, lz) => {
      const wx = lx + 4.17;
      const wz = lz - 5.35;
      const n1 = fbm2D(wx * 0.7, wz * 0.55, 521, 4);
      const n2 = noise2D(wx * 1.9, wz * 1.9, 533);
      return (n1 - 0.32) * 0.15 + (n2 - 0.45) * 0.05;
    },
  });
  rightNarrowSnow.position.set(4.17, sidewalkY + 0.004, -5.35);
  g.add(rightNarrowSnow);

  // D) Street Gutter Sculpted 3D Snow & Slush Banks spilling organically off BOTH curbs!
  const leftGutterSnow = createSnowField({
    width: 1.45,
    depth: 23.4,
    segX: 18,
    segZ: 124,
    uvScale: 0.7,
    worldOffsetX: -2.6,
    worldOffsetZ: 0,
    maxColorHeight: 0.13,
    mats,
    heightFn: (lx, lz) => {
      const distFromCurb = lx + 0.725;
      const n1 = fbm2D(lx * 1.4, lz * 0.58, 611, 4);
      const n2 = fbm2D(lx * 3.4, lz * 2.0, 623, 3);
      const reach = 0.42 + n1 * 0.82;
      if (distFromCurb > reach) return -0.05;
      const t = 1 - distFromCurb / reach;
      return Math.pow(t, 1.5) * (0.14 + n2 * 0.06) - 0.014;
    },
  });
  leftGutterSnow.position.set(-2.6, 0.014, 0);
  g.add(leftGutterSnow);

  const rightGutterSnow = createSnowField({
    width: 1.55,
    depth: 23.4,
    segX: 18,
    segZ: 124,
    uvScale: 0.7,
    worldOffsetX: 2.8,
    worldOffsetZ: 0,
    maxColorHeight: 0.13,
    mats,
    heightFn: (lx, lz) => {
      const distFromCurb = 0.775 - lx;
      const n1 = fbm2D(lx * 1.4, lz * 0.58, 711, 4);
      const n2 = fbm2D(lx * 3.4, lz * 2.0, 723, 3);
      const reach = 0.48 + n1 * 0.85;
      if (distFromCurb > reach) return -0.05;
      const t = 1 - distFromCurb / reach;
      return Math.pow(t, 1.5) * (0.145 + n2 * 0.06) - 0.014;
    },
  });
  rightGutterSnow.position.set(2.8, 0.014, 0);
  g.add(rightGutterSnow);

  // E) Sculpted snow ledge along exposed Building 1 left-front brick foundation
  const leftWallLip = createSnowLedge({
    length: 5.2,
    width: 0.42,
    thickness: 0.12,
    mats,
    seed: 751,
    overhang: 0.04,
  });
  leftWallLip.position.set(-8.4, sidewalkY + 0.01, 11.55);
  g.add(leftWallLip);

  // F) Fine, low-profile tactile snow/slush clumps hugged STRICTLY along curb gutters & drift edges
  // (No bright round white polka dots in the middle of open dark concrete slabs!)
  const snowClumps = [];
  const slushClumps = [];

  for (let i = 0; i < 84; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const z = -11.2 + ((i * 2.31) % 22.4);
    const offset = 0.18 + noise2D(i * 1.7, side * 3, 811) * 0.85;
    const x = side < 0 ? -3.24 + offset : 3.54 - offset;
    const sc = 0.32 + noise2D(i * 2.9, 5, 813) * 0.58;
    if (offset > 0.55) {
      slushClumps.push({ x, y: 0.02, z, scale: sc * 0.72 });
    } else {
      snowClumps.push({ x, y: 0.032, z, scale: sc * 0.82 });
    }
  }

  // Subtle fine snow crumbs right along the granite curbs & building foundations
  for (let i = 0; i < 36; i++) {
    const x = 3.72 + noise2D(i * 2.1, 1.2, 821) * 0.75;
    const z = 1.6 + noise2D(i * 2.7, 4.9, 823) * 9.8;
    const sc = 0.25 + noise2D(i * 4.3, 2.1, 827) * 0.45;
    slushClumps.push({ x, y: sidewalkY + 0.015, z, scale: sc });
  }

  g.add(createSnowClumpScatter({ items: snowClumps, mats, seed: 851, useSlush: false }));
  g.add(createSnowClumpScatter({ items: slushClumps, mats, seed: 863, useSlush: true }));

  return g;
}

/**
 * Vintage Cast-Iron NYC Gooseneck Streetlamp with crisp snow cap on lantern hood,
 * tiny snow collar on decorative ring, and snow packed around octagonal base!
 */
export function createStreetLamp(mats, { height = 4.9, crookReach = 0.85 } = {}) {
  const g = new THREE.Group();

  const base1 = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.3, 0.28, 8), mats.ironBlack);
  base1.position.y = 0.14;
  const base2 = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.23, 0.55, 8), mats.ironBlack);
  base2.position.y = 0.55;
  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.032, 8, 16), mats.ironBlack);
  ring1.rotation.x = Math.PI / 2;
  ring1.position.y = 0.84;
  g.add(base1, base2, ring1);

  // Sculpted snow ring packed around the stepped pedestal base!
  const baseSnow = createSnowCap({ rx: 0.42, ry: 0.1, rz: 0.42, mats, seed: 441 });
  baseSnow.position.y = 0.01;
  const stepSnow = createSnowCap({ rx: 0.27, ry: 0.055, rz: 0.27, mats, seed: 443 });
  stepSnow.position.y = 0.27;
  g.add(baseSnow, stepSnow);

  const shaftH = height - 1.35;
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.115, shaftH, 12), mats.ironBlack);
  shaft.position.y = 0.84 + shaftH / 2;
  g.add(shaft);

  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.025, 8, 14), mats.ironBlack);
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 0.84 + shaftH * 0.72;
  g.add(collar);

  const topY = 0.84 + shaftH;
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, topY - 0.05, 0),
    new THREE.Vector3(0.06, topY + 0.42, 0),
    new THREE.Vector3(crookReach * 0.55, topY + 0.62, 0),
    new THREE.Vector3(crookReach, topY + 0.36, 0),
    new THREE.Vector3(crookReach, topY + 0.14, 0),
  ]);
  const arm = new THREE.Mesh(new THREE.TubeGeometry(curve, 18, 0.042, 8, false), mats.ironBlack);
  g.add(arm);

  const scroll = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.018, 6, 14), mats.ironBlack);
  scroll.position.set(crookReach * 0.34, topY + 0.24, 0);
  g.add(scroll);

  const hood = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.16, 12), mats.ironBlack);
  hood.position.set(crookReach, topY + 0.1, 0);
  g.add(hood);

  // Detailed sculpted snow cap resting atop the lantern hood!
  const hoodSnow = createSnowCap({ rx: 0.23, ry: 0.075, rz: 0.23, mats, seed: 451 });
  hoodSnow.position.set(crookReach, topY + 0.14, 0);
  g.add(hoodSnow);

  const bulbPos = new THREE.Vector3(crookReach, topY - 0.08, 0);
  const globe = new THREE.Mesh(new THREE.SphereGeometry(0.155, 16, 14), mats.lampBulb);
  globe.position.copy(bulbPos);
  globe.scale.set(1, 1.18, 1);
  g.add(globe);

  const glowTex = createRadialGlowTexture(
    'rgba(255, 232, 170, 0.92)',
    'rgba(255, 166, 62, 0.28)',
    'rgba(255, 128, 28, 0.0)'
  );
  const haloMat = new THREE.SpriteMaterial({
    map: glowTex,
    color: 0xffc168,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    opacity: 0.62,
  });
  const halo = new THREE.Sprite(haloMat);
  halo.position.copy(bulbPos);
  halo.scale.set(1.75, 1.75, 1);
  g.add(halo);

  enableShadows(g);
  globe.castShadow = false;
  halo.castShadow = false;

  return { group: g, bulbOffset: bulbPos, halo };
}

/**
 * Weathered Red Cast-Iron NYC Fire Hydrant with bespoke snow caps on dome,
 * BOTH side hose nozzles, front steamer cap, and drifted snow around its base!
 */
function createFireHydrant(mats) {
  const g = new THREE.Group();

  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.16, 10), mats.hydrantRed);
  base.position.y = 0.08;
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.62, 12), mats.hydrantRed);
  barrel.position.y = 0.45;
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.08, 12), mats.hydrantRed);
  collar.position.y = 0.76;
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(0.17, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55),
    mats.hydrantRed
  );
  dome.position.y = 0.78;
  const nut = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.09, 5), mats.metalGrey);
  nut.position.y = 0.96;

  const sideNozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.46, 10), mats.hydrantRed);
  sideNozzle.rotation.z = Math.PI / 2;
  sideNozzle.position.y = 0.56;
  const frontNozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.24, 10), mats.hydrantRed);
  frontNozzle.rotation.x = Math.PI / 2;
  frontNozzle.position.set(0, 0.54, 0.12);

  // Bespoke snow detail: dome cap + left/right nozzle snow ledges + base drift!
  const domeSnow = createSnowCap({ rx: 0.185, ry: 0.085, rz: 0.185, mats, seed: 501 });
  domeSnow.position.y = 0.86;
  const nozSnowL = createSnowCap({ rx: 0.075, ry: 0.032, rz: 0.06, mats, seed: 502 });
  nozSnowL.position.set(-0.18, 0.615, 0);
  const nozSnowR = createSnowCap({ rx: 0.075, ry: 0.032, rz: 0.06, mats, seed: 503 });
  nozSnowR.position.set(0.18, 0.615, 0);
  const nozSnowF = createSnowCap({ rx: 0.07, ry: 0.032, rz: 0.075, mats, seed: 504 });
  nozSnowF.position.set(0, 0.61, 0.17);
  const baseDrift = createSnowCap({ rx: 0.34, ry: 0.095, rz: 0.36, mats, seed: 505 });
  baseDrift.position.set(0.03, 0.01, -0.02);

  g.add(
    base,
    barrel,
    collar,
    dome,
    nut,
    sideNozzle,
    frontNozzle,
    domeSnow,
    nozSnowL,
    nozSnowR,
    nozSnowF,
    baseDrift
  );
  return enableShadows(g);
}

/**
 * Cylindrical Slatted Metal City Trash Can overflowing with sculpted lumpy snow & rim frosting!
 */
function createTrashCan(mats) {
  const g = new THREE.Group();
  const h = 0.92;
  const rBot = 0.34;
  const rTop = 0.4;

  const bottom = new THREE.Mesh(new THREE.CylinderGeometry(rBot, rBot, 0.06, 16), mats.ironBlack);
  bottom.position.y = 0.03;
  const liner = new THREE.Mesh(new THREE.CylinderGeometry(rTop - 0.05, rBot - 0.05, h - 0.12, 16), mats.stoneDark);
  liner.position.y = h / 2 - 0.02;
  g.add(bottom, liner);

  for (const [ry, rr] of [
    [0.08, rBot],
    [h * 0.5, (rBot + rTop) / 2],
    [h, rTop],
  ]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(rr, 0.022, 6, 20), mats.ironBlack);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = ry;
    g.add(ring);
  }

  const slats = 18;
  for (let i = 0; i < slats; i++) {
    const a = (i / slats) * Math.PI * 2;
    const mr = (rBot + rTop) / 2;
    const slat = new THREE.Mesh(new THREE.BoxGeometry(0.032, h, 0.018), mats.metalGrey);
    slat.position.set(Math.cos(a) * mr, h / 2, Math.sin(a) * mr);
    slat.rotation.y = -a + Math.PI / 2;
    g.add(slat);
  }

  // Multi-clump sculpted snow mound heaped inside the top rim + snow collar around base!
  const mainFill = createSnowCap({ rx: rTop * 0.9, ry: 0.16, rz: rTop * 0.9, mats, seed: 509 });
  mainFill.position.y = h - 0.07;
  const lump1 = createSnowCap({ rx: 0.18, ry: 0.09, rz: 0.16, mats, seed: 511 });
  lump1.position.set(0.14, h + 0.02, -0.09);
  const lump2 = createSnowCap({ rx: 0.16, ry: 0.08, rz: 0.18, mats, seed: 513 });
  lump2.position.set(-0.15, h + 0.01, 0.1);
  const baseBank = createSnowCap({ rx: rBot + 0.18, ry: 0.11, rz: rBot + 0.18, mats, seed: 517 });
  baseBank.position.y = 0.01;
  g.add(mainFill, lump1, lump2, baseBank);

  return enableShadows(g);
}

function createWoodenCrate(w, h, d, mats, withTopSnow = false, seed = 1) {
  const g = new THREE.Group();
  const thick = 0.04;

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.06, h, 0.06), mats.woodCrate);
      post.position.set(sx * (w / 2 - 0.03), h / 2, sz * (d / 2 - 0.03));
      g.add(post);
    }
  }

  const bot = new THREE.Mesh(new THREE.BoxGeometry(w - 0.04, thick, d - 0.04), mats.woodCrate);
  bot.position.y = thick / 2;
  g.add(bot);

  for (let row = 0; row < 3; row++) {
    const sy = 0.11 + row * ((h - 0.18) / 2);
    const slatF = new THREE.Mesh(new THREE.BoxGeometry(w, 0.1, thick), mats.woodCrate);
    slatF.position.set(0, sy, d / 2 - thick / 2);
    const slatB = slatF.clone();
    slatB.position.z = -d / 2 + thick / 2;
    const slatL = new THREE.Mesh(new THREE.BoxGeometry(thick, 0.1, d), mats.woodCrate);
    slatL.position.set(-w / 2 + thick / 2, sy, 0);
    const slatR = slatL.clone();
    slatR.position.x = w / 2 - thick / 2;
    g.add(slatF, slatB, slatL, slatR);
  }

  if (withTopSnow) {
    // Snow collected inside crate & perched on top wood rim!
    const innerSnow = createSnowCap({ rx: w * 0.44, ry: 0.08, rz: d * 0.44, mats, seed });
    innerSnow.position.y = h * 0.35;
    const rimSnow = createSnowLedge({
      length: w * 0.96,
      width: 0.09,
      thickness: 0.045,
      mats,
      seed: seed + 3,
      overhang: 0.015,
    });
    rimSnow.position.set(0, h + 0.01, d / 2 - 0.02);
    g.add(innerSnow, rimSnow);
  }

  return enableShadows(g);
}

function createShoppingCart(mats) {
  const g = new THREE.Group();
  const mat = mats.metalGrey;
  const r = 0.015;

  const baseH = 0.22;
  const w = 0.56;
  const l = 0.88;

  for (const sx of [-w / 2, w / 2]) {
    const rail = new THREE.Mesh(new THREE.CylinderGeometry(r, r, l, 6), mat);
    rail.rotation.x = Math.PI / 2;
    rail.position.set(sx, baseH, 0);
    g.add(rail);
  }
  for (const sz of [-l / 2, l / 2]) {
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, 6), mat);
    bar.rotation.z = Math.PI / 2;
    bar.position.set(0, baseH, sz);
    g.add(bar);
  }

  for (const sx of [-w / 2 + 0.04, w / 2 - 0.04]) {
    for (const sz of [-l / 2 + 0.08, l / 2 - 0.08]) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.03, 10), mats.tireRubber);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(sx, 0.07, sz);
      g.add(wheel);

      const leg = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.15, 6), mat);
      leg.position.set(sx, 0.15, sz);
      g.add(leg);
    }
  }

  const basketBotY = 0.52;
  const basketTopY = 0.96;
  for (const sx of [-w / 2, w / 2]) {
    const strut = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.82, 6), mat);
    strut.position.set(sx, 0.62, -l / 2 + 0.06);
    strut.rotation.x = -0.18;
    g.add(strut);
  }

  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, w + 0.06, 8), mats.ironBlack);
  handle.rotation.z = Math.PI / 2;
  handle.position.set(0, 1.0, -l / 2 - 0.02);
  g.add(handle);

  // Delicate snow crust resting on cart handle & bottom wire tray!
  const handleSnow = createSnowLedge({
    length: w * 0.82,
    width: 0.045,
    thickness: 0.028,
    mats,
    seed: 551,
    overhang: 0.008,
  });
  handleSnow.position.set(0, 1.022, -l / 2 - 0.02);
  const traySnow = createSnowCap({ rx: w * 0.36, ry: 0.055, rz: l * 0.32, mats, seed: 553 });
  traySnow.position.set(0.03, basketBotY + 0.005, 0.04);
  g.add(handleSnow, traySnow);

  for (let lv = 0; lv < 4; lv++) {
    const t = lv / 3;
    const by = basketBotY + t * (basketTopY - basketBotY);
    const bw = w * (0.86 + t * 0.14);
    const bl = l * (0.8 + t * 0.18);
    const front = new THREE.Mesh(new THREE.BoxGeometry(bw, 0.016, 0.016), mat);
    front.position.set(0, by, bl / 2);
    const back = front.clone();
    back.position.z = -bl / 2;
    const left = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.016, bl), mat);
    left.position.set(-bw / 2, by, 0);
    const right = left.clone();
    right.position.x = bw / 2;
    g.add(front, back, left, right);
  }

  for (let i = -3; i <= 3; i++) {
    const bz = (i / 3) * (l * 0.42);
    const vL = new THREE.Mesh(new THREE.BoxGeometry(0.012, basketTopY - basketBotY, 0.012), mat);
    vL.position.set(-w * 0.47, (basketBotY + basketTopY) / 2, bz);
    const vR = vL.clone();
    vR.position.x = w * 0.47;
    g.add(vL, vR);
  }
  for (let i = -2; i <= 2; i++) {
    const bx = (i / 2) * (w * 0.42);
    const vF = new THREE.Mesh(new THREE.BoxGeometry(0.012, basketTopY - basketBotY, 0.012), mat);
    vF.position.set(bx, (basketBotY + basketTopY) / 2, l * 0.44);
    const vB = vF.clone();
    vB.position.z = -l * 0.44;
    const botWire = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.012, l * 0.8), mat);
    botWire.position.set(bx, basketBotY, 0);
    g.add(vF, vB, botWire);
  }

  return enableShadows(g);
}

function createNewspaper(mats, seed = 1) {
  const geo = new THREE.PlaneGeometry(0.68, 0.5, 6, 4);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const lift = Math.abs(x) * 0.075 + Math.sin(x * 7 + seed) * 0.018 + Math.cos(z * 6 - seed) * 0.015;
    pos.setY(i, lift);
  }
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, mats.newspaper);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

export function buildStreetProps(mats) {
  const g = new THREE.Group();
  const sidewalkY = 0.2;

  const lamp1 = createStreetLamp(mats, { height: 4.55, crookReach: 0.85 });
  lamp1.group.position.set(-3.72, sidewalkY, 4.15);
  g.add(lamp1.group);

  const lamp2 = createStreetLamp(mats, { height: 5.35, crookReach: 0.9 });
  lamp2.group.position.set(-3.72, sidewalkY, -10.35);
  g.add(lamp2.group);

  const lamps = [
    { pos: lamp1.bulbOffset.clone().add(lamp1.group.position), halo: lamp1.halo },
    { pos: lamp2.bulbOffset.clone().add(lamp2.group.position), halo: lamp2.halo },
  ];

  // Iron bollards with tiny snow caps on top!
  for (const [idx, [bx, bz]] of [
    [-3.72, 2.75],
    [-3.72, -11.15],
  ].entries()) {
    const bollard = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.68, 10), mats.ironBlack);
    bollard.position.set(bx, sidewalkY + 0.34, bz);
    bollard.castShadow = true;
    bollard.receiveShadow = true;
    g.add(bollard);

    const bSnow = createSnowCap({ rx: 0.068, ry: 0.038, rz: 0.068, mats, seed: 601 + idx });
    bSnow.position.set(bx, sidewalkY + 0.67, bz);
    g.add(bSnow);
  }

  // Foreground Left: Wooden Crates, Spilled Oranges & Wire Shopping Cart
  const crate1 = createWoodenCrate(0.72, 0.56, 0.56, mats, true, 611);
  crate1.position.set(-5.05, sidewalkY + 0.04, 9.75);
  crate1.rotation.y = 0.24;
  g.add(crate1);

  const crate2 = createWoodenCrate(0.66, 0.5, 0.52, mats, false, 613);
  crate2.position.set(-5.15, sidewalkY + 0.28, 8.78);
  crate2.rotation.set(0.32, -0.45, Math.PI / 2 - 0.15);
  g.add(crate2);

  const orangeOffsets = [
    [-4.65, 9.15], [-4.52, 8.85], [-4.78, 8.55], [-4.45, 9.42],
    [-4.95, 8.42], [-4.32, 8.95], [-4.62, 8.62], [-4.82, 9.28],
    [-4.4, 8.6], [-4.72, 9.52], [-4.22, 9.18], [-4.56, 8.28],
    [-4.92, 9.02], [-4.36, 9.35], [-4.68, 8.92],
  ];
  orangeOffsets.forEach(([ox, oz], idx) => {
    const r = 0.075 + (idx % 3) * 0.012;
    const orange = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), mats.orangeFruit);
    orange.position.set(ox, sidewalkY + r * 0.95 + 0.03, oz);
    orange.castShadow = true;
    orange.receiveShadow = true;
    g.add(orange);
  });

  const cart = createShoppingCart(mats);
  cart.position.set(-4.52, sidewalkY + 0.03, 7.1);
  cart.rotation.y = 1.22;
  g.add(cart);

  const farCrate = createWoodenCrate(0.68, 0.52, 0.52, mats, true, 619);
  farCrate.position.set(-5.05, sidewalkY + 0.06, -7.1);
  farCrate.rotation.set(0.04, 0.65, 0.06);
  g.add(farCrate);

  for (let i = 0; i < 16; i++) {
    const shard = new THREE.Mesh(
      new THREE.ConeGeometry(0.08 + (i % 4) * 0.05, 0.02, 3),
      mats.groundGlass
    );
    shard.position.set(-5.15 + (i % 5) * 0.18, sidewalkY + 0.04, -0.6 + (i - 7) * 0.24);
    shard.rotation.y = i * 0.9;
    g.add(shard);
  }

  // Foreground Right: Fire Hydrant, Trash Can & Newspapers
  const hydrant = createFireHydrant(mats);
  hydrant.position.set(4.55, sidewalkY + 0.02, 8.85);
  hydrant.rotation.y = -0.5;
  g.add(hydrant);

  const trashCan = createTrashCan(mats);
  trashCan.position.set(6.95, sidewalkY + 0.02, 4.95);
  g.add(trashCan);

  const paperSpecs = [
    { x: 6.1, y: sidewalkY + 0.05, z: 6.35, rot: 0.45, scale: 1.05 },
    { x: 8.35, y: sidewalkY + 0.04, z: 6.55, rot: -0.72, scale: 1.1 },
    { x: 5.55, y: sidewalkY + 0.055, z: 5.35, rot: 1.12, scale: 0.92 },
    { x: 7.45, y: sidewalkY + 0.045, z: 7.85, rot: 0.18, scale: 0.95 },
    { x: -2.25, y: 0.03, z: 9.85, rot: 0.62, scale: 1.15 },
    { x: -4.25, y: sidewalkY + 0.05, z: 2.35, rot: -0.4, scale: 0.95 },
    { x: -4.45, y: sidewalkY + 0.05, z: -2.15, rot: 0.85, scale: 0.9 },
  ];
  paperSpecs.forEach((p, idx) => {
    const sheet = createNewspaper(mats, idx * 3 + 1);
    sheet.position.set(p.x, p.y, p.z);
    sheet.rotation.y = p.rot;
    sheet.scale.setScalar(p.scale);
    g.add(sheet);
  });

  // Soft dark photographic AO contact shadows grounding key props (taxi, hydrant, trash can, crates, cart)
  const aoTex = createRadialGlowTexture(
    'rgba(4, 7, 14, 0.78)',
    'rgba(4, 7, 14, 0.38)',
    'rgba(4, 7, 14, 0.0)'
  );
  const aoMat = new THREE.MeshBasicMaterial({
    map: aoTex,
    transparent: true,
    depthWrite: false,
    opacity: 0.85,
  });
  const addContactAO = (x, y, z, sx, sz, rotY = 0) => {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(sx, sz), aoMat);
    p.rotation.x = -Math.PI / 2;
    p.rotation.z = rotY;
    p.position.set(x, y, z);
    g.add(p);
  };
  addContactAO(0.15, 0.022, 5.15, 2.8, 5.3, -0.34);     // Overturned taxi contact AO
  addContactAO(4.55, sidewalkY + 0.045, 8.85, 0.95, 0.95); // Fire hydrant AO
  addContactAO(6.95, sidewalkY + 0.045, 4.95, 1.35, 1.35); // Trash can AO
  addContactAO(-4.52, sidewalkY + 0.045, 7.1, 1.25, 1.45, 1.22); // Shopping cart AO
  addContactAO(-5.08, sidewalkY + 0.045, 9.3, 1.5, 1.9);   // Crates AO

  return { group: g, lamps };
}
