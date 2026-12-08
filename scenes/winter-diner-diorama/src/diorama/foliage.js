import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { getSnowHeight } from './terrain.js';
import { createRealisticSnowMaterial, displaceSnowGeometry } from './snowMaterial.js';

function createSeededRandom(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function normalizeGeoForMerge(geo) {
  const g = geo.index ? geo.toNonIndexed() : geo.clone();
  if (!g.attributes.normal) g.computeVertexNormals();
  if (!g.attributes.uv) {
    const count = g.attributes.position.count;
    g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(count * 2), 2));
  }
  return g;
}

function addVertexTint(geo, color) {
  const count = geo.attributes.position.count;
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    arr[i * 3] = color.r;
    arr[i * 3 + 1] = color.g;
    arr[i * 3 + 2] = color.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return geo;
}

// Smooth tapered tube along a 3D CatmullRomCurve3 (zero faceted joint kinks!)
function createTaperedCurveBranchGeo(
  curve,
  tubularSegs,
  radiusStart,
  radiusEnd,
  radialSegs,
  colorStart,
  colorEnd
) {
  const frames = curve.computeFrenetFrames(tubularSegs, false);
  const positions = [];
  const normals = [];
  const uvs = [];
  const colors = [];
  const indices = [];

  const pt = new THREE.Vector3();
  const v = new THREE.Vector3();
  const n = new THREE.Vector3();
  const col = new THREE.Color();

  for (let i = 0; i <= tubularSegs; i++) {
    const t = i / tubularSegs;
    curve.getPointAt(t, pt);
    const N = frames.normals[i];
    const B = frames.binormals[i];
    const r = radiusStart + (radiusEnd - radiusStart) * Math.pow(t, 0.85);
    col.lerpColors(colorStart, colorEnd, t);

    for (let j = 0; j <= radialSegs; j++) {
      const u = j / radialSegs;
      const theta = u * Math.PI * 2;
      const sin = Math.sin(theta);
      const cos = Math.cos(theta);

      n.set(
        cos * N.x + sin * B.x,
        cos * N.y + sin * B.y,
        cos * N.z + sin * B.z
      ).normalize();

      v.copy(pt).addScaledVector(n, r);
      positions.push(v.x, v.y, v.z);
      normals.push(n.x, n.y, n.z);
      uvs.push(u, t * 2.5);
      colors.push(col.r, col.g, col.b);
    }
  }

  const stride = radialSegs + 1;
  for (let i = 0; i < tubularSegs; i++) {
    for (let j = 0; j < radialSegs; j++) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const d = i * stride + (j + 1);
      indices.push(a, b, d, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  return geo;
}

// Curved 3D spruce needle frond card (pivots at stalk base z=0, grows along +z with graceful droop & arch)
function createCurvedFrondGeo(width, length, droop = 0.24, arch = 0.10) {
  const geo = new THREE.PlaneGeometry(width, length, 4, 5);
  // Plane is XY centered; map y in [-length/2, length/2] -> z in [0, length]
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const px = pos.getX(i);
    const py = pos.getY(i);
    const t = (py + length / 2) / length; // 0 at trunk attachment -> 1 at outer tip
    const u = px / (width / 2); // -1 .. 1 across width
    const z = t * length;
    // Droop gracefully outward under winter snow weight, slight upturned tip, cupped cross-section
    const y = -droop * Math.pow(t, 1.55) * length + 0.05 * Math.pow(t, 3.2) * length - arch * (u * u) * width * (1 - t * 0.4);
    pos.setXYZ(i, px, y, z);
  }
  geo.computeVertexNormals();
  return geo;
}

// Sculpted organic heavy snow pad fitted onto a drooping spruce bough
function createOrganicBoughSnowGeo(seed) {
  const geo = new THREE.SphereGeometry(0.36, 12, 9);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);
    // Shift pivot toward trunk base so snow drapes smoothly out along +z
    const zn = (z + 0.36) / 0.72; // 0..1
    const tipTaper = 1.0 - Math.max(0, zn - 0.35) * 0.45;
    x *= 1.12 * tipTaper;
    z = (z + 0.24) * 1.48;
    y = y > 0 ? y * 0.56 : y * 0.26;
    y -= Math.max(0, z) * 0.22;
    pos.setXYZ(i, x, y, z);
  }
  displaceSnowGeometry(geo, { amount: 0.058, freq: 5.2, seed });
  return geo;
}

