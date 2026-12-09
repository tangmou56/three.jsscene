import * as THREE from 'three';
import {
  enableShadows,
  createDetailedWindow,
  createStorefront,
  createStripedAwning,
  createOrnateCornice,
  createCornerQuoins,
  createSideWallArchitecture,
  createFireEscape,
  createHvacUnit,
  createChimney,
  createSnowyRoofDeck,
} from './geometry-helpers.js';
import {
  fbm2D,
  createSnowLedge,
  createSnowCap,
  createIcicleRow,
} from './snow-details.js';
import { createUniqueFacadeMaterial } from './textures.js';

/**
 * Helper: builds a hollow ground-floor building shell facing +X,
 * using SEPARATE 100% unique non-repeating materials for the front (+X) facade
 * and the exposed side (+Z) wall so ZERO wall textures ever repeat!
 */
function createUniqueShellX({ depthX, heightY, widthZ, shopH, frontMat, sideMat, fallbackMat, mats }) {
  const g = new THREE.Group();
  const recessD = 1.45;
  const pierW = 0.28;

  // BoxGeometry face order: [+X (front), -X (back), +Y (top), -Y (bot), +Z (exposed side), -Z (far side)]
  const upperMats = [frontMat, fallbackMat, fallbackMat, fallbackMat, sideMat, fallbackMat];
  const upperH = heightY - shopH;
  const upper = new THREE.Mesh(new THREE.BoxGeometry(depthX, upperH, widthZ), upperMats);
  upper.position.set(0, shopH + upperH / 2, 0);
  g.add(upper);

  const rearD = depthX - recessD;
  const rearMats = [fallbackMat, fallbackMat, fallbackMat, fallbackMat, sideMat, fallbackMat];
  const rear = new THREE.Mesh(new THREE.BoxGeometry(rearD, shopH, widthZ), rearMats);
  rear.position.set(-recessD / 2, shopH / 2, 0);
  g.add(rear);

  for (const sz of [-1, 1]) {
    const pier = new THREE.Mesh(new THREE.BoxGeometry(recessD, shopH, pierW), sz > 0 ? sideMat : fallbackMat);
    pier.position.set(depthX / 2 - recessD / 2, shopH / 2, sz * (widthZ / 2 - pierW / 2));
    g.add(pier);
  }

  // Dark stone foundation plinth around side/back
  const plinthRear = new THREE.Mesh(new THREE.BoxGeometry(rearD + 0.08, 0.42, widthZ + 0.08), mats.stoneDark);
  plinthRear.position.set(-recessD / 2, 0.21, 0);
  g.add(plinthRear);

  return g;
}

/**
 * Same unique non-repeating shell, front facade facing +Z, exposed right side facing +X.
 */
function createUniqueShellZ({ widthX, heightY, depthZ, shopH, frontMat, sideMat, fallbackMat, mats }) {
  const g = new THREE.Group();
  const recessD = 1.42;
  const pierW = 0.24;

  // [+X (exposed right side), -X, +Y, -Y, +Z (front facade), -Z]
  const upperMats = [sideMat, fallbackMat, fallbackMat, fallbackMat, frontMat, fallbackMat];
  const upperH = heightY - shopH;
  const upper = new THREE.Mesh(new THREE.BoxGeometry(widthX, upperH, depthZ), upperMats);
  upper.position.set(0, shopH + upperH / 2, 0);
  g.add(upper);

  const rearD = depthZ - recessD;
  const rearMats = [sideMat, fallbackMat, fallbackMat, fallbackMat, fallbackMat, fallbackMat];
  const rear = new THREE.Mesh(new THREE.BoxGeometry(widthX, shopH, rearD), rearMats);
  rear.position.set(0, shopH / 2, -recessD / 2);
  g.add(rear);

  for (const sx of [-1, 1]) {
    const pier = new THREE.Mesh(new THREE.BoxGeometry(pierW, shopH, recessD), sx > 0 ? sideMat : fallbackMat);
    pier.position.set(sx * (widthX / 2 - pierW / 2), shopH / 2, depthZ / 2 - recessD / 2);
    g.add(pier);
  }

  const plinthRear = new THREE.Mesh(new THREE.BoxGeometry(widthX + 0.08, 0.42, rearD + 0.08), mats.stoneDark);
  plinthRear.position.set(0, 0.21, -recessD / 2);
  g.add(plinthRear);

  return g;
}

/**
 * Custom sculpted uneven snow cap for the conical wooden water tower roof
 */
