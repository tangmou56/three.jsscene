import * as THREE from 'three';
import { mulberry32, fbm2D, getGroundHeight, clamp, lerp } from '../utils/rng.js';
import {
  createRockTexture,
  createBarkTexture,
  createCutWoodTexture,
  createFlameTexture,
} from '../materials/pixelTextures.js';

// Sculpted angular stratified mossy boulder builder
export function createBoulderMesh(rx, ry, rz, seed, rockMat, mossStrength = 0.65) {
  let geo = new THREE.IcosahedronGeometry(1, 1);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    const n1 = fbm2D(x * 1.45 + seed, z * 1.45 - seed * 0.8, 3, 211);
    const n2 = fbm2D(y * 1.9 + seed * 0.4, x * 1.3 + z * 1.1, 2, 463);
    const strata = Math.sin(y * 5.2 + n1 * 3.5) * 0.08;

    // Flatten bottom slightly so rocks embed stably into the ground
    const flatBottom = y < -0.25 ? lerp(y, -0.45, 0.55) : y;
    const radScale = 0.78 + n1 * 0.34 + (n2 - 0.5) * 0.22 + strata;

    x *= rx * radScale;
    y = flatBottom * ry * (0.85 + n2 * 0.25);
    z *= rz * radScale;

    // Slight blocky stepping on taller boulders
    if (ry > 1.5 && y > 0.2) {
      x *= 1.0 - (y / (ry * 1.45)) * 0.28;
      z *= 1.0 - (y / (ry * 1.45)) * 0.24;
    }

    pos.setXYZ(i, x, y, z);
  }

  geo = geo.toNonIndexed();
  geo.computeVertexNormals();

  // Per-face vertex color: cool slate on shadowed steep sides, warm stone midtones, mossy olive on top faces
  const normals = geo.attributes.normal;
  const vPos = geo.attributes.position;
  const colors = new Float32Array(vPos.count * 3);

  for (let i = 0; i < vPos.count; i++) {
    const ny = normals.getY(i);
    const nx = normals.getX(i);
    const vy = vPos.getY(i);

    let r = 0.94;
    let g = 0.88;
    let b = 0.84;

    // Cool slate-purple tint on left/back shadowed faces
    if (nx < -0.15) {
      r *= 0.82;
      g *= 0.82;
      b *= 0.92;
    }

    // Darken crevices near bottom base
    const baseShade = clamp(0.68 + (vy / (ry || 1) + 0.5) * 0.38, 0.58, 1.06);
    r *= baseShade;
    g *= baseShade;
    b *= baseShade;

    // Moss tint on upward-facing ledges
    if (ny > 0.55 && mossStrength > 0) {
      const mt = clamp((ny - 0.55) / 0.45, 0, 1) * mossStrength;
      r = lerp(r, 0.72, mt);
      g = lerp(g, 0.84, mt);
      b = lerp(b, 0.52, mt);
    }

    colors[i * 3] = r;
    colors[i * 3 + 1] = g;
    colors[i * 3 + 2] = b;
  }

  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const mesh = new THREE.Mesh(geo, rockMat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

export function buildPropsAndCampfire() {
  const group = new THREE.Group();
  group.name = 'PropsAndCampfire';
  const rng = mulberry32(7331);

  const rockTex = createRockTexture();
  const rockMat = new THREE.MeshStandardMaterial({
    map: rockTex,
    roughness: 0.95,
    metalness: 0.0,
    vertexColors: true,
    flatShading: true,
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

  // =========================================================
  // 1. HERO ROCK OUTCROPS & BOULDERS (matching reference map)
  // =========================================================

  // A) Mid-Left Towering Stratified Boulder Mass (-5.7, -1.1)
  const bigBoulderGroup = new THREE.Group();
  const bBaseY = getGroundHeight(-5.7, -1.1);
  bigBoulderGroup.position.set(-5.7, bBaseY, -1.1);

  const mainSpire = createBoulderMesh(1.85, 2.75, 1.55, 11.4, rockMat, 0.72);
  mainSpire.position.set(0, 1.15, 0);
  mainSpire.rotation.y = 0.45;
  bigBoulderGroup.add(mainSpire);

  const sideCrag1 = createBoulderMesh(1.25, 1.65, 1.15, 22.8, rockMat, 0.65);
  sideCrag1.position.set(1.05, 0.58, 0.68);
  sideCrag1.rotation.y = -0.35;
  bigBoulderGroup.add(sideCrag1);

  const sideCrag2 = createBoulderMesh(1.1, 1.35, 1.05, 31.2, rockMat, 0.6);
  sideCrag2.position.set(-0.9, 0.48, 0.95);
  sideCrag2.rotation.y = 0.8;
  bigBoulderGroup.add(sideCrag2);

  const backShoulder = createBoulderMesh(1.35, 1.9, 1.2, 41.9, rockMat, 0.75);
  backShoulder.position.set(-0.5, 0.82, -1.05);
  bigBoulderGroup.add(backShoulder);

  const frontRubble = createBoulderMesh(0.75, 0.65, 0.68, 53.5, rockMat, 0.45);
  frontRubble.position.set(1.55, 0.22, -0.35);
  bigBoulderGroup.add(frontRubble);

  group.add(bigBoulderGroup);

  // B) Companion Mid-Left Boulder in front of the big rock (-5.5, 2.35)
  const medLeftY = getGroundHeight(-5.5, 2.35);
  const medLeft = createBoulderMesh(1.18, 1.02, 0.98, 64.2, rockMat, 0.68);
  medLeft.position.set(-5.5, medLeftY + 0.36, 2.35);
  medLeft.rotation.y = 0.6;
  group.add(medLeft);

  // C) Back-Right Boulder Outcrop flanking the winding dirt path (0.7, -8.35)
  const brY = getGroundHeight(0.7, -8.35);
  const backRightGroup = new THREE.Group();
  backRightGroup.position.set(0.7, brY, -8.35);
  const brMain = createBoulderMesh(1.55, 2.1, 1.35, 78.1, rockMat, 0.7);
  brMain.position.set(0, 0.88, 0);
  brMain.rotation.y = -0.4;
  backRightGroup.add(brMain);
  const brLow = createBoulderMesh(0.95, 0.9, 0.85, 83.4, rockMat, 0.58);
  brLow.position.set(1.1, 0.35, 0.55);
  backRightGroup.add(brLow);
  group.add(backRightGroup);

  // D) Scattered Clearing & Perimeter Rocks (exact landmarks from reference)
  const rockPlacements = [
    // Wide chunky rock/stump front-left of fire clearing
    { x: -2.55, z: 3.65, rx: 0.92, ry: 0.66, rz: 0.82, seed: 91.2, moss: 0.52 },
    // Mid-back-right flat boulder
    { x: 1.35, z: -4.55, rx: 1.02, ry: 0.62, rz: 0.78, seed: 104.5, moss: 0.55 },
    // Smaller rock beside it
    { x: 3.15, z: -4.95, rx: 0.55, ry: 0.38, rz: 0.48, seed: 112.1, moss: 0.45 },
    // Front-right small clearing rock
    { x: 3.25, z: 2.35, rx: 0.62, ry: 0.46, rz: 0.56, seed: 125.7, moss: 0.55 },
    // Front-left small rock near pine saplings
    { x: -0.35, z: 6.25, rx: 0.68, ry: 0.44, rz: 0.58, seed: 137.3, moss: 0.6 },
    // Front-right cluster rocks under overhanging oaks
    { x: 5.2, z: 5.5, rx: 0.85, ry: 0.52, rz: 0.72, seed: 149.8, moss: 0.62 },
    { x: 7.4, z: 3.9, rx: 0.72, ry: 0.48, rz: 0.65, seed: 161.4, moss: 0.65 },
    // Back-right path-side rocks
    { x: -0.8, z: -6.8, rx: 0.65, ry: 0.55, rz: 0.55, seed: 173.9, moss: 0.65 },
    { x: 5.6, z: -5.4, rx: 0.62, ry: 0.45, rz: 0.55, seed: 184.2, moss: 0.58 },
    // Near front-bottom corner outcrop
    { x: 6.6, z: 7.6, rx: 0.66, ry: 0.42, rz: 0.58, seed: 196.7, moss: 0.58 },
  ];

  for (const r of rockPlacements) {
    const gy = getGroundHeight(r.x, r.z);
    const rock = createBoulderMesh(r.rx, r.ry, r.rz, r.seed, rockMat, r.moss);
    rock.position.set(r.x, gy + r.ry * 0.32, r.z);
    rock.rotation.y = rng() * Math.PI * 2;
    group.add(rock);
  }

  // Roads stay clean & stone-free!

  // =========================================================
  // 2. FALLEN MOSSY LOG & CUT TREE STUMP
  // =========================================================

  // Fallen log along the back-center clearing border
  const fallenLog = new THREE.Group();
  const logLen = 3.25;
  const logGeo = new THREE.CylinderGeometry(0.29, 0.38, logLen, 9, 4);
  logGeo.rotateZ(Math.PI / 2);
  const fallenMesh = new THREE.Mesh(logGeo, [barkMat, cutWoodMat, cutWoodMat]);
  fallenMesh.castShadow = true;
  fallenMesh.receiveShadow = true;
  fallenLog.add(fallenMesh);

  // Broken side stub on the fallen log
  const stubGeo = new THREE.CylinderGeometry(0.08, 0.14, 0.72, 6);
  const stubMesh = new THREE.Mesh(stubGeo, barkMat);
  stubMesh.position.set(-0.6, 0.25, 0.16);
  stubMesh.rotation.set(0.35, 0.2, 0.55);
  stubMesh.castShadow = true;
  fallenLog.add(stubMesh);

  const flY = getGroundHeight(-2.1, -5.85);
  fallenLog.position.set(-2.1, flY + 0.22, -5.85);
  fallenLog.rotation.y = 0.24;
  fallenLog.rotation.z = -0.05;
  group.add(fallenLog);

  // Small cut tree stump to the right-back of the campfire (1.65, -2.55)
  const stumpGroup = new THREE.Group();
  const stY = getGroundHeight(1.65, -2.55);
  const stumpGeo = new THREE.CylinderGeometry(0.31, 0.42, 0.56, 8);
  const stumpMesh = new THREE.Mesh(stumpGeo, [barkMat, cutWoodMat, barkMat]);
  stumpMesh.position.y = 0.24;
  stumpMesh.castShadow = true;
  stumpMesh.receiveShadow = true;
  stumpGroup.add(stumpMesh);

  // Small roots around stump base
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + 0.4;
    const rGeo = new THREE.CylinderGeometry(0.06, 0.12, 0.42, 5);
    const rMesh = new THREE.Mesh(rGeo, barkMat);
    rMesh.position.set(Math.cos(ang) * 0.34, 0.08, Math.sin(ang) * 0.34);
    rMesh.rotation.z = Math.cos(ang) * 0.9;
    rMesh.rotation.x = -Math.sin(ang) * 0.9;
    stumpGroup.add(rMesh);
  }
  stumpGroup.position.set(1.65, stY, -2.55);
  group.add(stumpGroup);

  // =========================================================
  // 3. CENTERPIECE CAMPFIRE & 3 LOG BENCHES
  // =========================================================
  const campX = 0.0;
  const campZ = 0.2;
  const campY = getGroundHeight(campX, campZ);

  const campfireGroup = new THREE.Group();
  campfireGroup.position.set(campX, campY, campZ);
  group.add(campfireGroup);

  // A) Ring of 13 irregular cobble stones
  const ringCount = 13;
  const ringRadius = 0.94;
  for (let i = 0; i < ringCount; i++) {
    const ang = (i / ringCount) * Math.PI * 2 + (rng() - 0.5) * 0.14;
    const rad = ringRadius + (rng() - 0.5) * 0.08;
    const sx = 0.22 + rng() * 0.11;
    const sy = 0.16 + rng() * 0.09;
    const sz = 0.19 + rng() * 0.1;
    const stone = createBoulderMesh(sx, sy, sz, 500 + i * 19, rockMat, 0.06);
    stone.position.set(Math.cos(ang) * rad, sy * 0.42, Math.sin(ang) * rad);
    stone.rotation.set((rng() - 0.5) * 0.25, ang + rng() * 0.5, (rng() - 0.5) * 0.25);
    campfireGroup.add(stone);
  }

  // B) Glowing Ember Bed & Charred Ash Core
  const emberBedGeo = new THREE.CylinderGeometry(0.68, 0.78, 0.12, 12);
  const emberBedMat = new THREE.MeshStandardMaterial({
    color: 0x2b1810,
    emissive: 0xff4e0a,
    emissiveIntensity: 1.85,
    roughness: 0.9,
  });
  const emberBed = new THREE.Mesh(emberBedGeo, emberBedMat);
  emberBed.position.y = 0.03;
  campfireGroup.add(emberBed);

  // Bright hot coals scattered inside the ring
  const coalMat = new THREE.MeshStandardMaterial({
    color: 0x22100a,
    emissive: 0xff7b14,
    emissiveIntensity: 2.8,
    roughness: 0.85,
  });
  for (let i = 0; i < 10; i++) {
    const a = rng() * Math.PI * 2;
    const r = rng() * 0.48;
    const coal = new THREE.Mesh(new THREE.DodecahedronGeometry(0.08 + rng() * 0.05, 0), coalMat);
    coal.position.set(Math.cos(a) * r, 0.09, Math.sin(a) * r);
    campfireGroup.add(coal);
  }

  // C) Crossed Charred Firewood Logs inside the fire pit
  const charredMat = new THREE.MeshStandardMaterial({
    map: barkTex,
    color: 0x5c3e2e,
    emissive: 0x802204,
    emissiveIntensity: 0.45,
    roughness: 0.95,
  });

  for (let i = 0; i < 5; i++) {
    const ang = (i / 5) * Math.PI * 2 + 0.35;
    const fLogGeo = new THREE.CylinderGeometry(0.065, 0.085, 1.05, 6);
    const fLog = new THREE.Mesh(fLogGeo, charredMat);
    fLog.position.set(Math.cos(ang) * 0.2, 0.26, Math.sin(ang) * 0.2);
    fLog.rotation.order = 'YXZ';
    fLog.rotation.y = ang;
    fLog.rotation.x = 0.88 + (rng() - 0.5) * 0.16;
    fLog.castShadow = true;
    campfireGroup.add(fLog);
  }

  // D) Multi-layered Animated Pixel Flame Tongues
  const flameTex = createFlameTexture();
  const flamePlanes = [];
  const flameSpecs = [
    { w: 0.95, h: 1.25, y: 0.66, rotY: Math.PI * 0.25, tint: 0xffcc66, phase: 0.0, speed: 5.2 },
    { w: 0.88, h: 1.18, y: 0.64, rotY: -Math.PI * 0.25, tint: 0xffa638, phase: 1.7, speed: 6.1 },
    { w: 0.62, h: 0.92, y: 0.52, rotY: 0.0, tint: 0xffe699, phase: 3.1, speed: 7.4 },
    { w: 0.6, h: 0.88, y: 0.52, rotY: Math.PI * 0.5, tint: 0xff8224, phase: 4.5, speed: 6.8 },
  ];

  for (const spec of flameSpecs) {
    const fMat = new THREE.MeshBasicMaterial({
      map: flameTex,
      color: spec.tint,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });
    const fGeo = new THREE.PlaneGeometry(spec.w, spec.h);
    const fMesh = new THREE.Mesh(fGeo, fMat);
    fMesh.position.set(0, spec.y, 0);
    fMesh.rotation.y = spec.rotY;
    campfireGroup.add(fMesh);
    flamePlanes.push({ mesh: fMesh, baseY: spec.y, phase: spec.phase, speed: spec.speed });
  }

  // Bright warm core glow sphere nestled at flame base
  const coreGlowMat = new THREE.MeshBasicMaterial({
    color: 0xffdf7a,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const coreGlow = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), coreGlowMat);
  coreGlow.position.set(0, 0.3, 0);
  campfireGroup.add(coreGlow);

  // E) Delicate Rising Glowing Pixel Embers
  const emberCount = 18;
  const emberPositions = new Float32Array(emberCount * 3);
  const emberColors = new Float32Array(emberCount * 3);
  const emberData = [];

  for (let i = 0; i < emberCount; i++) {
    emberData.push({
      age: rng(),
      speed: 0.22 + rng() * 0.28,
      angle: rng() * Math.PI * 2,
      radius: 0.1 + rng() * 0.45,
      drift: (rng() - 0.5) * 0.65,
      maxH: 1.45 + rng() * 1.9,
    });
  }

  const emberGeo = new THREE.BufferGeometry();
  emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPositions, 3));
  emberGeo.setAttribute('color', new THREE.BufferAttribute(emberColors, 3));

  const emberMat = new THREE.PointsMaterial({
    size: 1.45,
    sizeAttenuation: false,
    vertexColors: true,
    transparent: true,
    opacity: 0.88,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const emberPoints = new THREE.Points(emberGeo, emberMat);
  campfireGroup.add(emberPoints);

  // F) Subtle Drifting Warm Smoke Motes above the fire
  const smokeCount = 8;
  const smokePositions = new Float32Array(smokeCount * 3);
  const smokeData = [];
  for (let i = 0; i < smokeCount; i++) {
    smokeData.push({
      age: rng(),
      speed: 0.14 + rng() * 0.1,
      swirl: rng() * Math.PI * 2,
    });
  }
  const smokeGeo = new THREE.BufferGeometry();
  smokeGeo.setAttribute('position', new THREE.BufferAttribute(smokePositions, 3));
  const smokeMat = new THREE.PointsMaterial({
    size: 2.2,
    sizeAttenuation: false,
    color: 0x6f5a4a,
    transparent: true,
    opacity: 0.16,
    depthWrite: false,
  });
  const smokePoints = new THREE.Points(smokeGeo, smokeMat);
  campfireGroup.add(smokePoints);

  // G) 3 Wooden Log Benches arranged around the fire (exact positions from reference!)
  function addLogBench(lx, lz, rotY, len = 1.68, rad = 0.2) {
    const bench = new THREE.Group();
    const bGeo = new THREE.CylinderGeometry(rad * 0.92, rad, len, 8);
    bGeo.rotateZ(Math.PI / 2);
    const bMesh = new THREE.Mesh(bGeo, [barkMat, cutWoodMat, cutWoodMat]);
    bMesh.castShadow = true;
    bMesh.receiveShadow = true;
    bMesh.position.y = rad * 0.92;
    bench.add(bMesh);

    const gy = getGroundHeight(lx, lz);
    bench.position.set(lx, gy, lz);
    bench.rotation.y = rotY;
    group.add(bench);
  }

  // Bench 1: Upper-left of fire
  addLogBench(-1.58, -0.45, Math.PI * 0.36, 1.62, 0.19);
  // Bench 2: Upper-right of fire
  addLogBench(0.55, -1.55, -Math.PI * 0.24, 1.56, 0.18);
  // Bench 3: Front-right of fire (prominent foreground bench in reference!)
  addLogBench(1.62, 0.72, Math.PI * 0.34, 1.72, 0.21);

  // Sitting rock & small scattered firewood pieces on the front-left of fire
  const sitRockY = getGroundHeight(-1.25, 1.32);
  const sitRock = createBoulderMesh(0.36, 0.26, 0.32, 612.4, rockMat, 0.18);
  sitRock.position.set(-1.25, sitRockY + 0.1, 1.32);
  group.add(sitRock);

  for (let i = 0; i < 3; i++) {
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.65, 5), barkMat);
    const sx = -0.35 - i * 0.22;
    const sz = 1.52 + (i % 2) * 0.18;
    stick.position.set(sx, getGroundHeight(sx, sz) + 0.04, sz);
    stick.rotation.set(Math.PI / 2, 0.3 + i * 0.6, 0);
    stick.castShadow = true;
    group.add(stick);
  }

  // Animation update callback for flames, embers, and smoke
  function updateCampfire(elapsed, dt) {
    // Flicker flames
    for (let i = 0; i < flamePlanes.length; i++) {
      const f = flamePlanes[i];
      const wave1 = Math.sin(elapsed * f.speed + f.phase);
      const wave2 = Math.cos(elapsed * (f.speed * 1.63) + f.phase * 1.9);
      const scaleY = 0.88 + wave1 * 0.14 + wave2 * 0.08;
      const scaleX = 0.94 - wave1 * 0.07 + wave2 * 0.05;
      f.mesh.scale.set(scaleX, scaleY, 1);
      f.mesh.position.y = f.baseY + (scaleY - 1.0) * 0.42;
      f.mesh.rotation.z = wave2 * 0.08;
    }

    const pulse = 0.88 + Math.sin(elapsed * 8.4) * 0.12 + Math.cos(elapsed * 13.7) * 0.07;
    coreGlow.scale.setScalar(0.92 + pulse * 0.18);
    emberBedMat.emissiveIntensity = 1.45 + pulse * 0.7;

    // Update rising embers
    const ePos = emberGeo.attributes.position;
    const eCol = emberGeo.attributes.color;
    for (let i = 0; i < emberCount; i++) {
      const ed = emberData[i];
      ed.age = (ed.age + dt * ed.speed) % 1.0;
      const t = ed.age;
      const swirl = ed.angle + t * 3.2 + Math.sin(elapsed * 2.0 + i) * 0.5;
      const rad = ed.radius * (1.0 - t * 0.35) + Math.sin(t * 6.0 + i) * 0.12;

      ePos.setXYZ(
        i,
        Math.cos(swirl) * rad + ed.drift * t,
        0.38 + t * ed.maxH,
        Math.sin(swirl) * rad + ed.drift * t * 0.5
      );

      // Hot pale gold -> vivid orange -> fading dark red
      const fade = Math.sin(t * Math.PI);
      const r = clamp(1.0 * fade * 1.3, 0, 1);
      const g = clamp((0.88 - t * 0.65) * fade * 1.2, 0, 1);
      const b = clamp((0.42 - t * 0.42) * fade, 0, 1);
      eCol.setXYZ(i, r, g, b);
    }
    ePos.needsUpdate = true;
    eCol.needsUpdate = true;

    // Update smoke motes
    const sPos = smokeGeo.attributes.position;
    for (let i = 0; i < smokeCount; i++) {
      const sd = smokeData[i];
      sd.age = (sd.age + dt * sd.speed) % 1.0;
      const t = sd.age;
      sPos.setXYZ(
        i,
        Math.sin(t * 4.0 + sd.swirl) * 0.25 * t - t * 0.25,
        1.55 + t * 2.4,
        Math.cos(t * 3.5 + sd.swirl) * 0.22 * t - t * 0.15
      );
    }
    sPos.needsUpdate = true;
  }

  return { group, updateCampfire, campfirePos: new THREE.Vector3(campX, campY, campZ) };
}
