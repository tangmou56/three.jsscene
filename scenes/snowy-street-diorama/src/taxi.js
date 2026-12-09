import * as THREE from 'three';
import { enableShadows } from './geometry-helpers.js';
import {
  noise2D,
  createSnowCap,
  createSnowLedge,
  createSnowClumpScatter,
} from './snow-details.js';

function createWheel(mats, seed = 1) {
  const g = new THREE.Group();
  const radius = 0.4;
  const width = 0.27;

  const tire = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius, width, 24),
    mats.tireRubber
  );
  tire.rotation.z = Math.PI / 2;
  g.add(tire);

  for (const sx of [-width * 0.36, width * 0.36]) {
    const lip = new THREE.Mesh(
      new THREE.TorusGeometry(radius - 0.05, 0.058, 8, 22),
      mats.tireRubber
    );
    lip.rotation.y = Math.PI / 2;
    lip.position.x = sx;
    g.add(lip);
  }

  const rim = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.6, radius * 0.6, width + 0.02, 18),
    mats.metalGrey
  );
  rim.rotation.z = Math.PI / 2;
  g.add(rim);

  const hub = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.28, radius * 0.32, width + 0.05, 14),
    mats.chrome
  );
  hub.rotation.z = Math.PI / 2;
  g.add(hub);

  const drum = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.44, radius * 0.44, 0.12, 12),
    mats.ironRust
  );
  drum.rotation.z = Math.PI / 2;
  drum.position.x = -0.16;
  g.add(drum);

  // Subtle snow pocket resting on the upturned rubber tire tread (local -Y becomes +Y when flipped!)
  const treadSnow = createSnowCap({ rx: 0.12, ry: 0.032, rz: 0.16, mats, seed: 940 + seed });
  treadSnow.position.set(0, -radius + 0.01, 0);
  treadSnow.rotation.z = Math.PI;
  g.add(treadSnow);

  return enableShadows(g);
}

/**
 * High-precision overturned NYC Yellow Taxi with granular chassis snow pockets,
 * upturned tire tread snow, and sculpted road slush banked against the crushed roof/doors!
 */