function createMaterials(textures) {
  return {
    bark: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: textures.bark.map,
      bumpMap: textures.bark.bumpMap,
      bumpScale: 0.045,
      roughness: 0.94,
      metalness: 0.0,
      vertexColors: true,
    }),
    pineFrond: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: textures.pineNeedle,
      alphaTest: 0.34,
      side: THREE.DoubleSide,
      roughness: 0.88,
      metalness: 0.02,
      vertexColors: true,
    }),
    pineCore: new THREE.MeshStandardMaterial({
      color: 0x152c27,
      roughness: 0.95,
      metalness: 0.0,
    }),
    snow: createRealisticSnowMaterial(textures.snow, {
      color: 0xedf4ff,
      normalScale: 0.65,
      roughness: 0.88,
      sparkleStrength: 0.36,
      sparkleDensity: 30.0,
      subsurfaceTint: 0.13,
    }),
  };
}

// High-detail spruce pine with layered crossed curved needle fronds, sculpted heavy snow drapes & rooted trunk
function buildSnowPine(height, baseRadius, mats, seed, sharedAssets) {
  const rand = createSeededRandom(seed);
  const tree = new THREE.Group();

  // 1. Subtle organically bent trunk with flared roots
  const trunkCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -0.08, 0),
    new THREE.Vector3((rand() - 0.5) * 0.05, height * 0.32, (rand() - 0.5) * 0.05),
    new THREE.Vector3((rand() - 0.5) * 0.06, height * 0.68, (rand() - 0.5) * 0.06),
    new THREE.Vector3(0, height * 0.94, 0),
  ]);
  const barkCol = new THREE.Color(0x523b2f);
  const barkTop = new THREE.Color(0x3a2a22);
  const trunkGeo = createTaperedCurveBranchGeo(
    trunkCurve,
    8,
    baseRadius * 0.15,
    baseRadius * 0.028,
    8,
    barkCol,
    barkTop
  );
  const trunkMesh = new THREE.Mesh(trunkGeo, mats.bark);
  trunkMesh.castShadow = true;
  trunkMesh.receiveShadow = true;
  tree.add(trunkMesh);

  // Dark inner shadow core so dense pine heart reads deep & lush (never hollow)
  const core = new THREE.Mesh(
    new THREE.ConeGeometry(baseRadius * 0.44, height * 0.80, 10),
    mats.pineCore
  );
  core.position.y = height * 0.50;
  core.castShadow = true;
  core.receiveShadow = true;
  tree.add(core);

  // 2. Collect all needle frond cards and snow drifts into merged geometries (1 draw call each!)
  const frondGeos = [];
  const snowGeos = [];
  const dummy = new THREE.Object3D();
  const tint = new THREE.Color();

  const tiers = Math.max(7, Math.round(height * 3.1));
  for (let t = 0; t < tiers; t++) {
    const f = t / (tiers - 1); // 0 bottom -> 1 top
    const tierY = height * (0.14 + f * 0.77);
    const tierR = baseRadius * (1.06 - Math.pow(f, 0.92) * 0.84) * (0.94 + rand() * 0.12);
    const boughCount = Math.max(5, Math.round(12 - f * 6));
    const angleOffset = t * 0.82 + rand() * 0.4;

    for (let i = 0; i < boughCount; i++) {
      const a = angleOffset + (i / boughCount) * Math.PI * 2 + (rand() - 0.5) * 0.28;
      const boughLen = tierR * (0.86 + rand() * 0.24);
      const boughW = boughLen * (0.74 + rand() * 0.16);
      const startR = baseRadius * 0.12 * (1 - f * 0.7);
      const bx = Math.cos(a) * startR;
      const bz = Math.sin(a) * startR;
      const yaw = Math.atan2(Math.cos(a), Math.sin(a)); // local +Z points along (cos a, sin a)

      // Darker deep shadow tint toward bottom & interior, fresher spruce green near outer tips
      const shade = 0.62 + f * 0.28 + rand() * 0.18;
      tint.setRGB(shade * 0.86, shade * 1.0, shade * 0.94);

      // Main arched horizontal needle frond
      dummy.position.set(bx, tierY, bz);
      dummy.rotation.set(0.14 + (1 - f) * 0.12 + (rand() - 0.5) * 0.08, yaw, (rand() - 0.5) * 0.18);
      dummy.scale.set(boughW, boughLen, boughLen);
      dummy.updateMatrix();
      const fgMain = sharedAssets.frondMain.clone().applyMatrix4(dummy.matrix);
      addVertexTint(fgMain, tint);
      frondGeos.push(fgMain);

      // Crossed angled needle frond for rich 3D volume from every camera elevation
      const crossTilt = (i % 2 === 0 ? 1 : -1) * (0.52 + rand() * 0.18);
      dummy.position.set(bx, tierY - 0.03 * boughLen, bz);
      dummy.rotation.set(0.18 + (1 - f) * 0.12, yaw + (rand() - 0.5) * 0.14, crossTilt);
      dummy.scale.set(boughW * 0.86, boughLen * 0.94, boughLen * 0.94);
      dummy.updateMatrix();
      const fgCross = sharedAssets.frondSub.clone().applyMatrix4(dummy.matrix);
      addVertexTint(fgCross, tint.clone().multiplyScalar(0.84));
      frondGeos.push(fgCross);

      // Plush snow blanket perched atop the bough (leaving feathery dark-green needle tips peeking below!)
      const snowVariant = sharedAssets.snowVariants[(t * 11 + i + seed) % sharedAssets.snowVariants.length];
      const sScale = boughLen * (0.68 + rand() * 0.16);
      dummy.position.set(
        Math.cos(a) * (startR + boughLen * 0.18),
        tierY + 0.04 * boughLen,
        Math.sin(a) * (startR + boughLen * 0.18)
      );
      dummy.rotation.set(0.10 + (1 - f) * 0.10, yaw + (rand() - 0.5) * 0.12, (rand() - 0.5) * 0.14);
      dummy.scale.set(sScale * 1.04, sScale * (0.86 + rand() * 0.22), sScale * 0.96);
      dummy.updateMatrix();
      snowGeos.push(snowVariant.clone().applyMatrix4(dummy.matrix));

      // Secondary smaller shoulder snow clump on thicker lower/mid boughs for rich hand-piled fullness
      if (f < 0.72 && (i + t) % 2 === 0) {
        const subScale = sScale * (0.62 + rand() * 0.16);
        const sideAng = a + (i % 2 === 0 ? 0.22 : -0.22);
        dummy.position.set(
          Math.cos(sideAng) * (startR + boughLen * 0.34),
          tierY - 0.04 * boughLen,
          Math.sin(sideAng) * (startR + boughLen * 0.34)
        );
        dummy.rotation.set(0.22, Math.atan2(Math.cos(sideAng), Math.sin(sideAng)), (rand() - 0.5) * 0.2);
        dummy.scale.set(subScale, subScale * 0.85, subScale * 0.92);
        dummy.updateMatrix();
        snowGeos.push(
          sharedAssets.snowVariants[(i + seed + 1) % sharedAssets.snowVariants.length]
            .clone()
            .applyMatrix4(dummy.matrix)
        );
      }
    }
  }

  // Feathered spruce treetop spire (clustered upright needle shoots + organic snow crown)
  const topY = height * 0.89;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + rand() * 0.3;
    const yaw = Math.atan2(Math.cos(a), Math.sin(a));
    const shootLen = height * 0.16;
    dummy.position.set(0, topY, 0);
    dummy.rotation.set(-0.95 + rand() * 0.18, yaw, 0);
    dummy.scale.set(shootLen * 0.75, shootLen, shootLen);
    dummy.updateMatrix();
    const fgTop = sharedAssets.frondSub.clone().applyMatrix4(dummy.matrix);
    addVertexTint(fgTop, new THREE.Color(0.85, 0.96, 0.90));
    frondGeos.push(fgTop);
  }

  // Tapered natural snow-dusted spruce spire tip nested cleanly among top needle shoots
  const tipSnowGeo = new THREE.ConeGeometry(baseRadius * 0.13, height * 0.14, 10, 4);
  displaceSnowGeometry(tipSnowGeo, { amount: 0.022, freq: 8.0, seed: seed + 13 });
  tipSnowGeo.translate(0, height * 0.945, 0);
  snowGeos.push(normalizeGeoForMerge(tipSnowGeo));

  const mergedFronds = mergeGeometries(frondGeos, false);
  const frondsMesh = new THREE.Mesh(mergedFronds, mats.pineFrond);
  frondsMesh.castShadow = true;
  frondsMesh.receiveShadow = true;
  tree.add(frondsMesh);

  const mergedSnow = mergeGeometries(snowGeos, false);
  const snowMesh = new THREE.Mesh(mergedSnow, mats.snow);
  snowMesh.castShadow = true;
  snowMesh.receiveShadow = true;
  tree.add(snowMesh);

  return tree;
}

