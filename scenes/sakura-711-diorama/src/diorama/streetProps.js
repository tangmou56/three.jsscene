import * as THREE from 'three';
import {
  PALETTE,
  createToonMesh,
  makeToonMaterial,
  createCrosswalkSignTexture,
} from '../palette.js';
import { PAD_Y } from './baseSlice.js';

/**
 * Builds crisp cel-shaded Japanese street props with night streetlamp PointLights
 * and soft gradient Kei car headlight beams for Rainy Night.
 */
export function buildStreetProps() {
  const group = new THREE.Group();
  group.name = 'JapaneseStreetProps';

  const lampBulbs = [];
  const streetLampLights = [];
  const headLights = [];
  const tailLights = [];
  const headLightBeams = [];

  // --- 1. Utility Poles ---
  const leftPoleX = -4.45;
  const rightPoleX = 5.52;
  const poleZ = 1.92;

  const leftPole = createUtilityPole({
    withTransformer: true,
    withLamp: true,
    lampBulbs,
    streetLampLights,
  });
  leftPole.position.set(leftPoleX, PAD_Y, poleZ);
  group.add(leftPole);

  const rightPole = createUtilityPole({
    withTransformer: false,
    withLamp: true,
    lampBulbs,
    streetLampLights,
  });
  rightPole.position.set(rightPoleX, PAD_Y, poleZ);
  group.add(rightPole);

  const wireMat = new THREE.LineBasicMaterial({
    color: PALETTE.ink,
    transparent: true,
    opacity: 0.62,
  });
  const wireHeights = [5.85, 5.85, 5.25, 5.25];
  const wireZOffsets = [-0.36, 0.36, -0.28, 0.28];

  for (let i = 0; i < wireHeights.length; i++) {
    const y = PAD_Y + wireHeights[i];
    const z = poleZ + wireZOffsets[i];
    const sag = i < 2 ? 0.3 : 0.24;
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(leftPoleX, y, z),
      new THREE.Vector3((leftPoleX + rightPoleX) / 2, y - sag, z),
      new THREE.Vector3(rightPoleX, y, z)
    );
    group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(20)), wireMat));
  }

  const serviceCurve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(leftPoleX, PAD_Y + 5.25, poleZ - 0.28),
    new THREE.Vector3(-4.1, PAD_Y + 4.25, 0.2),
    new THREE.Vector3(-3.75, PAD_Y + 3.45, -1.0)
  );
  group.add(
    new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(serviceCurve.getPoints(14)),
      wireMat
    )
  );

  // --- 2. Japanese Convex Traffic Mirror ---
  const mirrorGroup = new THREE.Group();
  mirrorGroup.position.set(5.45, PAD_Y, 0.65);

  const mirrorPole = createToonMesh(
    new THREE.CylinderGeometry(0.045, 0.05, 2.55, 10),
    { color: PALETTE.metalSilver, steps: 3 },
    { outline: true, softOutline: true }
  );
  mirrorPole.position.y = 1.275;
  mirrorGroup.add(mirrorPole);

  const mirrorHead = new THREE.Group();
  mirrorHead.position.set(-0.08, 2.45, 0.1);
  mirrorHead.rotation.y = -Math.PI * 0.22;

  const mirrorRim = createToonMesh(
    new THREE.CylinderGeometry(0.32, 0.32, 0.1, 18),
    { color: PALETTE.sevenOrange, steps: 3 },
    { outline: true, softOutline: true }
  );
  mirrorRim.rotation.x = Math.PI / 2;
  mirrorHead.add(mirrorRim);

  const mirrorGlass = createToonMesh(
    new THREE.SphereGeometry(0.27, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.45),
    { color: 0xdff4ff, steps: 4 },
    { outline: false }
  );
  mirrorGlass.rotation.x = Math.PI / 2;
  mirrorGlass.position.z = 0.01;
  mirrorHead.add(mirrorGlass);

  mirrorGroup.add(mirrorHead);
  group.add(mirrorGroup);

  // --- 3. Blue Pedestrian Crosswalk Road Sign ---
  const signPost = createToonMesh(
    new THREE.CylinderGeometry(0.038, 0.042, 2.35, 8),
    { color: PALETTE.metalSilver, steps: 3 },
    { outline: true, softOutline: true }
  );
  signPost.position.set(2.96, PAD_Y + 1.175, 1.98);
  group.add(signPost);

  const signTex = createCrosswalkSignTexture();
  const signBackMat = makeToonMaterial({ color: PALETTE.metalSilver, steps: 3 });
  const signFaceMat = makeToonMaterial({ map: signTex, steps: 4 });
  const signPlate = createToonMesh(
    new THREE.BoxGeometry(0.46, 0.46, 0.04),
    [signBackMat, signBackMat, signBackMat, signBackMat, signFaceMat, signBackMat],
    { outline: true, softOutline: true }
  );
  signPlate.position.set(2.96, PAD_Y + 2.15, 2.02);
  group.add(signPlate);

  // --- 4. White Japanese Pedestrian Guardrail ---
  const guardrail = createGuardrail(3.05);
  guardrail.position.set(-1.35, PAD_Y, 2.0);
  group.add(guardrail);

  // --- 5. Classic Red Japanese Postbox ---
  const postbox = createPostbox();
  postbox.position.set(-3.15, PAD_Y, 0.85);
  group.add(postbox);

  // --- 6. Two Stylized Japanese Bicycles ---
  const bike1 = createBicycle(PALETTE.bikeYellow);
  bike1.position.set(2.42, PAD_Y, -3.25);
  bike1.rotation.y = Math.PI * 0.48;
  group.add(bike1);

  const bike2 = createBicycle(PALETTE.bikeBlue);
  bike2.position.set(2.42, PAD_Y, -3.95);
  bike2.rotation.y = Math.PI * 0.54;
  group.add(bike2);

  // --- 7. Pastel Mint & Cream Japanese Kei Car ---
  const keiCarBundle = createKeiCar(headLights, tailLights, headLightBeams);
  keiCarBundle.car.position.set(-1.65, 0.0, 4.78);
  group.add(keiCarBundle.car);

  // --- 8. Soft Stylized Anime Bushes ---
  const bushPositions = [
    [3.55, PAD_Y + 0.36, -1.25, 0.42, PALETTE.bushMid],
    [3.92, PAD_Y + 0.32, -1.0, 0.32, PALETTE.bushLight],
    [5.15, PAD_Y + 0.38, -1.3, 0.38, PALETTE.bushLight],
    [5.22, PAD_Y + 0.42, -3.85, 0.45, PALETTE.bushMid],
    [4.65, PAD_Y + 0.35, -4.45, 0.38, PALETTE.bushLight],
    [-4.95, PAD_Y + 0.35, -3.95, 0.36, PALETTE.bushMid],
    [-5.25, PAD_Y + 0.32, -1.8, 0.34, PALETTE.bushLight],
    [-5.2, PAD_Y + 0.28, -1.35, 0.26, PALETTE.bushMid],
  ];
  for (const [bx, by, bz, r, col] of bushPositions) {
    const bush = createToonMesh(
      new THREE.IcosahedronGeometry(r, 1),
      { color: col, steps: 3 },
      { outline: false }
    );
    bush.position.set(bx, by, bz);
    bush.scale.set(1.15, 0.82, 1.05);
    group.add(bush);
  }

  return {
    group,
    keiCar: keiCarBundle.car,
    carHeadPointLight: keiCarBundle.headPointLight,
    lampBulbs,
    streetLampLights,
    headLights,
    tailLights,
    headLightBeams,
  };
}