export function createOverturnedTaxi(mats) {
  const root = new THREE.Group();
  const car = new THREE.Group();

  const bodyW = 1.84;

  const sideProfile = new THREE.Shape();
  sideProfile.moveTo(-2.22, 0.52);
  sideProfile.lineTo(2.22, 0.52);
  sideProfile.lineTo(2.28, 0.74);
  sideProfile.lineTo(2.14, 0.96);
  sideProfile.lineTo(1.06, 1.04);
  sideProfile.lineTo(0.42, 1.54);
  sideProfile.lineTo(-0.92, 1.52);
  sideProfile.lineTo(-1.46, 1.05);
  sideProfile.lineTo(-2.22, 0.98);
  sideProfile.lineTo(-2.28, 0.7);
  sideProfile.closePath();

  const extrudeGeo = new THREE.ExtrudeGeometry(sideProfile, {
    depth: bodyW - 0.12,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.05,
    bevelSegments: 2,
  });
  extrudeGeo.translate(0, 0, -(bodyW - 0.12) / 2);
  extrudeGeo.rotateY(-Math.PI / 2);
  const hull = new THREE.Mesh(extrudeGeo, mats.taxiPlainYellow);
  car.add(hull);

  const doorPanelGeo = new THREE.BoxGeometry(0.05, 0.52, 3.85);
  const doorL = new THREE.Mesh(doorPanelGeo, mats.taxiYellow);
  doorL.position.set(-bodyW / 2 - 0.005, 0.78, 0.0);
  const doorR = new THREE.Mesh(doorPanelGeo, mats.taxiYellow);
  doorR.position.set(bodyW / 2 + 0.005, 0.78, 0.0);
  car.add(doorL, doorR);

  for (const sx of [-1, 1]) {
    for (const sz of [0.22, -0.68]) {
      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.045, 0.16), mats.chrome);
      handle.position.set(sx * (bodyW / 2 + 0.04), 0.92, sz);
      car.add(handle);
    }
    const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.1, 0.14), mats.ironBlack);
    mirror.position.set(sx * (bodyW / 2 + 0.08), 1.1, 0.88);
    car.add(mirror);
  }

  const cabinGlass = new THREE.Mesh(new THREE.BoxGeometry(bodyW - 0.14, 0.44, 1.92), mats.interiorDark);
  cabinGlass.position.set(0, 1.25, -0.22);
  car.add(cabinGlass);

  for (const sx of [-1, 1]) {
    const bPillar = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.5, 0.11), mats.taxiPlainYellow);
    bPillar.position.set(sx * (bodyW / 2 - 0.06), 1.26, -0.18);
    car.add(bPillar);
  }

  const grille = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.24, 0.1), mats.ironBlack);
  grille.position.set(0, 0.76, 2.27);
  car.add(grille);

  for (const hx of [-0.68, 0.68]) {
    const headlight = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.18, 0.08), mats.groundGlass);
    headlight.position.set(hx, 0.78, 2.27);
    car.add(headlight);

    const taillight = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 0.08), mats.tailLight);
    taillight.position.set(hx, 0.8, -2.27);
    car.add(taillight);
  }

  const frontBumper = new THREE.Mesh(new THREE.BoxGeometry(bodyW + 0.06, 0.2, 0.24), mats.ironBlack);
  frontBumper.position.set(0, 0.56, 2.3);
  const rearBumper = new THREE.Mesh(new THREE.BoxGeometry(bodyW + 0.06, 0.2, 0.24), mats.ironBlack);
  rearBumper.position.set(0, 0.56, -2.3);
  car.add(frontBumper, rearBumper);

  // Full Dark Weathered Undercarriage
  const underPan = new THREE.Mesh(new THREE.BoxGeometry(bodyW + 0.02, 0.18, 4.35), mats.taxiUndercarriage);
  underPan.position.set(0, 0.46, 0);
  car.add(underPan);

  for (const wz of [1.38, -1.36]) {
    const well = new THREE.Mesh(new THREE.BoxGeometry(bodyW + 0.04, 0.28, 0.92), mats.interiorDark);
    well.position.set(0, 0.52, wz);
    car.add(well);
  }

  for (const rx of [-0.56, 0.56]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.14, 4.2), mats.ironBlack);
    rail.position.set(rx, 0.34, 0);
    car.add(rail);
  }

  for (const rz of [-1.55, -0.45, 0.62, 1.55]) {
    const cross = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.1, 0.14), mats.ironBlack);
    cross.position.set(0, 0.34, rz);
    car.add(cross);
  }

  const enginePan = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.24, 0.95), mats.ironRust);
  enginePan.position.set(0, 0.31, 1.32);
  const trans = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.13, 0.78, 10), mats.metalGrey);
  trans.rotation.x = Math.PI / 2;
  trans.position.set(0, 0.31, 0.52);
  car.add(enginePan, trans);

  const driveShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 1.72, 8), mats.metalGrey);
  driveShaft.rotation.x = Math.PI / 2;
  driveShaft.position.set(0, 0.33, -0.58);
  car.add(driveShaft);

  const rearAxle = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, bodyW - 0.16, 10), mats.ironBlack);
  rearAxle.rotation.z = Math.PI / 2;
  rearAxle.position.set(0, 0.35, -1.36);
  const diff = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), mats.ironRust);
  diff.position.set(0, 0.35, -1.36);
  car.add(rearAxle, diff);

  const frontAxle = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, bodyW - 0.2, 10), mats.ironBlack);
  frontAxle.rotation.z = Math.PI / 2;
  frontAxle.position.set(0, 0.35, 1.38);
  car.add(frontAxle);

  const exPipe1 = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.85, 8), mats.ironRust);
  exPipe1.rotation.x = Math.PI / 2;
  exPipe1.position.set(0.32, 0.27, -0.18);
  const muffler = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.68, 10), mats.ironRust);
  muffler.rotation.x = Math.PI / 2;
  muffler.scale.set(1.35, 0.85, 1);
  muffler.position.set(0.34, 0.26, -0.95);
  const tailPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.92, 8), mats.metalGrey);
  tailPipe.rotation.x = Math.PI / 2;
  tailPipe.position.set(0.38, 0.28, -1.75);
  car.add(exPipe1, muffler, tailPipe);

  const fuelTank = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.16, 0.62), mats.ironBlack);
  fuelTank.position.set(-0.18, 0.33, -1.8);
  car.add(fuelTank);

  // Subtle sculpted snow pockets nestled inside the upturned chassis recesses & bumper lips
  const chassisPockets = [
    { x: -0.26, y: 0.38, z: 0.12, rx: 0.24, ry: 0.035, rz: 0.34 },
    { x: 0.24, y: 0.38, z: -0.62, rx: 0.2, ry: 0.03, rz: 0.28 },
    { x: -0.18, y: 0.37, z: -1.75, rx: 0.26, ry: 0.035, rz: 0.2 },
    { x: 0.1, y: 0.37, z: 1.85, rx: 0.24, ry: 0.03, rz: 0.18 },
  ];
  chassisPockets.forEach((p, idx) => {
    const pocket = createSnowCap({ rx: p.rx, ry: p.ry, rz: p.rz, mats, seed: 950 + idx });
    pocket.position.set(p.x, p.y, p.z);
    pocket.rotation.z = Math.PI;
    car.add(pocket);
  });

  // Thin snow crust along front & rear upturned bumpers
  for (const [bz, s] of [
    [2.3, 961],
    [-2.3, 962],
  ]) {
    const bSnow = createSnowLedge({
      length: bodyW * 0.86,
      width: 0.14,
      thickness: 0.04,
      mats,
      seed: s,
      overhang: 0.015,
    });
    bSnow.position.set(0, 0.45, bz);
    bSnow.rotation.z = Math.PI;
    car.add(bSnow);
  }

  // Four Chunky Wheels (with subtle snow on upturned tire treads!)
  const wheelCoords = [
    { x: -0.94, y: 0.36, z: 1.38, steer: 0.18 },
    { x: 0.94, y: 0.36, z: 1.38, steer: 0.16 },
    { x: -0.94, y: 0.36, z: -1.36, steer: 0 },
    { x: 0.94, y: 0.36, z: -1.36, steer: 0 },
  ];
  wheelCoords.forEach((wc, idx) => {
    const w = createWheel(mats, idx + 1);
    w.position.set(wc.x, wc.y, wc.z);
    if (wc.x < 0) w.rotation.y = Math.PI + wc.steer;
    else w.rotation.y = wc.steer;
    car.add(w);
  });

  car.rotation.z = Math.PI * 0.895;
  car.rotation.x = 0.04;
  car.position.y = 1.38;
  root.add(car);

  // Subtle low-profile icy slush crumbs banked right against the crushed taxi roof & doors
  const taxiSlush = [];
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2;
    const n = noise2D(Math.cos(a) * 3, Math.sin(a) * 3, 971);
    const rx = 0.85 + n * 0.28;
    const rz = 1.95 + n * 0.35;
    taxiSlush.push({
      x: Math.cos(a) * rx,
      y: 0.015,
      z: Math.sin(a) * rz,
      scale: 0.3 + n * 0.45,
    });
  }
  root.add(createSnowClumpScatter({ items: taxiSlush, mats, seed: 977, useSlush: true }));

  // Scattered shattered glass shards on the wet asphalt around the taxi
  for (let i = 0; i < 28; i++) {
    const ang = (i / 28) * Math.PI * 2 + (i % 3) * 0.18;
    const dist = 1.05 + (i % 5) * 0.28;
    const size = 0.06 + (i % 4) * 0.05;
    const shard = new THREE.Mesh(
      new THREE.ConeGeometry(size, 0.015, 3),
      mats.groundGlass
    );
    shard.position.set(Math.cos(ang) * dist * 0.85, 0.02, Math.sin(ang) * dist * 1.45);
    shard.rotation.y = i * 1.3;
    root.add(shard);
  }

  root.position.set(0.15, 0.02, 5.15);
  root.rotation.y = -0.34;

  return enableShadows(root);
}
