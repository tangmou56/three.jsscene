import * as THREE from 'three';
import {
  PALETTE,
  createToonMesh,
  makeToonMaterial,
  create711FasciaTexture,
  createPoleSignTexture,
  createWallTileTexture,
  createVendingTexture,
  createNoboriTexture,
} from '../palette.js';
import { PAD_Y } from './baseSlice.js';

/**
 * Builds the Japanese 7-Eleven convenience store in crisp cel-shaded manga style,
 * with glowing 3D interior, night spill lights, vending machine, and vinyl umbrella stand.
 */
export function buildStore711() {
  const group = new THREE.Group();
  group.name = 'Store711Group';

  const emissiveMaterials = [];

  const storeRoot = new THREE.Group();
  storeRoot.position.set(-1.1, PAD_Y, -2.9);
  group.add(storeRoot);

  const W = 6.2;
  const D = 4.0;
  const H = 2.75;
  const wallT = 0.2;

  const wallTileTex = createWallTileTexture();
  const extWallMat = makeToonMaterial({ map: wallTileTex, steps: 4 });
  const baseTrimMat = makeToonMaterial({ color: PALETTE.wallBase, steps: 3 });

  // --- 1. Main Structural Shell ---
  const floor = createToonMesh(
    new THREE.BoxGeometry(W - 0.1, 0.08, D - 0.1),
    { color: 0xfff8ea, steps: 3 },
    { castShadow: false, receiveShadow: true, outline: false }
  );
  floor.position.set(0, 0.04, 0);
  storeRoot.add(floor);

  const backWall = createToonMesh(
    new THREE.BoxGeometry(W, H, wallT),
    extWallMat,
    { outline: true, outlineAngle: 30, name: 'StoreBackWall' }
  );
  backWall.position.set(0, H / 2, -D / 2 + wallT / 2);
  storeRoot.add(backWall);

  const leftWall = createToonMesh(
    new THREE.BoxGeometry(wallT, H, D),
    extWallMat,
    { outline: true, outlineAngle: 30, name: 'StoreLeftWall' }
  );
  leftWall.position.set(-W / 2 + wallT / 2, H / 2, 0);
  storeRoot.add(leftWall);

  const rightWall = createToonMesh(
    new THREE.BoxGeometry(wallT, H, D),
    extWallMat,
    { outline: true, outlineAngle: 30, name: 'StoreRightWall' }
  );
  rightWall.position.set(W / 2 - wallT / 2, H / 2, 0);
  storeRoot.add(rightWall);

  const rightBase = createToonMesh(
    new THREE.BoxGeometry(0.06, 0.42, D + 0.04),
    baseTrimMat,
    { outline: true, softOutline: true }
  );
  rightBase.position.set(W / 2 + 0.02, 0.21, 0);
  storeRoot.add(rightBase);

  const leftBase = createToonMesh(
    new THREE.BoxGeometry(0.06, 0.42, D + 0.04),
    baseTrimMat,
    { outline: true, softOutline: true }
  );
  leftBase.position.set(-W / 2 - 0.02, 0.21, 0);
  storeRoot.add(leftBase);

  const pillarGeo = new THREE.BoxGeometry(0.36, H, 0.28);
  for (const px of [-W / 2 + 0.18, W / 2 - 0.18]) {
    const pillar = createToonMesh(pillarGeo, extWallMat, { outline: true, softOutline: true });
    pillar.position.set(px, H / 2, D / 2 - 0.14);
    storeRoot.add(pillar);
  }

  for (const [kx, kw] of [[-1.92, 1.85], [1.92, 1.85]]) {
    const knee = createToonMesh(
      new THREE.BoxGeometry(kw, 0.34, 0.22),
      baseTrimMat,
      { outline: true, softOutline: true }
    );
    knee.position.set(kx, 0.17, D / 2 - 0.11);
    storeRoot.add(knee);
  }

  // --- 2. Modeled 3D Interior ---
  const interiorGroup = new THREE.Group();
  storeRoot.add(interiorGroup);

  const ceiling = createToonMesh(
    new THREE.BoxGeometry(W - 0.2, 0.12, D - 0.2),
    { color: 0xffffff, steps: 3 },
    { castShadow: false, receiveShadow: false, outline: false }
  );
  ceiling.position.set(0, H - 0.06, 0);
  interiorGroup.add(ceiling);

  const ceilLightMat = new THREE.MeshBasicMaterial({ color: 0xfffbe8 });
  for (const lz of [-0.95, 0.45]) {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.05, 0.24), ceilLightMat);
    strip.position.set(0, H - 0.13, lz);
    interiorGroup.add(strip);
  }

  const counter = createToonMesh(
    new THREE.BoxGeometry(1.9, 0.92, 0.65),
    { color: 0xf3ece0, steps: 3 },
    { castShadow: false, receiveShadow: true, outline: true, softOutline: true }
  );
  counter.position.set(-1.75, 0.5, -0.75);
  interiorGroup.add(counter);

  const snackCase = createToonMesh(
    new THREE.BoxGeometry(0.55, 0.42, 0.4),
    { color: 0xffe4a8, emissive: 0xffc864, emissiveIntensity: 0.45, steps: 3 },
    { castShadow: false, outline: true, softOutline: true }
  );
  snackCase.position.set(-1.18, 1.15, -0.72);
  interiorGroup.add(snackCase);

  const register = createToonMesh(
    new THREE.BoxGeometry(0.32, 0.28, 0.24),
    { color: PALETTE.metalDark, steps: 3 },
    { castShadow: false, outline: false }
  );
  register.position.set(-2.05, 1.1, -0.72);
  interiorGroup.add(register);

  const coolerFrame = createToonMesh(
    new THREE.BoxGeometry(4.6, 2.05, 0.48),
    { color: 0xeaf5ff, emissive: 0xd0ecff, emissiveIntensity: 0.28, steps: 3 },
    { castShadow: false, outline: true, softOutline: true }
  );
  coolerFrame.position.set(0.45, 1.1, -1.56);
  interiorGroup.add(coolerFrame);

  const productColors = [0xff7675, 0x74b9ff, 0x55efc4, 0xffeaa7, 0xffa502, 0xfd79a8, 0xa29bfe];
  for (let shelf = 0; shelf < 4; shelf++) {
    const sy = 0.46 + shelf * 0.44;
    for (let i = 0; i < 11; i++) {
      const prod = new THREE.Mesh(
        new THREE.BoxGeometry(0.3, 0.24, 0.18),
        new THREE.MeshBasicMaterial({ color: productColors[(shelf * 3 + i) % productColors.length] })
      );
      prod.position.set(-1.55 + i * 0.39, sy, -1.32);
      interiorGroup.add(prod);
    }
  }

  for (const gx of [0.35, 1.75]) {
    const gondola = createToonMesh(
      new THREE.BoxGeometry(0.56, 1.28, 1.65),
      { color: 0xf7f3eb, steps: 3 },
      { castShadow: false, outline: true, softOutline: true }
    );
    gondola.position.set(gx, 0.68, -0.15);
    interiorGroup.add(gondola);

    for (let row = 0; row < 3; row++) {
      const pack = new THREE.Mesh(
        new THREE.BoxGeometry(0.62, 0.22, 1.42),
        new THREE.MeshBasicMaterial({ color: productColors[(row * 2 + (gx > 1 ? 1 : 0)) % productColors.length] })
      );
      pack.position.set(gx, 0.42 + row * 0.36, -0.15);
      interiorGroup.add(pack);
    }
  }

  const magRack = createToonMesh(
    new THREE.BoxGeometry(1.55, 0.95, 0.32),
    { color: 0xfff4e0, steps: 3 },
    { castShadow: false, outline: true, softOutline: true }
  );
  magRack.position.set(1.9, 0.56, D / 2 - 0.45);
  interiorGroup.add(magRack);

  for (let m = 0; m < 5; m++) {
    const mag = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.32, 0.05),
      new THREE.MeshBasicMaterial({ color: productColors[(m * 2) % productColors.length] })
    );
    mag.position.set(1.3 + m * 0.3, 0.85, D / 2 - 0.28);
    mag.rotation.x = -0.25;
    interiorGroup.add(mag);
  }

  const interiorLight = new THREE.PointLight(0xfff1cf, 4.0, 9.5, 1.4);
  interiorLight.position.set(0, 2.25, 0.25);
  storeRoot.add(interiorLight);

  const entranceSpillLight = new THREE.PointLight(0xffe6b8, 0.0, 8.0, 1.6);
  entranceSpillLight.position.set(0, 2.55, D / 2 + 0.65);
  storeRoot.add(entranceSpillLight);

  // --- 3. Storefront Glass & Mullions ---
  const frameMat = makeToonMaterial({ color: PALETTE.metalDark, steps: 3 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: PALETTE.glassTint,
    transparent: true,
    opacity: 0.32,
    roughness: 0.08,
    metalness: 0.05,
    reflectivity: 0.7,
    depthWrite: false,
  });

  const frontGlass = new THREE.Mesh(new THREE.PlaneGeometry(5.55, 2.28), glassMat);
  frontGlass.position.set(0, 1.42, D / 2 - 0.1);
  storeRoot.add(frontGlass);

  const mullionXs = [-2.76, -1.85, -0.96, 0.0, 0.96, 1.85, 2.76];
  for (const mx of mullionXs) {
    const isDoorEdge = Math.abs(mx) < 1.05;
    const mh = isDoorEdge ? 2.45 : 2.18;
    const my = isDoorEdge ? 1.25 : 1.44;
    const mullion = createToonMesh(
      new THREE.BoxGeometry(0.075, mh, 0.1),
      frameMat,
      { castShadow: false, outline: false }
    );
    mullion.position.set(mx, my, D / 2 - 0.08);
    storeRoot.add(mullion);
  }

  const transom = createToonMesh(
    new THREE.BoxGeometry(5.65, 0.09, 0.12),
    frameMat,
    { castShadow: false, outline: false }
  );
  transom.position.set(0, 2.22, D / 2 - 0.08);
  storeRoot.add(transom);

  const doorStripeG = new THREE.Mesh(
    new THREE.BoxGeometry(5.4, 0.05, 0.02),
    new THREE.MeshBasicMaterial({ color: PALETTE.sevenGreen })
  );
  doorStripeG.position.set(0, 1.18, D / 2 - 0.05);
  storeRoot.add(doorStripeG);

  const doorStripeO = new THREE.Mesh(
    new THREE.BoxGeometry(5.4, 0.035, 0.02),
    new THREE.MeshBasicMaterial({ color: PALETTE.sevenOrange })
  );
  doorStripeO.position.set(0, 1.23, D / 2 - 0.05);
  storeRoot.add(doorStripeO);

  const mat = createToonMesh(
    new THREE.BoxGeometry(1.75, 0.025, 0.65),
    { color: PALETTE.sevenGreen, steps: 3 },
    { castShadow: false, receiveShadow: true, outline: true, softOutline: true }
  );
  mat.position.set(0, 0.015, D / 2 + 0.38);
  storeRoot.add(mat);

  // Cute anime-styled Japanese umbrella stand (shows open clear umbrella when raining)
  const umbrellaStand = createUmbrellaStand();
  umbrellaStand.position.set(1.22, 0, D / 2 + 0.28);
  storeRoot.add(umbrellaStand);

  // --- 4. Iconic Wrap-Around 7-Eleven Fascia ---
  const fasciaFrontTex = create711FasciaTexture({ showLogo: true });
  const fasciaSideTex = create711FasciaTexture({ showLogo: false });

  const fasciaFrontMat = makeToonMaterial({
    map: fasciaFrontTex,
    emissive: 0xffffff,
    emissiveMap: fasciaFrontTex,
    emissiveIntensity: 0.14,
    steps: 4,
  });
  const fasciaSideMat = makeToonMaterial({
    map: fasciaSideTex,
    emissive: 0xffffff,
    emissiveMap: fasciaSideTex,
    emissiveIntensity: 0.12,
    steps: 4,
  });
  const fasciaTopMat = makeToonMaterial({ color: PALETTE.roofGrey, steps: 3 });
  const fasciaUnderMat = makeToonMaterial({ color: 0xf7f9fc, steps: 3 });
  emissiveMaterials.push(fasciaFrontMat, fasciaSideMat);

  const canopyW = W + 0.44;
  const canopyD = D + 0.62;
  const canopyH = 0.72;
  const canopyMats = [
    fasciaSideMat,
    fasciaSideMat,
    fasciaTopMat,
    fasciaUnderMat,
    fasciaFrontMat,
    fasciaSideMat,
  ];
  const canopy = createToonMesh(
    new THREE.BoxGeometry(canopyW, canopyH, canopyD),
    canopyMats,
    { outline: true, outlineAngle: 30, name: 'Store711Fascia' }
  );
  canopy.position.set(0, H + canopyH / 2 - 0.02, 0.18);
  storeRoot.add(canopy);

  for (const sx of [-1.8, 0, 1.8]) {
    const downlight = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.03, 0.16),
      new THREE.MeshBasicMaterial({ color: 0xfffbe6 })
    );
    downlight.position.set(sx, H - 0.03, D / 2 + 0.25);
    storeRoot.add(downlight);
  }

  // --- 5. Rooftop Parapet & HVAC Units ---
  const roofY = H + canopyH - 0.02;
  const parapetColor = 0xeff2f7;

  const pFront = createToonMesh(
    new THREE.BoxGeometry(canopyW - 0.06, 0.26, 0.16),
    { color: parapetColor, steps: 3 },
    { outline: true, softOutline: true }
  );
  pFront.position.set(0, roofY + 0.13, canopyD / 2 + 0.18 - 0.12);
  storeRoot.add(pFront);

  const pBack = createToonMesh(
    new THREE.BoxGeometry(canopyW - 0.06, 0.26, 0.16),
    { color: parapetColor, steps: 3 },
    { outline: true, softOutline: true }
  );
  pBack.position.set(0, roofY + 0.13, -canopyD / 2 + 0.18 + 0.12);
  storeRoot.add(pBack);

  for (const px of [-(canopyW / 2 - 0.12), canopyW / 2 - 0.12]) {
    const pSide = createToonMesh(
      new THREE.BoxGeometry(0.16, 0.26, canopyD - 0.26),
      { color: parapetColor, steps: 3 },
      { outline: true, softOutline: true }
    );
    pSide.position.set(px, roofY + 0.13, 0.18);
    storeRoot.add(pSide);
  }

  for (const [ax, az, aw, ah, ad] of [
    [-1.45, -0.55, 1.35, 0.65, 1.05],
    [0.25, -0.85, 0.92, 0.56, 0.85],
  ]) {
    const unit = createToonMesh(
      new THREE.BoxGeometry(aw, ah, ad),
      { color: 0xe3e8f0, steps: 3 },
      { outline: true, softOutline: true }
    );
    unit.position.set(ax, roofY + ah / 2, az);
    storeRoot.add(unit);

    const grille = createToonMesh(
      new THREE.CylinderGeometry(aw * 0.24, aw * 0.24, 0.05, 12),
      { color: PALETTE.metalDark, steps: 3 },
      { outline: false }
    );
    grille.position.set(ax, roofY + ah + 0.02, az);
    storeRoot.add(grille);
  }

  const vent = createToonMesh(
    new THREE.CylinderGeometry(0.12, 0.12, 0.55, 10),
    { color: PALETTE.metalSilver, steps: 3 },
    { outline: true, softOutline: true }
  );
  vent.position.set(-2.35, roofY + 0.275, -1.1);
  storeRoot.add(vent);

  // --- 6. Exterior Konbini Props ---
  const binColors = [0x6eb8f0, 0x7bd3a4];
  for (let i = 0; i < 2; i++) {
    const bin = createToonMesh(
      new THREE.BoxGeometry(0.42, 0.72, 0.36),
      { color: 0xf4f6f9, steps: 3 },
      { outline: true, softOutline: true }
    );
    bin.position.set(-2.35 + i * 0.48, 0.36, D / 2 + 0.24);
    storeRoot.add(bin);

    const lid = createToonMesh(
      new THREE.BoxGeometry(0.44, 0.1, 0.38),
      { color: binColors[i], steps: 3 },
      { outline: true, softOutline: true }
    );
    lid.position.set(-2.35 + i * 0.48, 0.76, D / 2 + 0.24);
    storeRoot.add(lid);

    const hole = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.1, 0.05),
      new THREE.MeshBasicMaterial({ color: PALETTE.ink })
    );
    hole.position.set(-2.35 + i * 0.48, 0.58, D / 2 + 0.42);
    storeRoot.add(hole);
  }

  const vendTex = createVendingTexture();
  const vendSideMat = makeToonMaterial({ color: PALETTE.vendingBlue, steps: 3 });
  const vendTopMat = makeToonMaterial({ color: PALETTE.vendingWhite, steps: 3 });
  const vendFrontMat = makeToonMaterial({
    map: vendTex,
    emissive: 0xffffff,
    emissiveMap: vendTex,
    emissiveIntensity: 0.18,
    steps: 4,
  });
  emissiveMaterials.push(vendFrontMat);

  const vending = createToonMesh(
    new THREE.BoxGeometry(0.95, 1.85, 0.66),
    [vendSideMat, vendSideMat, vendTopMat, vendSideMat, vendFrontMat, vendSideMat],
    { outline: true, outlineAngle: 25, name: 'JapaneseVendingMachine' }
  );
  vending.position.set(W / 2 + 0.52, 0.925, D / 2 - 0.68);
  storeRoot.add(vending);

  const vendingLight = new THREE.PointLight(0x88d4ff, 0.0, 5.2, 1.8);
  vendingLight.position.set(W / 2 + 0.55, 1.25, D / 2 + 0.15);
  storeRoot.add(vendingLight);

  const canBin = createToonMesh(
    new THREE.BoxGeometry(0.36, 0.64, 0.36),
    { color: 0x4ea5e6, steps: 3 },
    { outline: true, softOutline: true }
  );
  canBin.position.set(W / 2 + 1.24, 0.32, D / 2 - 0.68);
  storeRoot.add(canBin);

  const acBox = createToonMesh(
    new THREE.BoxGeometry(0.34, 0.6, 0.78),
    { color: 0xeaf0f7, steps: 3 },
    { outline: true, softOutline: true }
  );
  acBox.position.set(W / 2 + 0.18, 0.42, -1.2);
  storeRoot.add(acBox);

  // --- 7. Tall Iconic 7-Eleven Roadside Pole Sign ---
  const poleSignGroup = new THREE.Group();
  poleSignGroup.name = 'PoleSign711';
  poleSignGroup.position.set(3.12, PAD_Y, 0.56);

  const signPole = createToonMesh(
    new THREE.CylinderGeometry(0.08, 0.1, 4.75, 12),
    { color: 0xf4f6f9, steps: 3 },
    { outline: true, softOutline: true }
  );
  signPole.position.y = 2.375;
  poleSignGroup.add(signPole);

  const signBase = createToonMesh(
    new THREE.CylinderGeometry(0.22, 0.26, 0.24, 12),
    { color: PALETTE.metalDark, steps: 3 },
    { outline: true, softOutline: true }
  );
  signBase.position.y = 0.12;
  poleSignGroup.add(signBase);

  const poleSignTex = createPoleSignTexture();
  const poleSignEdgeMat = makeToonMaterial({ color: 0xf9fafc, steps: 3 });
  const poleSignFaceMat = makeToonMaterial({
    map: poleSignTex,
    emissive: 0xffffff,
    emissiveMap: poleSignTex,
    emissiveIntensity: 0.2,
    steps: 4,
  });
  emissiveMaterials.push(poleSignFaceMat);

  const signBoard = createToonMesh(
    new THREE.BoxGeometry(0.96, 2.02, 0.24),
    [poleSignEdgeMat, poleSignEdgeMat, poleSignEdgeMat, poleSignEdgeMat, poleSignFaceMat, poleSignFaceMat],
    { outline: true, outlineAngle: 25 }
  );
  signBoard.position.y = 4.05;
  poleSignGroup.add(signBoard);

  const signGlowLight = new THREE.PointLight(0xffe7c2, 0.0, 5.5, 1.8);
  signGlowLight.position.set(0, 4.05, 0.65);
  poleSignGroup.add(signGlowLight);

  group.add(poleSignGroup);

  // --- 8. Fluttering Promotional Nobori Flag ---
  const noboriGroup = new THREE.Group();
  noboriGroup.position.set(1.62, PAD_Y, -0.15);

  const flagBase = createToonMesh(
    new THREE.BoxGeometry(0.32, 0.18, 0.32),
    { color: 0xe6edf5, steps: 3 },
    { outline: true, softOutline: true }
  );
  flagBase.position.y = 0.09;
  noboriGroup.add(flagBase);

  const flagPole = createToonMesh(
    new THREE.CylinderGeometry(0.022, 0.024, 2.25, 8),
    { color: 0xffffff, steps: 3 },
    { outline: false }
  );
  flagPole.position.y = 1.15;
  noboriGroup.add(flagPole);

  const flagArm = createToonMesh(
    new THREE.CylinderGeometry(0.018, 0.018, 0.56, 8),
    { color: 0xffffff, steps: 3 },
    { outline: false }
  );
  flagArm.rotation.z = Math.PI / 2;
  flagArm.position.set(0.28, 2.24, 0);
  noboriGroup.add(flagArm);

  const noboriTex = createNoboriTexture();
  const flagGeo = new THREE.PlaneGeometry(0.54, 1.52, 6, 12);
  flagGeo.translate(0.27, -0.76, 0);
  const flagMesh = new THREE.Mesh(
    flagGeo,
    makeToonMaterial({
      map: noboriTex,
      side: THREE.DoubleSide,
      steps: 4,
    })
  );
  flagMesh.position.set(0.02, 2.22, 0);
  flagMesh.castShadow = true;
  noboriGroup.add(flagMesh);

  group.add(noboriGroup);

  return {
    group,
    interiorLight,
    entranceSpillLight,
    vendingLight,
    signGlowLight,
    emissiveMaterials,
    noboriFlag: flagMesh,
    umbrellaStand,
  };
}