function createUtilityPole({ withTransformer, withLamp, lampBulbs, streetLampLights }) {
  const g = new THREE.Group();

  const pole = createToonMesh(
    new THREE.CylinderGeometry(0.085, 0.135, 6.2, 10),
    { color: 0xd5dbe4, steps: 3 },
    { outline: true, outlineAngle: 35, softOutline: true }
  );
  pole.position.y = 3.1;
  g.add(pole);

  const warnBand = createToonMesh(
    new THREE.CylinderGeometry(0.125, 0.129, 0.45, 10),
    { color: PALETTE.tactileYellow, steps: 3 },
    { outline: false }
  );
  warnBand.position.y = 1.15;
  g.add(warnBand);

  const warnStripe = createToonMesh(
    new THREE.CylinderGeometry(0.129, 0.131, 0.12, 10),
    { color: PALETTE.ink, steps: 3 },
    { outline: false }
  );
  warnStripe.position.y = 1.15;
  g.add(warnStripe);

  for (const cy of [5.82, 5.24]) {
    const arm = createToonMesh(
      new THREE.BoxGeometry(0.1, 0.08, 0.92),
      { color: PALETTE.metalDark, steps: 3 },
      { outline: true, softOutline: true }
    );
    arm.position.y = cy;
    g.add(arm);

    for (const iz of [-0.36, 0.36]) {
      const ins = createToonMesh(
        new THREE.CylinderGeometry(0.04, 0.045, 0.11, 8),
        { color: 0xffffff, steps: 3 },
        { outline: false }
      );
      ins.position.set(0, cy + 0.08, iz);
      g.add(ins);
    }
  }

  if (withTransformer) {
    const trans = createToonMesh(
      new THREE.CylinderGeometry(0.2, 0.2, 0.62, 12),
      { color: 0xb9c5d4, steps: 3 },
      { outline: true, softOutline: true }
    );
    trans.position.set(0.24, 4.35, 0);
    g.add(trans);
  }

  if (withLamp) {
    const lampArm = createToonMesh(
      new THREE.BoxGeometry(0.05, 0.05, 0.85),
      { color: PALETTE.metalSilver, steps: 3 },
      { outline: true, softOutline: true }
    );
    lampArm.position.set(0, 3.85, 0.42);
    lampArm.rotation.x = -0.18;
    g.add(lampArm);

    const lampHood = createToonMesh(
      new THREE.BoxGeometry(0.18, 0.07, 0.36),
      { color: 0xf0f4f9, steps: 3 },
      { outline: true, softOutline: true }
    );
    lampHood.position.set(0, 3.92, 0.82);
    g.add(lampHood);

    const bulbMat = new THREE.MeshBasicMaterial({ color: 0xfff8e2 });
    const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.04, 0.28), bulbMat);
    bulb.position.set(0, 3.875, 0.82);
    g.add(bulb);
    lampBulbs.push(bulbMat);

    const lampLight = new THREE.PointLight(0xffd791, 0.0, 7.8, 1.5);
    lampLight.position.set(0, 3.65, 0.95);
    g.add(lampLight);
    streetLampLights.push(lampLight);
  }

  return g;
}