function createWaterTowerRoofSnow(radius, height, mats) {
  const geo = new THREE.ConeGeometry(radius + 0.04, height, 28, 10, false);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  const colors = new Float32Array(pos.count * 3);
  const cEdge = new THREE.Color(0x9fb4cc);
  const cCrest = new THREE.Color(0xedf4ff);
  const tmp = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    const tUp = (y + height / 2) / height;
    const n = fbm2D(x * 2.1 + 7.3, z * 2.1 - 4.1, 911, 3);
    const windward = 0.5 + 0.5 * ((x + z) / (radius * 1.414 + 0.01));
    const lift = (0.03 + n * 0.065) * (0.65 + windward * 0.55) * (0.4 + tUp * 0.6);

    if (tUp < 0.08) {
      const lip = 0.94 + n * 0.12;
      x *= lip;
      z *= lip;
      y += (n - 0.35) * 0.08;
    } else {
      y += lift;
      x *= 1 + lift * 0.12;
      z *= 1 + lift * 0.12;
    }

    pos.setXYZ(i, x, y, z);
    uv.setXY(i, x * 0.8, z * 0.8);

    tmp.copy(cEdge).lerp(cCrest, THREE.MathUtils.clamp(0.3 + tUp * 0.5 + n * 0.3, 0, 1));
    colors[i * 3] = tmp.r;
    colors[i * 3 + 1] = tmp.g;
    colors[i * 3 + 2] = tmp.b;
  }

  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, mats.snowVertex);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/**
 * Iconic NYC Wooden Rooftop Water Tower
 */
function createWaterTower(mats) {
  const g = new THREE.Group();

  const legH = 1.65;
  const spreadBot = 0.96;
  const spreadTop = 0.72;
  const corners = [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ];

  const legMat = mats.ironBlack;
  for (const [cx, cz] of corners) {
    const pBot = new THREE.Vector3(cx * spreadBot, 0, cz * spreadBot);
    const pTop = new THREE.Vector3(cx * spreadTop, legH, cz * spreadTop);
    const dir = new THREE.Vector3().subVectors(pTop, pBot);
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.11, dir.length(), 0.11), legMat);
    leg.position.copy(pBot).addScaledVector(dir, 0.5);
    leg.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
    g.add(leg);

    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.08, 0.24), legMat);
    foot.position.set(pBot.x, 0.04, pBot.z);
    g.add(foot);

    const footSnow = createSnowCap({ rx: 0.24, ry: 0.075, rz: 0.24, mats, seed: 920 + cx * 3 + cz });
    footSnow.position.set(pBot.x, 0.04, pBot.z);
    g.add(footSnow);
  }

  for (let i = 0; i < 4; i++) {
    const [ax, az] = corners[i];
    const [bx, bz] = corners[(i + 1) % 4];
    const pA0 = new THREE.Vector3(ax * spreadBot, 0.28, az * spreadBot);
    const pB0 = new THREE.Vector3(bx * spreadBot, 0.28, bz * spreadBot);
    const pA1 = new THREE.Vector3(ax * spreadTop, legH - 0.06, az * spreadTop);
    const pB1 = new THREE.Vector3(bx * spreadTop, legH - 0.06, bz * spreadTop);

    const addBeam = (p1, p2, thick = 0.06) => {
      const d = new THREE.Vector3().subVectors(p2, p1);
      const beam = new THREE.Mesh(new THREE.BoxGeometry(thick, d.length(), thick), legMat);
      beam.position.copy(p1).addScaledVector(d, 0.5);
      beam.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
      g.add(beam);
    };

    addBeam(pA0, pB0, 0.07);
    addBeam(pA1, pB1, 0.08);
    addBeam(pA0, pB1, 0.042);
    addBeam(pB0, pA1, 0.042);
  }

  const riser = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, legH + 0.1, 10), mats.ironRust);
  riser.position.y = legH / 2;
  g.add(riser);

  const deck = new THREE.Mesh(new THREE.CylinderGeometry(1.16, 1.16, 0.12, 16), mats.woodDark);
  deck.position.y = legH + 0.06;
  g.add(deck);

  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.2;
    const dSnow = createSnowCap({ rx: 0.22, ry: 0.045, rz: 0.14, mats, seed: 930 + i });
    dSnow.position.set(Math.cos(a) * 1.07, legH + 0.115, Math.sin(a) * 1.07);
    dSnow.rotation.y = -a + Math.PI / 2;
    g.add(dSnow);
  }

  const barrelH = 1.62;
  const barrelR = 1.02;
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(barrelR, barrelR * 1.02, barrelH, 20), mats.woodDark);
  barrel.position.y = legH + 0.12 + barrelH / 2;
  g.add(barrel);

  for (const hh of [0.22, 0.52, 0.85, 1.18, 1.48]) {
    const hoop = new THREE.Mesh(new THREE.TorusGeometry(barrelR + 0.025, 0.024, 6, 24), mats.ironBlack);
    hoop.rotation.x = Math.PI / 2;
    hoop.position.y = legH + 0.12 + hh;
    g.add(hoop);
  }

  const roofH = 0.72;
  const roofY = legH + 0.12 + barrelH;
  const roof = new THREE.Mesh(new THREE.ConeGeometry(barrelR + 0.22, roofH, 20), mats.stoneDark);
  roof.position.y = roofY + roofH / 2;
  g.add(roof);

  const roofSnow = createWaterTowerRoofSnow(barrelR + 0.22, roofH, mats);
  roofSnow.position.y = roofY + roofH / 2 + 0.02;
  g.add(roofSnow);

  const finial = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.06, 0.26, 8), mats.ironBlack);
  finial.position.y = roofY + roofH + 0.13;
  g.add(finial);

  const lad = new THREE.Group();
  const ladH = legH + barrelH;
  for (const dx of [-0.14, 0.14]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.026, ladH, 0.026), mats.ironBlack);
    rail.position.set(dx, ladH / 2, barrelR + 0.12);
    lad.add(rail);
  }
  for (let r = 0; r < 11; r++) {
    const rung = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.02, 0.02), mats.ironBlack);
    rung.position.set(0, 0.25 + r * 0.29, barrelR + 0.12);
    lad.add(rung);
  }
  lad.rotation.y = Math.PI * 0.35;
  g.add(lad);

  return enableShadows(g);
}