// Graceful organic curved winter deciduous tree with dense 4-level twig crown & light branch snow
function buildBareWinterTree(scale, mats, seed, maxDepth = 4) {
  const rand = createSeededRandom(seed);
  const tree = new THREE.Group();

  const branchGeos = [];
  const snowGeos = [];

  const barkDark = new THREE.Color(0x634b3d);
  const barkMid = new THREE.Color(0xa69b98);
  const twigFrost = new THREE.Color(0xe0ecfc);

  // Subtle roots flaring into the snow around trunk base
  const rootCount = 4;
  for (let r = 0; r < rootCount; r++) {
    const ra = (r / rootCount) * Math.PI * 2 + rand() * 0.6;
    const rLen = (0.28 + rand() * 0.14) * scale;
    const rootCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.14 * scale, 0),
      new THREE.Vector3(Math.cos(ra) * rLen * 0.55, 0.05 * scale, Math.sin(ra) * rLen * 0.55),
      new THREE.Vector3(Math.cos(ra) * rLen, -0.06 * scale, Math.sin(ra) * rLen),
    ]);
    branchGeos.push(
      normalizeGeoForMerge(
        createTaperedCurveBranchGeo(rootCurve, 5, 0.052 * scale, 0.014 * scale, 5, barkDark, barkDark)
      )
    );
  }

  function growBranch(origin, dir, length, radius, depth) {
    const dNorm = dir.clone().normalize();
    // Create a gentle organic S-curve for every branch
    const perpA = new THREE.Vector3(-dNorm.z, 0.2, dNorm.x).normalize();
    const perpB = new THREE.Vector3().crossVectors(dNorm, perpA).normalize();
    const bendA = (rand() - 0.5) * 0.24 * length;
    const bendB = (rand() - 0.5) * 0.22 * length;
    const upLift = depth >= 2 ? 0.14 * length : 0.05 * length;

    const p0 = origin.clone();
    const p1 = origin
      .clone()
      .addScaledVector(dNorm, length * 0.36)
      .addScaledVector(perpA, bendA * 0.65)
      .addScaledVector(perpB, bendB * 0.5);
    const p2 = origin
      .clone()
      .addScaledVector(dNorm, length * 0.72)
      .addScaledVector(perpA, bendA)
      .addScaledVector(perpB, bendB * 0.85)
      .add(new THREE.Vector3(0, upLift * 0.55, 0));
    const p3 = origin
      .clone()
      .addScaledVector(dNorm, length)
      .addScaledVector(perpA, bendA * 0.6)
      .addScaledVector(perpB, bendB * 0.6)
      .add(new THREE.Vector3(0, upLift, 0));

    const curve = new THREE.CatmullRomCurve3([p0, p1, p2, p3]);
    const rEnd = Math.max(0.0055 * scale, radius * (depth === 0 ? 0.62 : 0.58));
    const tubularSegs = depth === 0 ? 8 : depth === 1 ? 6 : 4;
    const radialSegs = depth === 0 ? 7 : depth <= 2 ? 5 : 4;

    const cStart = depth === 0 ? barkDark : depth === 1 ? barkDark : depth === 2 ? barkMid : twigFrost;
    const cEnd = depth === 0 ? barkDark : depth === 1 ? barkMid : twigFrost;

    branchGeos.push(
      normalizeGeoForMerge(
        createTaperedCurveBranchGeo(curve, tubularSegs, radius, rEnd, radialSegs, cStart, cEnd)
      )
    );

    // Delicate snow ribbon settled seamlessly along the upper crest of angled primary/secondary boughs
    if (depth >= 1 && depth <= 2 && Math.abs(dNorm.y) < 0.84 && rand() > 0.25) {
      const snowPts = [0.15, 0.45, 0.75].map((t) => {
        const sp = curve.getPointAt(t);
        sp.y += (radius + (rEnd - radius) * t) * 0.72;
        return sp;
      });
      const snowCurve = new THREE.CatmullRomCurve3(snowPts);
      const sGeo = createTaperedCurveBranchGeo(
        snowCurve,
        5,
        radius * 0.62,
        rEnd * 0.45,
        5,
        new THREE.Color(1, 1, 1),
        new THREE.Color(1, 1, 1)
      );
      snowGeos.push(normalizeGeoForMerge(sGeo));
    }

    if (depth >= maxDepth) return;

    const childCount =
      depth === 0 ? 4 + (rand() > 0.4 ? 1 : 0) :
      depth === 1 ? 3 + (rand() > 0.45 ? 1 : 0) :
      depth === 2 ? 2 + (rand() > 0.35 ? 1 : 0) :
      2;

    const endTangent = curve.getTangentAt(0.95).normalize();
    for (let i = 0; i < childCount; i++) {
      const attachT = depth === 0
        ? 0.58 + (i / childCount) * 0.40
        : 0.48 + (i / Math.max(1, childCount - 1)) * 0.50;
      const childOrigin = curve.getPointAt(Math.min(0.98, attachT));
      const parentR = radius + (rEnd - radius) * attachT;

      const az = (i / childCount) * Math.PI * 2 + depth * 1.35 + (rand() - 0.5) * 0.75;
      const spread = (depth === 0 ? 0.52 : 0.46) + rand() * 0.32;
      const childDir = endTangent
        .clone()
        .multiplyScalar(Math.cos(spread))
        .add(new THREE.Vector3(Math.cos(az) * Math.sin(spread), 0.26 + rand() * 0.25, Math.sin(az) * Math.sin(spread)))
        .normalize();

      const childLen = length * (0.64 + rand() * 0.16) * (1.0 - (1 - attachT) * 0.15);
      growBranch(childOrigin, childDir, childLen, parentR * 0.78, depth + 1);
    }
  }

  // Start trunk with a subtle natural lean
  const initialDir = new THREE.Vector3((rand() - 0.5) * 0.12, 1.0, (rand() - 0.5) * 0.12).normalize();
  growBranch(new THREE.Vector3(0, -0.02, 0), initialDir, 0.92 * scale, 0.072 * scale, 0);

  const mergedBranches = mergeGeometries(branchGeos, false);
  const branchMesh = new THREE.Mesh(mergedBranches, mats.bark);
  branchMesh.castShadow = true;
  branchMesh.receiveShadow = true;
  tree.add(branchMesh);

  if (snowGeos.length > 0) {
    // Strip vertex color attribute before merging snow if present so it matches snow shader cleanly
    snowGeos.forEach((g) => {
      if (g.attributes.color) g.deleteAttribute('color');
    });
    const mergedSnow = mergeGeometries(snowGeos, false);
    const snowMesh = new THREE.Mesh(mergedSnow, mats.snow);
    snowMesh.receiveShadow = true;
    tree.add(snowMesh);
  }

  return tree;
}