function createGuardrail(length) {
  const g = new THREE.Group();
  const postCount = 4;
  for (let i = 0; i < postCount; i++) {
    const x = -length / 2 + (i / (postCount - 1)) * length;
    const post = createToonMesh(
      new THREE.CylinderGeometry(0.038, 0.038, 0.68, 8),
      { color: PALETTE.guardrailWhite, steps: 3 },
      { outline: true, softOutline: true }
    );
    post.position.set(x, 0.34, 0);
    g.add(post);
  }
  for (const ry of [0.62, 0.36]) {
    const rail = createToonMesh(
      new THREE.BoxGeometry(length + 0.14, 0.065, 0.055),
      { color: PALETTE.guardrailWhite, steps: 3 },
      { outline: true, softOutline: true }
    );
    rail.position.y = ry;
    g.add(rail);
  }
  return g;
}

function createPostbox() {
  const g = new THREE.Group();
  const leg = createToonMesh(
    new THREE.CylinderGeometry(0.07, 0.09, 0.56, 10),
    { color: PALETTE.metalDark, steps: 3 },
    { outline: true, softOutline: true }
  );
  leg.position.y = 0.28;
  g.add(leg);

  const body = createToonMesh(
    new THREE.BoxGeometry(0.42, 0.62, 0.34),
    { color: PALETTE.postRed, steps: 3 },
    { outline: true, softOutline: true }
  );
  body.position.y = 0.82;
  g.add(body);

  const cap = createToonMesh(
    new THREE.BoxGeometry(0.48, 0.08, 0.4),
    { color: PALETTE.postRed, steps: 3 },
    { outline: true, softOutline: true }
  );
  cap.position.y = 1.15;
  g.add(cap);

  const slot = createToonMesh(
    new THREE.BoxGeometry(0.3, 0.05, 0.04),
    { color: 0xf7f9fc, steps: 3 },
    { outline: false }
  );
  slot.position.set(0, 0.98, 0.175);
  g.add(slot);

  return g;
}