/**
 * Left Row — Building 1 (Front-Left, 2-Story Deep Red Brick Corner Shop)
 * Unique non-repeating front & exposed side masonry textures + corner quoins + side pilasters,
 * cast-iron star anchors, rainwater downspout & ornate multi-tier roofline cornice!
 */
export function buildLeftBuilding1(mats, groundY = 0.2) {
  const g = new THREE.Group();
  const depthX = 5.2;
  const widthZ = 7.6;
  const heightY = 6.55;
  const shopH = 3.1;

  const palette = ['#602920', '#4f2119', '#6c3226', '#431b15', '#642e24'];

  const frontMat = createUniqueFacadeMaterial({
    widthM: widthZ,
    heightM: heightY - shopH,
    seed: 1101,
    baseColors: palette,
    windowZones: [
      { u: 0.21, vBottom: 0.2, wU: 0.15 },
      { u: 0.5, vBottom: 0.2, wU: 0.15 },
      { u: 0.79, vBottom: 0.2, wU: 0.15 },
    ],
  });

  const sideMat = createUniqueFacadeMaterial({
    widthM: depthX,
    heightM: heightY,
    seed: 1109,
    baseColors: palette,
    hasPatchwork: true,
    grimeStrength: 0.48,
  });

  g.add(
    createUniqueShellX({
      depthX,
      heightY,
      widthZ,
      shopH,
      frontMat,
      sideMat,
      fallbackMat: mats.brickDeep,
      mats,
    })
  );

  // Rich side-wall masonry detailing on Building 1's exposed +Z brick facade!
  const sideWall = createSideWallArchitecture({
    width: depthX,
    height: heightY,
    brickMat: mats.brickDeep,
    mats,
    seed: 1121,
    withDownspout: true,
    downspoutSide: -1,
  });
  sideWall.position.set(0, 0, widthZ / 2);
  g.add(sideWall);

  // 3D alternating corner quoins on the prominent front-left (+X, +Z) street corner!
  const quoins = createCornerQuoins(heightY - 0.55, mats.brickRed, mats, shopH + 0.15);
  quoins.position.set(depthX / 2 - 0.2, 0, widthZ / 2 - 0.2);
  g.add(quoins);

  // Front facade (+X face)
  const front = new THREE.Group();
  front.position.set(depthX / 2, 0, 0);
  front.rotation.y = Math.PI / 2;

  front.add(
    createStorefront({
      width: widthZ - 0.52,
      height: shopH,
      doorOffset: 0.1,
      doorWidth: 1.18,
      frameMat: mats.storefrontWood,
      mats,
      seed: 11,
    })
  );

  const awning = createStripedAwning(widthZ - 0.48, 1.25, 0.72, mats, 12);
  awning.position.set(0, 3.16, 0.08);
  front.add(awning);

  const belt = new THREE.Mesh(new THREE.BoxGeometry(widthZ + 0.12, 0.18, 0.22), mats.stoneTrim);
  belt.position.set(0, 3.35, 0.08);
  front.add(belt);

  const beltSnow = createSnowLedge({
    length: widthZ,
    width: 0.17,
    thickness: 0.055,
    mats,
    seed: 115,
    overhang: 0.02,
  });
  beltSnow.position.set(0, 3.44, 0.1);
  front.add(beltSnow);

  // 3 uniquely damaged 2nd-floor windows (distinct archetypes 0, 2, 5!)
  [
    { wx: -2.2, seed: 201, arch: 0 },
    { wx: 0, seed: 202, arch: 2 },
    { wx: 2.2, seed: 203, arch: 5 },
  ].forEach(({ wx, seed, arch }) => {
    const win = createDetailedWindow({ w: 1.14, h: 1.92, mats, seed, archetype: arch });
    win.position.set(wx, 4.78, 0.02);
    front.add(win);
  });

  // Ornate multi-tier entablature cornice with dentils, frieze panels, brackets & icicles!
  const cornice = createOrnateCornice(widthZ + 0.06, 0.44, mats, { withSnow: true, seed: 15 });
  cornice.position.set(0, heightY - 0.22, 0.04);
  front.add(cornice);

  g.add(front);

  g.add(createSnowyRoofDeck(depthX, widthZ, heightY, mats.brickDeep, mats, 14, 0.5));

  const hvac = createHvacUnit(1.5, 1.0, 1.32, mats, 16);
  hvac.position.set(-0.35, heightY + 0.06, -0.5);
  g.add(hvac);

  const vent1 = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.85, 8), mats.metalGrey);
  vent1.position.set(0.95, heightY + 0.45, 1.8);
  const vent2 = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.55, 8), mats.ironBlack);
  vent2.position.set(-1.2, heightY + 0.3, 2.2);
  g.add(vent1, vent2);

  const ch1 = createChimney(0.75, 0.85, 0.72, mats.brickDeep, mats, 17);
  ch1.position.set(-1.85, heightY + 0.05, 2.95);
  const ch2 = createChimney(0.7, 0.72, 0.7, mats.brickDeep, mats, 18);
  ch2.position.set(-1.65, heightY + 0.05, -2.55);
  g.add(ch1, ch2);

  g.position.set(-8.4, groundY, 7.6);
  return enableShadows(g);
}

