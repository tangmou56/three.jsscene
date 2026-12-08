import * as THREE from 'three';
import {
  PALETTE,
  createToonMesh,
  makeToonMaterial,
  createRoadTexture,
  createSidewalkTexture,
} from '../palette.js';

export const SLICE_SIZE = 12;
export const PAD_Y = 0.14;

/**
 * Builds the square cutaway diorama base block (12 x 12 units) in crisp anime cel-shaded style,
 * with subtle wet-darkening support for Rainy Night mode.
 */
export function buildBaseSlice() {
  const group = new THREE.Group();
  group.name = 'DioramaBaseSlice';

  const half = SLICE_SIZE / 2;

  // --- 1. Clean anime cutaway earth layers ---
  const deepSoil = createToonMesh(
    new THREE.BoxGeometry(SLICE_SIZE, 0.85, SLICE_SIZE),
    { color: PALETTE.soilDeep, steps: 3 },
    { outline: true, outlineAngle: 35, name: 'CutawaySoilDeep' }
  );
  deepSoil.position.set(0, -1.25, 0);
  group.add(deepSoil);

  const midSoil = createToonMesh(
    new THREE.BoxGeometry(SLICE_SIZE, 0.44, SLICE_SIZE),
    { color: PALETTE.soilMid, steps: 3 },
    { outline: true, outlineAngle: 35, name: 'CutawaySoilMid' }
  );
  midSoil.position.set(0, -0.605, 0);
  group.add(midSoil);

  const subBase = createToonMesh(
    new THREE.BoxGeometry(SLICE_SIZE, 0.25, SLICE_SIZE),
    { color: PALETTE.soilTop, steps: 3 },
    { outline: true, outlineAngle: 35, name: 'CutawaySubBase' }
  );
  subBase.position.set(0, -0.26, 0);
  group.add(subBase);

  // --- 2. Stylized cutaway underground pipes ---
  const pipeSpecs = [
    { pos: [half + 0.04, -0.78, 3.6], rot: [0, 0, Math.PI / 2], r: 0.22, color: PALETTE.pipeBlue },
    { pos: [half + 0.03, -1.16, 4.4], rot: [0, 0, Math.PI / 2], r: 0.14, color: PALETTE.pipeClay },
    { pos: [1.8, -0.82, half + 0.04], rot: [Math.PI / 2, 0, 0], r: 0.19, color: PALETTE.pipeClay },
    { pos: [2.5, -1.12, half + 0.03], rot: [Math.PI / 2, 0, 0], r: 0.13, color: PALETTE.pipeBlue },
  ];

  for (const p of pipeSpecs) {
    const outer = createToonMesh(
      new THREE.CylinderGeometry(p.r, p.r, 0.18, 16),
      { color: p.color, steps: 3 },
      { outline: true, outlineAngle: 40, softOutline: true }
    );
    outer.position.set(...p.pos);
    outer.rotation.set(...p.rot);
    group.add(outer);

    const hole = new THREE.Mesh(
      new THREE.CylinderGeometry(p.r * 0.65, p.r * 0.65, 0.2, 14),
      new THREE.MeshBasicMaterial({ color: 0x3b4157 })
    );
    hole.position.set(...p.pos);
    hole.rotation.set(...p.rot);
    group.add(hole);
  }

  // --- 3. Asphalt Road ---
  const roadTex = createRoadTexture();
  const roadSideMat = makeToonMaterial({ color: PALETTE.asphalt, steps: 3 });
  const roadTopMat = makeToonMaterial({ map: roadTex, steps: 4 });
  const roadMats = [roadSideMat, roadSideMat, roadTopMat, roadSideMat, roadSideMat, roadSideMat];
  const roadMesh = createToonMesh(
    new THREE.BoxGeometry(SLICE_SIZE, 0.14, 3.8),
    roadMats,
    { castShadow: false, receiveShadow: true, outline: true, outlineAngle: 35, name: 'RoadAsphalt' }
  );
  roadMesh.position.set(0, -0.07, 4.1);
  group.add(roadMesh);

  const grateMat = makeToonMaterial({ color: 0x5c677d, steps: 3 });
  for (const gx of [-3.6, 0.4, 4.9]) {
    const grate = createToonMesh(
      new THREE.BoxGeometry(0.68, 0.02, 0.26),
      grateMat,
      { castShadow: false, receiveShadow: true, outline: true, softOutline: true }
    );
    grate.position.set(gx, 0.005, 2.34);
    group.add(grate);
  }

  // --- 4. Raised Sidewalk ---
  const swTex = createSidewalkTexture();
  const swSideMat = makeToonMaterial({ color: PALETTE.curb, steps: 3 });
  const swTopMat = makeToonMaterial({ map: swTex, steps: 4 });
  const swMats = [swSideMat, swSideMat, swTopMat, swSideMat, swSideMat, swSideMat];
  const sidewalk = createToonMesh(
    new THREE.BoxGeometry(SLICE_SIZE, 0.28, 1.75),
    swMats,
    { castShadow: false, receiveShadow: true, outline: true, outlineAngle: 35, name: 'Sidewalk' }
  );
  sidewalk.position.set(0, 0.0, 1.325);
  group.add(sidewalk);

  const curbTrim = createToonMesh(
    new THREE.BoxGeometry(SLICE_SIZE + 0.01, 0.15, 0.16),
    { color: 0xf4f7fb, steps: 3 },
    { castShadow: true, receiveShadow: true, outline: true, softOutline: true }
  );
  curbTrim.position.set(0, 0.075, 2.13);
  group.add(curbTrim);

  const tactileMat = makeToonMaterial({ color: PALETTE.tactileYellow, steps: 3 });
  const tactileMain = createToonMesh(
    new THREE.BoxGeometry(11.6, 0.018, 0.24),
    tactileMat,
    { castShadow: false, receiveShadow: true, outline: false }
  );
  tactileMain.position.set(0, PAD_Y + 0.008, 1.56);
  group.add(tactileMain);

  const tactileCross = createToonMesh(
    new THREE.BoxGeometry(0.65, 0.018, 0.48),
    tactileMat,
    { castShadow: false, receiveShadow: true, outline: false }
  );
  tactileCross.position.set(3.55, PAD_Y + 0.008, 1.88);
  group.add(tactileCross);

  // --- 5. Konbini Lot & Back Plaza Pad ---
  const padMat = makeToonMaterial({ color: PALETTE.padStone, steps: 4 });
  const pad = createToonMesh(
    new THREE.BoxGeometry(SLICE_SIZE, 0.28, 6.45),
    padMat,
    { castShadow: false, receiveShadow: true, outline: true, outlineAngle: 35, name: 'StorePlazaPad' }
  );
  pad.position.set(0, 0.0, -2.775);
  group.add(pad);

  const apronMat = makeToonMaterial({ color: 0xf9f4ea, steps: 4 });
  const apron = createToonMesh(
    new THREE.BoxGeometry(6.5, 0.015, 1.25),
    apronMat,
    { castShadow: false, receiveShadow: true, outline: true, softOutline: true }
  );
  apron.position.set(-1.1, PAD_Y + 0.007, -0.22);
  group.add(apron);

  // --- 6. Grass & Stone Planter Beds ---
  const rightPlanterCurb = createToonMesh(
    new THREE.BoxGeometry(2.65, 0.22, 4.45),
    { color: 0xe6e2da, steps: 3 },
    { outline: true, softOutline: true }
  );
  rightPlanterCurb.position.set(4.42, PAD_Y + 0.11, -2.85);
  group.add(rightPlanterCurb);

  const rightGrass = createToonMesh(
    new THREE.BoxGeometry(2.35, 0.24, 4.15),
    { color: PALETTE.bushLight, steps: 4 },
    { castShadow: false, receiveShadow: true, outline: false }
  );
  rightGrass.position.set(4.42, PAD_Y + 0.125, -2.85);
  group.add(rightGrass);

  const backLeftPlanter = createToonMesh(
    new THREE.BoxGeometry(1.75, 0.2, 1.75),
    { color: 0xe6e2da, steps: 3 },
    { outline: true, softOutline: true }
  );
  backLeftPlanter.position.set(-4.9, PAD_Y + 0.1, -4.9);
  group.add(backLeftPlanter);

  const backLeftGrass = createToonMesh(
    new THREE.BoxGeometry(1.48, 0.22, 1.48),
    { color: PALETTE.bushLight, steps: 4 },
    { castShadow: false, receiveShadow: true, outline: false }
  );
  backLeftGrass.position.set(-4.9, PAD_Y + 0.115, -4.9);
  group.add(backLeftGrass);

  const frontLeftCurb = createToonMesh(
    new THREE.BoxGeometry(1.2, 0.14, 1.15),
    { color: 0xe3e7ee, steps: 3 },
    { outline: true, softOutline: true }
  );
  frontLeftCurb.position.set(-4.95, PAD_Y + 0.07, 0.92);
  group.add(frontLeftCurb);

  const frontLeftSoil = createToonMesh(
    new THREE.BoxGeometry(0.95, 0.16, 0.9),
    { color: 0x8f7465, steps: 3 },
    { castShadow: false, receiveShadow: true, outline: false }
  );
  frontLeftSoil.position.set(-4.95, PAD_Y + 0.075, 0.92);
  group.add(frontLeftSoil);

  // --- 7. Low Japanese Concrete Block Wall ---
  const backWall = createToonMesh(
    new THREE.BoxGeometry(11.75, 1.05, 0.22),
    { color: 0xf1eee9, steps: 4 },
    { outline: true, softOutline: true, name: 'BackBlockWall' }
  );
  backWall.position.set(0, PAD_Y + 0.525, -5.85);
  group.add(backWall);

  const backWallCap = createToonMesh(
    new THREE.BoxGeometry(11.82, 0.09, 0.28),
    { color: 0xdce2ec, steps: 3 },
    { outline: true, softOutline: true }
  );
  backWallCap.position.set(0, PAD_Y + 1.08, -5.85);
  group.add(backWallCap);

  const leftWall = createToonMesh(
    new THREE.BoxGeometry(0.22, 1.05, 5.4),
    { color: 0xf1eee9, steps: 4 },
    { outline: true, softOutline: true, name: 'LeftBlockWall' }
  );
  leftWall.position.set(-5.85, PAD_Y + 0.525, -3.15);
  group.add(leftWall);

  const leftWallCap = createToonMesh(
    new THREE.BoxGeometry(0.28, 0.09, 5.46),
    { color: 0xdce2ec, steps: 3 },
    { outline: true, softOutline: true }
  );
  leftWallCap.position.set(-5.85, PAD_Y + 1.08, -3.15);
  group.add(leftWallCap);

  // --- 8. Soft floating shadow plate beneath the square slice ---
  const shadowGeo = new THREE.PlaneGeometry(SLICE_SIZE * 1.16, SLICE_SIZE * 1.16);
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = 256;
  shadowCanvas.height = 256;
  const sctx = shadowCanvas.getContext('2d');
  const grad = sctx.createRadialGradient(128, 128, 28, 128, 128, 120);
  grad.addColorStop(0, 'rgba(62, 82, 120, 0.26)');
  grad.addColorStop(0.6, 'rgba(62, 82, 120, 0.12)');
  grad.addColorStop(1, 'rgba(62, 82, 120, 0.0)');
  sctx.fillStyle = grad;
  sctx.fillRect(0, 0, 256, 256);

  const shadowTex = new THREE.CanvasTexture(shadowCanvas);
  const floatShadow = new THREE.Mesh(
    shadowGeo,
    new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
    })
  );
  floatShadow.rotation.x = -Math.PI / 2;
  floatShadow.position.set(0, -1.92, 0);
  group.add(floatShadow);

  /**
   * Subtle cel-shaded wet darkening for Rainy Night without sacrificing clean manga texture.
   */
  function setWetness(wet) {
    const isWet = wet > 0.3;
    roadTopMat.color.setHex(isWet ? 0xaebad1 : 0xffffff);
    swTopMat.color.setHex(isWet ? 0xd2dced : 0xffffff);
    padMat.color.setHex(isWet ? 0xd6d3d0 : PALETTE.padStone);
    apronMat.color.setHex(isWet ? 0xdcd9d6 : 0xf9f4ea);
  }

  return { group, setWetness };
}