function createBicycle(frameColor) {
  const g = new THREE.Group();
  const wheelMat = makeToonMaterial({ color: PALETTE.ink, steps: 3 });
  const frameMat = makeToonMaterial({ color: frameColor, steps: 3 });
  const silverMat = makeToonMaterial({ color: PALETTE.metalSilver, steps: 3 });

  for (const wx of [-0.36, 0.36]) {
    const tire = createToonMesh(
      new THREE.TorusGeometry(0.24, 0.036, 8, 18),
      wheelMat,
      { outline: false }
    );
    tire.position.set(wx, 0.26, 0);
    g.add(tire);
  }

  const bar = createToonMesh(new THREE.BoxGeometry(0.7, 0.05, 0.05), frameMat, { outline: false });
  bar.position.set(0, 0.44, 0);
  bar.rotation.z = -0.15;
  g.add(bar);

  const seatPost = createToonMesh(new THREE.CylinderGeometry(0.025, 0.025, 0.34, 6), silverMat, { outline: false });
  seatPost.position.set(-0.22, 0.56, 0);
  g.add(seatPost);

  const saddle = createToonMesh(
    new THREE.BoxGeometry(0.18, 0.05, 0.11),
    { color: 0x6b4f4b, steps: 3 },
    { outline: false }
  );
  saddle.position.set(-0.24, 0.73, 0);
  g.add(saddle);

  const stem = createToonMesh(new THREE.CylinderGeometry(0.025, 0.025, 0.44, 6), silverMat, { outline: false });
  stem.position.set(0.28, 0.62, 0);
  stem.rotation.z = 0.18;
  g.add(stem);

  const handle = createToonMesh(new THREE.BoxGeometry(0.05, 0.04, 0.42), silverMat, { outline: false });
  handle.position.set(0.24, 0.82, 0);
  g.add(handle);

  const basket = createToonMesh(
    new THREE.BoxGeometry(0.22, 0.18, 0.26),
    { color: 0xd9cbb8, steps: 3 },
    { outline: true, softOutline: true }
  );
  basket.position.set(0.42, 0.66, 0);
  g.add(basket);

  return g;
}