/**
 * Left Row — Building 2 (Center-Left, Tall 3-Story Red Brick Tenement + Fire Escape + Water Tower)
 * Unique non-repeating facade textures, 6 distinct broken window states, exposed upper side masonry,
 * and deep ornate classical entablature cornice!
 */
export function buildLeftBuilding2(mats, groundY = 0.2) {
  const g = new THREE.Group();
  const depthX = 5.2;
  const widthZ = 8.2;
  const heightY = 10.15;
  const shopH = 3.35;

  const palette = ['#6a2f24', '#58251d', '#77392c', '#4a201a', '#6e362b'];

  const frontMat = createUniqueFacadeMaterial({
    widthM: widthZ,
    heightM: heightY - shopH,
    seed: 2201,
    baseColors: palette,
    windowZones: [
      { u: 0.2, vBottom: 0.14, wU: 0.14 },
      { u: 0.5, vBottom: 0.14, wU: 0.14 },
      { u: 0.8, vBottom: 0.14, wU: 0.14 },
      { u: 0.2, vBottom: 0.58, wU: 0.14 },
      { u: 0.5, vBottom: 0.58, wU: 0.14 },
      { u: 0.8, vBottom: 0.58, wU: 0.14 },
    ],
  });

  const sideMat = createUniqueFacadeMaterial({
    widthM: depthX,
    heightM: heightY,
    seed: 2209,
    baseColors: palette,
    hasPatchwork: true,
    grimeStrength: 0.45,
  });

  g.add(
    createUniqueShellX({
      depthX,
      heightY,
      widthZ,
      shopH,
      frontMat,
      sideMat,
      fallbackMat: mats.brickRed,
      mats,
    })
  );

  // Exposed upper +Z side wall rising above Building 1 gets stepped brick frieze, star anchors & side snow!
  const upperSide = createSideWallArchitecture({
    width: depthX,
    height: heightY,
    brickMat: mats.brickRed,
    mats,
    seed: 2221,
    withDownspout: false,
  });
  upperSide.position.set(0, 0, widthZ / 2);
  g.add(upperSide);

  const front = new THREE.Group();
  front.position.set(depthX / 2, 0, 0);
  front.rotation.y = Math.PI / 2;

  front.add(
    createStorefront({
      width: widthZ - 0.52,
      height: shopH,
      doorOffset: 2.35,
      doorWidth: 1.15,
      frameMat: mats.storefrontWood,
      mats,
      seed: 31,
    })
  );

  // Heavy moulded storefront entablature beam with brackets & snow
  const shopLintel = new THREE.Mesh(new THREE.BoxGeometry(widthZ + 0.16, 0.3, 0.36), mats.stoneDark);
  shopLintel.position.set(0, 3.45, 0.14);
  front.add(shopLintel);

  for (const bx of [-widthZ / 2 + 0.2, -1.6, 1.6, widthZ / 2 - 0.2]) {
    const br = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.26, 0.28), mats.stoneTrim);
    br.position.set(bx, 3.24, 0.14);
    front.add(br);
  }

  const lintelSnow = createSnowLedge({
    length: widthZ + 0.1,
    width: 0.32,
    thickness: 0.095,
    mats,
    seed: 32,
    overhang: 0.04,
    cornerPile: 0.15,
  });
  lintelSnow.position.set(0, 3.605, 0.16);
  front.add(lintelSnow);

  const shopIcicles = createIcicleRow({ length: widthZ * 0.85, count: 14, maxLen: 0.24, mats, seed: 33 });
  shopIcicles.position.set(0, 3.31, 0.3);
  front.add(shopIcicles);

  // 6 completely unique broken windows across 2nd & 3rd floors (all 6 breakage archetypes!)
  const winSpecs = [
    { wx: -2.45, fy: 5.25, seed: 401, arch: 1 },
    { wx: 0, fy: 5.25, seed: 402, arch: 4 },
    { wx: 2.45, fy: 5.25, seed: 403, arch: 0 },
    { wx: -2.45, fy: 8.25, seed: 404, arch: 3 },
    { wx: 0, fy: 8.25, seed: 405, arch: 2 },
    { wx: 2.45, fy: 8.25, seed: 406, arch: 5 },
  ];
  winSpecs.forEach(({ wx, fy, seed, arch }) => {
    const win = createDetailedWindow({ w: 1.15, h: 1.98, mats, seed, archetype: arch });
    win.position.set(wx, fy, 0.02);
    front.add(win);
  });

  // Subtle horizontal brick/stone stringcourse between 2nd and 3rd floor
  const midBelt = new THREE.Mesh(new THREE.BoxGeometry(widthZ + 0.1, 0.13, 0.16), mats.stoneTrim);
  midBelt.position.set(0, 6.72, 0.06);
  front.add(midBelt);

  const fireEscape = createFireEscape({
    width: 3.65,
    depth: 1.02,
    floorHeight: 3.0,
    levels: 2,
    mats,
    seed: 211,
  });
  fireEscape.position.set(0.95, 4.2, 0.04);
  front.add(fireEscape);

  // Deep ornate Italianate roofline cornice with dentils, frieze panels & heavy brackets!
  const cornice = createOrnateCornice(widthZ + 0.08, 0.5, mats, { withSnow: true, seed: 35 });
  cornice.position.set(0, heightY - 0.22, 0.04);
  front.add(cornice);

  g.add(front);

  g.add(createSnowyRoofDeck(depthX, widthZ, heightY, mats.brickRed, mats, 36, 0.56));

  const waterTower = createWaterTower(mats);
  waterTower.position.set(-0.2, heightY + 0.05, 0.55);
  g.add(waterTower);

  const tallChimney = createChimney(0.85, 2.15, 0.85, mats.brickRed, mats, 37);
  tallChimney.position.set(-1.35, heightY + 0.05, 3.25);
  g.add(tallChimney);

  const box1 = createHvacUnit(1.1, 0.68, 0.95, mats, 38);
  box1.position.set(0.9, heightY + 0.05, 2.45);
  const box2 = createHvacUnit(1.45, 0.78, 1.2, mats, 39);
  box2.position.set(-0.6, heightY + 0.05, -2.55);
  g.add(box1, box2);

  for (const [vx, vz, vh] of [
    [1.2, -1.2, 0.65],
    [-1.7, 1.4, 0.55],
    [1.5, 0.4, 0.5],
  ]) {
    const v = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, vh, 8), mats.metalGrey);
    v.position.set(vx, heightY + vh / 2, vz);
    g.add(v);
  }

  g.position.set(-8.4, groundY, -0.3);
  return enableShadows(g);
}