// Detailed snowy evergreen shrub with feathered conifer sprigs peeking out from under plush sculpted snow caps
function buildSnowBush(radius, mats, seed, sharedAssets) {
  const rand = createSeededRandom(seed);
  const bush = new THREE.Group();

  const frondGeos = [];
  const snowGeos = [];
  const dummy = new THREE.Object3D();
  const tint = new THREE.Color();

  // Dark inner evergreen heart so bush has rich shadow depth
  const core = new THREE.Mesh(
    new THREE.SphereGeometry(radius * 0.62, 8, 6),
    mats.pineCore
  );
  core.position.y = radius * 0.34;
  core.scale.set(1.05, 0.68, 1.05);
  bush.add(core);

  // Ring of feathery evergreen needle sprigs radiating outward
  const sprigCount = 14;
  for (let i = 0; i < sprigCount; i++) {
    const a = (i / sprigCount) * Math.PI * 2 + (rand() - 0.5) * 0.3;
    const yaw = Math.atan2(Math.cos(a), Math.sin(a));
    const len = radius * (0.78 + rand() * 0.34);
    const shade = 0.65 + rand() * 0.25;
    tint.setRGB(shade * 0.86, shade, shade * 0.93);

    dummy.position.set(Math.cos(a) * radius * 0.14, radius * (0.20 + rand() * 0.22), Math.sin(a) * radius * 0.14);
    dummy.rotation.set(0.10 + (rand() - 0.5) * 0.35, yaw, (rand() - 0.5) * 0.55);
    dummy.scale.set(len * 0.85, len, len);
    dummy.updateMatrix();
    const fg = sharedAssets.frondSub.clone().applyMatrix4(dummy.matrix);
    addVertexTint(fg, tint);
    frondGeos.push(fg);
  }

  // Organic layered snow pillows mounded over the evergreen shrub
  const puffs = 5;
  for (let i = 0; i < puffs; i++) {
    const a = (i / puffs) * Math.PI * 2 + rand() * 0.5;
    const d = i === 0 ? 0 : radius * (0.36 + rand() * 0.24);
    const r = radius * (i === 0 ? 0.72 : 0.48 + rand() * 0.20);

    const capGeo = new THREE.SphereGeometry(1, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.68);
    displaceSnowGeometry(capGeo, { amount: 0.16, freq: 3.4, seed: seed + i * 3 });
    dummy.position.set(Math.cos(a) * d, r * 0.68, Math.sin(a) * d);
    dummy.rotation.set((rand() - 0.5) * 0.2, rand() * Math.PI * 2, (rand() - 0.5) * 0.2);
    dummy.scale.set(r * 0.98, r * 0.56, r * 0.98);
    dummy.updateMatrix();
    snowGeos.push(normalizeGeoForMerge(capGeo).applyMatrix4(dummy.matrix));
  }

  const frondsMesh = new THREE.Mesh(mergeGeometries(frondGeos, false), mats.pineFrond);
  frondsMesh.castShadow = true;
  frondsMesh.receiveShadow = true;
  bush.add(frondsMesh);

  const snowMesh = new THREE.Mesh(mergeGeometries(snowGeos, false), mats.snow);
  snowMesh.castShadow = true;
  snowMesh.receiveShadow = true;
  bush.add(snowMesh);

  return bush;
}