function createKeiCar(headLights, tailLights, headLightBeams) {
  const car = new THREE.Group();
  car.name = 'JapaneseKeiCar';

  const lowerBody = createToonMesh(
    new THREE.BoxGeometry(2.35, 0.64, 1.24),
    { color: PALETTE.carMint, steps: 4 },
    { outline: true, outlineAngle: 25 }
  );
  lowerBody.position.set(0, 0.54, 0);
  car.add(lowerBody);

  const cabin = createToonMesh(
    new THREE.BoxGeometry(1.52, 0.62, 1.14),
    { color: PALETTE.carCream, steps: 4 },
    { outline: true, outlineAngle: 25 }
  );
  cabin.position.set(-0.18, 1.14, 0);
  car.add(cabin);

  // Fresh anime sky-tinted windows
  const winMat = makeToonMaterial({ color: 0x8ec8ee, steps: 3 });
  const windshield = createToonMesh(new THREE.BoxGeometry(0.06, 0.46, 0.98), winMat, { outline: false });
  windshield.position.set(0.57, 1.12, 0);
  car.add(windshield);

  const rearWin = createToonMesh(new THREE.BoxGeometry(0.06, 0.42, 0.96), winMat, { outline: false });
  rearWin.position.set(-0.93, 1.12, 0);
  car.add(rearWin);

  const sideWin = createToonMesh(new THREE.BoxGeometry(1.26, 0.42, 1.18), winMat, { outline: false });
  sideWin.position.set(-0.18, 1.12, 0);
  car.add(sideWin);

  const hlMat = makeToonMaterial({
    color: 0xfff8d8,
    emissive: 0xffeeb0,
    emissiveIntensity: 0.4,
    steps: 3,
  });
  headLights.push(hlMat);

  const tlMat = makeToonMaterial({
    color: 0xf05454,
    emissive: 0xff303e,
    emissiveIntensity: 0.2,
    steps: 3,
  });
  tailLights.push(tlMat);

  const beamGeo = new THREE.ConeGeometry(0.42, 2.5, 18, 1, true);
  beamGeo.rotateZ(Math.PI / 2);
  beamGeo.translate(1.25, 0, 0);

  const beamCanvas = document.createElement('canvas');
  beamCanvas.width = 32;
  beamCanvas.height = 128;
  const bctx = beamCanvas.getContext('2d');
  const bgrad = bctx.createLinearGradient(0, 0, 0, 128);
  bgrad.addColorStop(0.0, '#ffffff');
  bgrad.addColorStop(0.32, '#999999');
  bgrad.addColorStop(0.75, '#222222');
  bgrad.addColorStop(1.0, '#000000');
  bctx.fillStyle = bgrad;
  bctx.fillRect(0, 0, 32, 128);
  const beamAlphaTex = new THREE.CanvasTexture(beamCanvas);

  for (const lz of [-0.4, 0.4]) {
    const hl = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.06, 12), hlMat);
    hl.rotation.z = Math.PI / 2;
    hl.position.set(1.18, 0.56, lz);
    car.add(hl);

    const beamMat = new THREE.MeshBasicMaterial({
      color: 0xfff0be,
      alphaMap: beamAlphaTex,
      transparent: true,
      opacity: 0.26,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const beam = new THREE.Mesh(beamGeo, beamMat);
    beam.position.set(1.18, 0.5, lz);
    beam.rotation.z = -0.08;
    beam.visible = false;
    car.add(beam);
    headLightBeams.push(beam);

    const tl = createToonMesh(new THREE.BoxGeometry(0.06, 0.18, 0.14), tlMat, { outline: false });
    tl.position.set(-1.18, 0.58, lz);
    car.add(tl);
  }

  const headPointLight = new THREE.PointLight(0xfff0c2, 0.0, 5.2, 1.7);
  headPointLight.position.set(2.15, 0.55, 0);
  car.add(headPointLight);

  for (const px of [1.19, -1.19]) {
    const plate = createToonMesh(
      new THREE.BoxGeometry(0.04, 0.15, 0.3),
      { color: PALETTE.tactileYellow, steps: 3 },
      { outline: true, softOutline: true }
    );
    plate.position.set(px, 0.36, 0);
    car.add(plate);
  }

  const tireMat = makeToonMaterial({ color: PALETTE.ink, steps: 3 });
  const hubMat = makeToonMaterial({ color: 0xfff9f0, steps: 3 });
  for (const wx of [-0.72, 0.72]) {
    for (const wz of [-0.62, 0.62]) {
      const wheel = createToonMesh(
        new THREE.CylinderGeometry(0.26, 0.26, 0.18, 14),
        tireMat,
        { outline: false }
      );
      wheel.rotation.x = Math.PI / 2;
      wheel.position.set(wx, 0.26, wz);
      car.add(wheel);

      const hub = createToonMesh(
        new THREE.CylinderGeometry(0.13, 0.13, 0.2, 12),
        hubMat,
        { outline: false }
      );
      hub.rotation.x = Math.PI / 2;
      hub.position.set(wx, 0.26, wz);
      car.add(hub);
    }
  }

  const rack = createToonMesh(
    new THREE.BoxGeometry(0.95, 0.05, 0.88),
    { color: PALETTE.metalSilver, steps: 3 },
    { outline: true, softOutline: true }
  );
  rack.position.set(-0.22, 1.48, 0);
  car.add(rack);

  return { car, headPointLight };
}