/**
 * Left Row — Building 3 (Far-Left / Top-Right, 3-Story Tan/Ochre Brownstone)
 * Unique non-repeating tan masonry texture, 6 unique arched broken windows, ornate cornice & downspout!
 */
export function buildLeftBuilding3(mats, groundY = 0.2) {
  const g = new THREE.Group();
  const depthX = 5.2;
  const widthZ = 7.2;
  const heightY = 9.55;
  const shopH = 3.15;

  const palette = ['#7e6952', '#6e5945', '#8a745d', '#614f3d', '#76614c'];

  const frontMat = createUniqueFacadeMaterial({
    widthM: widthZ,
    heightM: heightY - shopH,
    seed: 3301,
    baseColors: palette,
    mortarColor: '#2a241e',
    windowZones: [
      { u: 0.2, vBottom: 0.14, wU: 0.14 },
      { u: 0.5, vBottom: 0.14, wU: 0.14 },
      { u: 0.8, vBottom: 0.14, wU: 0.14 },
      { u: 0.2, vBottom: 0.56, wU: 0.14 },
      { u: 0.5, vBottom: 0.56, wU: 0.14 },
      { u: 0.8, vBottom: 0.56, wU: 0.14 },
    ],
  });

  const sideMat = createUniqueFacadeMaterial({
    widthM: depthX,
    heightM: heightY,
    seed: 3309,
    baseColors: palette,
    mortarColor: '#2a241e',
    hasPatchwork: true,
  });

  g.add(
    createUniqueShellX({
      depthX,
      heightY,
      widthZ,
      shopH,
      frontMat,
      sideMat,
      fallbackMat: mats.brickTan,
      mats,
    })
  );

  const front = new THREE.Group();
  front.position.set(depthX / 2, 0, 0);
  front.rotation.y = Math.PI / 2;

  front.add(
    createStorefront({
      width: widthZ - 0.52,
      height: shopH,
      doorOffset: -2.05,
      doorWidth: 1.05,
      frameMat: mats.storefrontGreen,
      mats,
      seed: 51,
    })
  );

  const awning = createStripedAwning(widthZ - 2.15, 1.2, 0.68, mats, 52);
  awning.position.set(0.72, 3.18, 0.08);
  front.add(awning);

  // Horizontal carved limestone stringcourse between 2nd and 3rd floor
  const midBelt = new THREE.Mesh(new THREE.BoxGeometry(widthZ + 0.1, 0.14, 0.18), mats.stoneTrim);
  midBelt.position.set(0, 6.32, 0.07);
  front.add(midBelt);

  // 6 unique arched brownstone windows with distinct breakage archetypes!
  const winSpecs = [
    { wx: -2.15, fy: 4.95, seed: 601, arch: 2 },
    { wx: 0, fy: 4.95, seed: 602, arch: 5 },
    { wx: 2.15, fy: 4.95, seed: 603, arch: 1 },
    { wx: -2.15, fy: 7.75, seed: 604, arch: 0 },
    { wx: 0, fy: 7.75, seed: 605, arch: 3 },
    { wx: 2.15, fy: 7.75, seed: 606, arch: 4 },
  ];
  winSpecs.forEach(({ wx, fy, seed, arch }) => {
    const win = createDetailedWindow({
      w: 1.05,
      h: 1.85,
      arched: true,
      mats,
      seed,
      archetype: arch,
    });
    win.position.set(wx, fy, 0.02);
    front.add(win);
  });

  const fireEscape = createFireEscape({
    width: 3.3,
    depth: 0.96,
    floorHeight: 2.8,
    levels: 2,
    mats,
    seed: 311,
  });
  fireEscape.position.set(1.0, 3.95, 0.04);
  front.add(fireEscape);

  const cornice = createOrnateCornice(widthZ + 0.08, 0.48, mats, { withSnow: true, seed: 55 });
  cornice.position.set(0, heightY - 0.22, 0.04);
  front.add(cornice);

  g.add(front);

  g.add(createSnowyRoofDeck(depthX, widthZ, heightY, mats.brickTan, mats, 56, 0.5));

  const hvac = createHvacUnit(1.25, 0.72, 1.05, mats, 57);
  hvac.position.set(0.3, heightY + 0.05, 1.25);
  g.add(hvac);

  const ch = createChimney(0.78, 1.1, 0.78, mats.brickTan, mats, 58);
  ch.position.set(-1.3, heightY + 0.05, -2.1);
  g.add(ch);

  g.position.set(-8.4, groundY, -8.0);
  return enableShadows(g);
}