export function createFoliage(textures) {
  const group = new THREE.Group();
  group.name = 'WinterFoliage';
  const mats = createMaterials(textures);

  const sharedAssets = {
    frondMain: normalizeGeoForMerge(createCurvedFrondGeo(1.0, 1.0, 0.24, 0.11)),
    frondSub: normalizeGeoForMerge(createCurvedFrondGeo(0.92, 1.0, 0.20, 0.08)),
    snowVariants: [
      normalizeGeoForMerge(createOrganicBoughSnowGeo(1.1)),
      normalizeGeoForMerge(createOrganicBoughSnowGeo(2.7)),
      normalizeGeoForMerge(createOrganicBoughSnowGeo(4.3)),
    ],
  };

  const pineSpecs = [
    // Front-left corner cluster
    { x: -5.45, z: 4.55, h: 3.50, r: 1.32, seed: 101 },
    { x: -4.10, z: 5.25, h: 2.18, r: 0.88, seed: 102 },
    { x: -3.20, z: 6.15, h: 1.58, r: 0.68, seed: 103 },

    // Front-right cluster
    { x: 5.65, z: 3.35, h: 3.40, r: 1.28, seed: 201 },
    { x: 4.65, z: 4.85, h: 2.28, r: 0.90, seed: 202 },
    { x: 6.75, z: 2.30, h: 1.50, r: 0.66, seed: 203 },

    // Back-left forest ridge behind diner
    { x: -6.35, z: -2.65, h: 2.70, r: 1.05, seed: 301 },
    { x: -5.70, z: -5.10, h: 3.10, r: 1.18, seed: 302 },
    { x: -4.15, z: -6.35, h: 3.60, r: 1.32, seed: 303 },
    { x: -2.45, z: -6.20, h: 1.98, r: 0.80, seed: 304 },

    // Back-right tall spruce cluster behind HVAC/chimney
    { x: 4.95, z: -5.75, h: 3.80, r: 1.40, seed: 401 },
    { x: 3.55, z: -6.45, h: 2.12, r: 0.85, seed: 402 },
    { x: 6.45, z: -4.15, h: 2.60, r: 1.02, seed: 403 },
    { x: 6.45, z: -1.85, h: 1.72, r: 0.72, seed: 404 },
  ];

  for (const p of pineSpecs) {
    const pine = buildSnowPine(p.h, p.r, mats, p.seed, sharedAssets);
    const y = getSnowHeight(p.x, p.z) - 0.08;
    pine.position.set(p.x, y, p.z);
    pine.rotation.y = (p.seed * 1.37) % (Math.PI * 2);
    group.add(pine);
  }

  // Two sculpted high-detail frosted winter deciduous trees
  const leftBare = buildBareWinterTree(1.24, mats, 501, 4);
  leftBare.position.set(-6.15, getSnowHeight(-6.15, 0.85) - 0.05, 0.85);
  leftBare.rotation.y = 0.65;
  group.add(leftBare);

  const rightBare = buildBareWinterTree(0.84, mats, 502, 3);
  rightBare.position.set(3.25, getSnowHeight(3.25, 4.75) - 0.05, 4.75);
  rightBare.rotation.y = 2.15;
  group.add(rightBare);

  // Feathered snowy evergreen shrubs around diner & pine clusters
  const bushSpecs = [
    { x: -1.78, z: 1.18, r: 0.44, seed: 601 },
    { x: -2.45, z: 1.12, r: 0.30, seed: 602 },
    { x: -4.45, z: 1.05, r: 0.42, seed: 603 },
    { x: 1.18, z: 1.24, r: 0.46, seed: 604 },
    { x: 2.95, z: 1.28, r: 0.34, seed: 605 },
    { x: 4.55, z: 0.55, r: 0.44, seed: 606 },
    { x: 4.65, z: -1.15, r: 0.38, seed: 607 },
    { x: -5.35, z: -0.25, r: 0.45, seed: 608 },
    { x: -6.85, z: 1.75, r: 0.30, seed: 609 },
    { x: -4.70, z: 6.20, r: 0.42, seed: 610 },
    { x: -6.25, z: 5.55, r: 0.36, seed: 611 },
    { x: 3.70, z: 5.50, r: 0.40, seed: 612 },
    { x: 6.45, z: 4.25, r: 0.34, seed: 613 },
    { x: 2.85, z: -5.65, r: 0.44, seed: 614 },
  ];

  for (const b of bushSpecs) {
    const bush = buildSnowBush(b.r, mats, b.seed, sharedAssets);
    bush.position.set(b.x, getSnowHeight(b.x, b.z) - 0.06, b.z);
    group.add(bush);
  }

  return group;
}