function createUmbrellaStand() {
  const g = new THREE.Group();
  g.name = 'JapaneseUmbrellaStand';

  const rackMat = makeToonMaterial({ color: PALETTE.metalSilver, steps: 3 });

  const tray = createToonMesh(
    new THREE.BoxGeometry(0.46, 0.06, 0.24),
    rackMat,
    { outline: true, softOutline: true }
  );
  tray.position.y = 0.03;
  g.add(tray);

  for (const [px, pz] of [[-0.21, -0.1], [0.21, -0.1], [-0.21, 0.1], [0.21, 0.1]]) {
    const post = createToonMesh(
      new THREE.CylinderGeometry(0.012, 0.012, 0.5, 6),
      rackMat,
      { outline: false }
    );
    post.position.set(px, 0.28, pz);
    g.add(post);
  }
  const topFrame = createToonMesh(
    new THREE.BoxGeometry(0.46, 0.03, 0.24),
    rackMat,
    { outline: false }
  );
  topFrame.position.y = 0.52;
  g.add(topFrame);

  const closedUmbrellas = [
    { x: -0.12, z: -0.02, tilt: 0.08, color: 0xeaf6ff },
    { x: 0.02, z: 0.03, tilt: -0.06, color: 0xffd1e3 },
    { x: 0.13, z: -0.01, tilt: 0.05, color: 0xf0f8ff },
  ];
  for (const u of closedUmbrellas) {
    const body = createToonMesh(
      new THREE.ConeGeometry(0.04, 0.62, 8),
      { color: u.color, steps: 3 },
      { outline: false }
    );
    body.position.set(u.x, 0.34, u.z);
    body.rotation.x = Math.PI + u.tilt;
    g.add(body);

    const handle = createToonMesh(
      new THREE.CylinderGeometry(0.012, 0.012, 0.18, 6),
      { color: 0xffffff, steps: 3 },
      { outline: false }
    );
    handle.position.set(u.x, 0.66, u.z);
    g.add(handle);
  }

  const openUmb = new THREE.Group();
  openUmb.position.set(0.32, 0.32, 0.16);
  openUmb.rotation.set(0.32, -0.35, -0.28);

  const canopy = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.42),
    makeToonMaterial({
      color: 0xdff2ff,
      transparent: true,
      opacity: 0.55,
      side: THREE.DoubleSide,
      steps: 3,
    })
  );
  canopy.position.y = 0.08;
  openUmb.add(canopy);

  const shaft = createToonMesh(
    new THREE.CylinderGeometry(0.01, 0.01, 0.52, 6),
    rackMat,
    { outline: false }
  );
  shaft.position.y = 0.08;
  openUmb.add(shaft);

  g.add(openUmb);
  g.userData.openUmbrella = openUmb;

  return g;
}