/**
 * Right Side Building (1-Story Stoop Wing + 2-Story Red Brick Corner Shop)
 * Unique non-repeating front & large exposed right side masonry textures + pilasters,
 * belt course, corbelled brick roofline frieze, cast-iron star anchors, rainwater downspout,
 * corner quoins, and ornate multi-tier front cornice!
 */
export function buildRightBuilding(mats, groundY = 0.2) {
  const g = new THREE.Group();

  // ---- 1. One-Story Stoop Entrance Wing ----
  const wingW = 2.35;
  const wingD = 5.4;
  const wingH = 3.72;
  const wingX = 4.65 + wingW / 2;
  const frontZ = 1.05;
  const wingZ = frontZ - wingD / 2;

  const wingFrontMat = createUniqueFacadeMaterial({
    widthM: wingW,
    heightM: wingH,
    seed: 4401,
    baseColors: ['#5f2920', '#4f2018', '#6b3226', '#441b15', '#632e24'],
  });
  const wingBody = new THREE.Mesh(new THREE.BoxGeometry(wingW, wingH, wingD), [
    mats.brickDeep,
    mats.brickDeep,
    mats.brickDeep,
    mats.brickDeep,
    wingFrontMat,
    mats.brickDeep,
  ]);
  wingBody.position.set(wingX, wingH / 2, wingZ);
  g.add(wingBody);

  // Small ornate cornice molding along the 1-story wing roofline!
  const wingCornice = createOrnateCornice(wingW + 0.06, 0.28, mats, { withSnow: true, seed: 4411 });
  wingCornice.position.set(wingX, wingH - 0.14, frontZ + 0.03);
  g.add(wingCornice);

  const wingRoof = createSnowyRoofDeck(wingW, wingD, wingH, mats.brickDeep, mats, 71, 0.42);
  wingRoof.position.set(wingX, 0, wingZ);
  g.add(wingRoof);

  const doorCX = wingX - 0.32;
  const surroundL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 2.75, 0.28), mats.stoneTrim);
  surroundL.position.set(doorCX - 0.62, 1.92, frontZ + 0.06);
  const surroundR = surroundL.clone();
  surroundR.position.x = doorCX + 0.62;
  const surroundTop = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.34, 0.34), mats.stoneTrim);
  surroundTop.position.set(doorCX, 3.24, frontZ + 0.08);
  g.add(surroundL, surroundR, surroundTop);

  const doorSnow = createSnowLedge({
    length: 1.54,
    width: 0.32,
    thickness: 0.085,
    mats,
    seed: 711,
    overhang: 0.035,
  });
  doorSnow.position.set(doorCX, 3.42, frontZ + 0.1);
  g.add(doorSnow);

  const doorBacking = new THREE.Mesh(new THREE.BoxGeometry(1.04, 2.4, 0.06), mats.woodDark);
  doorBacking.position.set(doorCX, 1.88, frontZ + 0.03);
  g.add(doorBacking);

  for (const py of [1.28, 2.12]) {
    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.68, 0.04), mats.woodCrate);
    panel.position.set(doorCX, py, frontZ + 0.065);
    g.add(panel);
  }
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), mats.chrome);
  knob.position.set(doorCX + 0.36, 1.72, frontZ + 0.09);
  g.add(knob);

  const sideWin = createDetailedWindow({ w: 0.66, h: 1.48, mats, seed: 707, archetype: 3 });
  sideWin.position.set(wingX + 0.72, 1.95, frontZ + 0.02);
  g.add(sideWin);

  // Concrete entrance stoop (4 steps) with sculpted corner-drifted tread snow
  const stoopG = new THREE.Group();
  const stepW = 1.48;
  const stepD = 0.32;
  const stepH = 0.18;
  const numSteps = 4;

  const landing = new THREE.Mesh(new THREE.BoxGeometry(stepW, numSteps * stepH, 0.62), mats.stoneTrim);
  landing.position.set(0, (numSteps * stepH) / 2, 0.31);
  stoopG.add(landing);

  for (const sx of [-0.52, 0.52]) {
    const landSnow = createSnowCap({ rx: 0.24, ry: 0.065, rz: 0.26, mats, seed: 725 + (sx > 0 ? 1 : 0) });
    landSnow.position.set(sx, numSteps * stepH, 0.32);
    stoopG.add(landSnow);
  }

  for (let i = 0; i < numSteps; i++) {
    const sh = (numSteps - i) * stepH;
    const sz = 0.62 + i * stepD + stepD / 2;
    const step = new THREE.Mesh(new THREE.BoxGeometry(stepW, sh, stepD), mats.stoneTrim);
    step.position.set(0, sh / 2, sz);
    stoopG.add(step);

    const treadSnow = createSnowLedge({
      length: stepW - 0.14,
      width: stepD * 0.82,
      thickness: 0.048,
      mats,
      seed: 730 + i * 7,
      overhang: 0.02,
      cornerPile: 0.65,
    });
    treadSnow.position.set(0, sh + 0.005, sz - 0.01);
    stoopG.add(treadSnow);
  }

  const stairLen = Math.hypot(numSteps * stepD + 0.3, numSteps * stepH);
  const stairAng = Math.atan2(numSteps * stepH, numSteps * stepD + 0.3);
  for (const sx of [-stepW / 2 + 0.06, stepW / 2 - 0.06]) {
    const topPost = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.92, 0.05), mats.ironBlack);
    topPost.position.set(sx, numSteps * stepH + 0.46, 0.45);
    const botPost = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.95, 0.055), mats.ironBlack);
    botPost.position.set(sx, 0.47, 0.62 + numSteps * stepD - 0.04);
    stoopG.add(topPost, botPost);

    const postCap = createSnowCap({ rx: 0.042, ry: 0.025, rz: 0.042, mats, seed: 745 + (sx > 0 ? 1 : 0) });
    postCap.position.set(sx, 0.95, 0.62 + numSteps * stepD - 0.04);
    stoopG.add(postCap);

    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.045, stairLen), mats.ironBlack);
    rail.position.set(sx, (numSteps * stepH) / 2 + 0.78, 0.45 + (numSteps * stepD + 0.3) / 2);
    rail.rotation.x = stairAng;
    stoopG.add(rail);

    for (let sp = 1; sp <= 4; sp++) {
      const t = sp / 5;
      const py = numSteps * stepH * (1 - t);
      const pz = 0.45 + t * (numSteps * stepD + 0.25);
      const spind = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.78, 0.025), mats.ironBlack);
      spind.position.set(sx, py + 0.39, pz);
      stoopG.add(spind);
    }
  }
  stoopG.position.set(doorCX, 0, frontZ);
  g.add(stoopG);

  // Fire escape railing perched atop the 1-story wing cornice + descending iron ladder
  const topBalc = new THREE.Group();
  const balW = 2.65;
  const balD = 0.92;
  const balH = 0.88;

  const railTopF = new THREE.Mesh(new THREE.BoxGeometry(balW, 0.045, 0.045), mats.ironBlack);
  railTopF.position.set(0, balH, balD / 2);
  const railBotF = new THREE.Mesh(new THREE.BoxGeometry(balW, 0.06, 0.06), mats.ironBlack);
  railBotF.position.set(0, 0.03, balD / 2);
  const railTopL = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.045, balD), mats.ironBlack);
  railTopL.position.set(-balW / 2, balH, 0);
  const railTopR = railTopL.clone();
  railTopR.position.x = balW / 2;
  topBalc.add(railTopF, railBotF, railTopL, railTopR);

  const balRailSnow = createSnowLedge({
    length: balW * 0.94,
    width: 0.055,
    thickness: 0.032,
    mats,
    seed: 761,
    overhang: 0.01,
  });
  balRailSnow.position.set(0, balH + 0.024, balD / 2);
  topBalc.add(balRailSnow);

  for (let i = 0; i <= 14; i++) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.025, balH, 0.025), mats.ironBlack);
    bar.position.set(-balW / 2 + (i / 14) * balW, balH / 2, balD / 2);
    topBalc.add(bar);
  }
  for (let i = 1; i <= 4; i++) {
    const barL = new THREE.Mesh(new THREE.BoxGeometry(0.025, balH, 0.025), mats.ironBlack);
    barL.position.set(-balW / 2, balH / 2, -balD / 2 + (i / 5) * balD);
    const barR = barL.clone();
    barR.position.x = balW / 2;
    topBalc.add(barL, barR);
  }

  const ladLen = 2.35;
  const ladGroup = new THREE.Group();
  for (const lx of [-0.2, 0.2]) {
    const st = new THREE.Mesh(new THREE.BoxGeometry(0.035, ladLen, 0.035), mats.ironBlack);
    st.position.set(lx, -ladLen / 2, 0);
    ladGroup.add(st);
  }
  for (let r = 0; r < 8; r++) {
    const rung = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.026, 0.026), mats.ironBlack);
    rung.position.set(0, -0.22 - r * 0.28, 0);
    ladGroup.add(rung);
  }
  ladGroup.position.set(0.35, 0.05, balD / 2 - 0.05);
  ladGroup.rotation.z = -0.22;
  topBalc.add(ladGroup);

  topBalc.position.set(wingX + 0.25, wingH + 0.44, frontZ - 0.22);
  g.add(topBalc);

  // ---- 2. Main Two-Story Red Brick Block ----
  const mainW = 4.65;
  const mainD = 10.8;
  const mainH = 6.65;
  const shopH = 3.12;
  const mainX = 6.95 + mainW / 2;
  const mainZ = frontZ - mainD / 2;

  const rightPalette = ['#692e23', '#56241c', '#74372b', '#481f18', '#6b3328'];

  const rFrontMat = createUniqueFacadeMaterial({
    widthM: mainW,
    heightM: mainH - shopH,
    seed: 5501,
    baseColors: rightPalette,
    windowZones: [
      { u: 0.19, vBottom: 0.2, wU: 0.18 },
      { u: 0.5, vBottom: 0.2, wU: 0.18 },
      { u: 0.81, vBottom: 0.2, wU: 0.18 },
    ],
  });

  const rSideMat = createUniqueFacadeMaterial({
    widthM: mainD,
    heightM: mainH,
    seed: 5509,
    baseColors: rightPalette,
    hasPatchwork: true,
    grimeStrength: 0.46,
  });

  const mainShell = createUniqueShellZ({
    widthX: mainW,
    heightY: mainH,
    depthZ: mainD,
    shopH,
    frontMat: rFrontMat,
    sideMat: rSideMat,
    fallbackMat: mats.brickRed,
    mats,
  });
  mainShell.position.set(mainX, 0, mainZ);
  g.add(mainShell);

  // Detailed masonry architecture on the Right Building's large exposed +X brick side wall!
  // Includes brick pilasters, stone belt course, stepped corbelled frieze, iron star anchors & downspout!
  const rightSideWall = createSideWallArchitecture({
    width: mainD,
    height: mainH,
    brickMat: mats.brickRed,
    mats,
    seed: 5521,
    withDownspout: true,
    downspoutSide: -1,
  });
  rightSideWall.rotation.y = Math.PI / 2;
  rightSideWall.position.set(mainX + mainW / 2, 0, mainZ);
  g.add(rightSideWall);

  // 3D corner quoins on the prominent (+X, +Z) corner of the Right Building!
  const rQuoins = createCornerQuoins(mainH - 0.55, mats.brickDeep, mats, shopH + 0.15);
  rQuoins.position.set(mainX + mainW / 2 - 0.2, 0, frontZ - 0.2);
  g.add(rQuoins);

  const rFront = new THREE.Group();
  rFront.position.set(mainX, 0, frontZ);

  rFront.add(
    createStorefront({
      width: mainW - 0.36,
      height: shopH,
      doorOffset: 0.0,
      doorWidth: 1.04,
      frameMat: mats.storefrontGreen,
      mats,
      seed: 81,
    })
  );

  const rAwning = createStripedAwning(mainW - 0.34, 1.24, 0.72, mats, 82);
  rAwning.position.set(0, 3.18, 0.08);
  rFront.add(rAwning);

  const rBelt = new THREE.Mesh(new THREE.BoxGeometry(mainW + 0.1, 0.16, 0.2), mats.stoneTrim);
  rBelt.position.set(0, 3.36, 0.08);
  rFront.add(rBelt);

  const rBeltSnow = createSnowLedge({
    length: mainW,
    width: 0.16,
    thickness: 0.052,
    mats,
    seed: 84,
    overhang: 0.02,
  });
  rBeltSnow.position.set(0, 3.445, 0.1);
  rFront.add(rBeltSnow);

  // 3 uniquely damaged 2nd-floor windows on Right Building (archetypes 4, 1, 0!)
  [
    { wx: -1.45, seed: 901, arch: 4 },
    { wx: 0, seed: 902, arch: 1 },
    { wx: 1.45, seed: 903, arch: 0 },
  ].forEach(({ wx, seed, arch }) => {
    const win = createDetailedWindow({ w: 0.94, h: 1.88, mats, seed, archetype: arch });
    win.position.set(wx, 4.82, 0.02);
    rFront.add(win);
  });

  // Ornate multi-tier cornice along the front of the Right Building!
  const rCornice = createOrnateCornice(mainW + 0.06, 0.44, mats, { withSnow: true, seed: 85 });
  rCornice.position.set(0, mainH - 0.22, 0.04);
  rFront.add(rCornice);

  g.add(rFront);

  const mainRoof = createSnowyRoofDeck(mainW, mainD, mainH, mats.brickRed, mats, 86, 0.52);
  mainRoof.position.set(mainX, 0, mainZ);
  g.add(mainRoof);

  const chFront = createChimney(0.75, 1.05, 0.72, mats.brickDeep, mats, 87);
  chFront.position.set(mainX + 0.7, mainH + 0.05, frontZ - 1.55);
  const chBack = createChimney(0.86, 1.52, 0.84, mats.brickDeep, mats, 88);
  chBack.position.set(mainX - 0.15, mainH + 0.05, frontZ - 5.65);
  g.add(chFront, chBack);

  const ventBox = createHvacUnit(1.02, 0.68, 0.92, mats, 89);
  ventBox.position.set(mainX - 0.85, mainH + 0.05, frontZ - 3.35);
  g.add(ventBox);

  g.position.y = groundY;
  return enableShadows(g);
}
