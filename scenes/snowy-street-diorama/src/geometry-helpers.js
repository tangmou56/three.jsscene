import * as THREE from 'three';
import {
  fbm2D,
  createSnowField,
  createSnowLedge,
  createSnowCap,
  createAwningSnowBlanket,
  createIcicleRow,
} from './snow-details.js';

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function enableShadows(obj, cast = true, receive = true) {
  obj.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = cast;
      child.receiveShadow = receive;
    }
  });
  return obj;
}

export function createSnowMound(rx, ry, rz, mats, seed = 1) {
  return createSnowCap({ rx, ry, rz, mats, seed });
}

/**
 * Generates a 100% UNIQUE procedural shattered glass pane configuration for a rectangular opening (w x h).
 * Supports 6 distinct breakage archetypes + seeded jagged polygons + glossy fracture edges so NO two windows match!
 */
export function createUniqueBrokenGlass(w, h, mats, seed = 1, archetype = -1) {
  const group = new THREE.Group();
  const rand = mulberry32(seed * 9973 + 17);
  const hw = w / 2;
  const hh = h / 2;
  const mode = archetype >= 0 ? archetype % 6 : Math.floor(rand() * 6);

  // Subtle glossy edge-highlight material for fractured glass rims
  const edgeMat = mats.groundGlass;

  const addShard = (pts) => {
    if (pts.length < 3) return;
    const shape = new THREE.Shape();
    shape.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) shape.lineTo(pts[i][0], pts[i][1]);
    shape.closePath();
    const mesh = new THREE.Mesh(new THREE.ShapeGeometry(shape), mats.brokenGlass);
    group.add(mesh);

    // Add thin luminous fractured glass rim along the inner jagged edge
    const linePts = pts.map(([px, py]) => new THREE.Vector3(px, py, 0.004));
    const lineGeo = new THREE.BufferGeometry().setFromPoints(linePts);
    const line = new THREE.Line(
      lineGeo,
      new THREE.LineBasicMaterial({ color: 0xaec6de, transparent: true, opacity: 0.42 })
    );
    group.add(line);
  };

  // Helper: irregular jagged edge from corner around perimeter
  const cornerTeeth = (cx, cy, sx, sy, spanX, spanY, teeth = 3) => {
    const pts = [[cx, cy], [cx + sx * spanX, cy]];
    for (let i = 1; i <= teeth; i++) {
      const t = i / (teeth + 1);
      const px = cx + sx * spanX * (1 - t) * (0.45 + rand() * 0.7);
      const py = cy + sy * spanY * t * (0.45 + rand() * 0.7);
      pts.push([px, py]);
    }
    pts.push([cx, cy + sy * spanY]);
    return pts;
  };

  if (mode === 0) {
    // Archetype 0: Asymmetric diagonal blast — huge remnant bottom-left + sharp top-right fangs
    addShard(cornerTeeth(-hw, -hh, 1, 1, w * (0.52 + rand() * 0.3), h * (0.48 + rand() * 0.35), 4));
    addShard(cornerTeeth(hw, hh, -1, -1, w * (0.4 + rand() * 0.32), h * (0.38 + rand() * 0.32), 3));
    if (rand() > 0.35) {
      addShard(cornerTeeth(hw, -hh, -1, 1, w * (0.18 + rand() * 0.16), h * (0.2 + rand() * 0.18), 2));
    }
  } else if (mode === 1) {
    // Archetype 1: Blown-out bottom half, mostly intact cracked upper glass!
    const breakY = (rand() - 0.5) * h * 0.18;
    const pts = [[-hw, hh], [hw, hh], [hw, breakY + (rand() - 0.5) * h * 0.16]];
    const segs = 5;
    for (let i = segs - 1; i >= 1; i--) {
      const tx = -hw + (i / segs) * w;
      const ty = breakY + (rand() - 0.35) * h * 0.24;
      pts.push([tx, ty]);
    }
    pts.push([-hw, breakY + (rand() - 0.5) * h * 0.16]);
    addShard(pts);
    // Tiny jagged bottom-right & bottom-left remnant teeth
    addShard(cornerTeeth(-hw, -hh, 1, 1, w * (0.22 + rand() * 0.2), h * (0.16 + rand() * 0.14), 2));
    addShard(cornerTeeth(hw, -hh, -1, 1, w * (0.25 + rand() * 0.22), h * (0.18 + rand() * 0.16), 2));
  } else if (mode === 2) {
    // Archetype 2: Central brick/impact hole surrounded by irregular framing glass ring!
    const ox = (rand() - 0.5) * w * 0.22;
    const oy = (rand() - 0.5) * h * 0.22;
    const holeRx = w * (0.24 + rand() * 0.14);
    const holeRy = h * (0.22 + rand() * 0.14);

    // Top ring piece
    addShard([
      [-hw, hh],
      [hw, hh],
      [hw, oy + holeRy * 0.3],
      [ox + holeRx * 0.8, oy + holeRy * 0.85],
      [ox, oy + holeRy * (0.7 + rand() * 0.3)],
      [ox - holeRx * 0.85, oy + holeRy * 0.75],
      [-hw, oy + holeRy * 0.2],
    ]);
    // Bottom ring piece
    addShard([
      [-hw, -hh],
      [hw, -hh],
      [hw, oy - holeRy * 0.25],
      [ox + holeRx * 0.75, oy - holeRy * 0.85],
      [ox - holeRx * 0.1, oy - holeRy * (0.65 + rand() * 0.3)],
      [ox - holeRx * 0.85, oy - holeRy * 0.7],
      [-hw, oy - holeRy * 0.3],
    ]);
  } else if (mode === 3) {
    // Archetype 3: Smashed upper pane, mostly intact dusty lower glass with diagonal crack!
    const breakY = (rand() - 0.5) * h * 0.2;
    const pts = [[-hw, -hh], [hw, -hh], [hw, breakY + (rand() - 0.4) * h * 0.18]];
    for (let i = 4; i >= 1; i--) {
      pts.push([-hw + (i / 5) * w, breakY + (rand() - 0.5) * h * 0.22]);
    }
    pts.push([-hw, breakY + (rand() - 0.4) * h * 0.18]);
    addShard(pts);
    addShard(cornerTeeth(-hw, hh, 1, -1, w * (0.3 + rand() * 0.22), h * (0.22 + rand() * 0.18), 3));
  } else if (mode === 4) {
    // Archetype 4: Wide hollow blowout — only sharp jagged perimeter spikes along 3 sides
    addShard(cornerTeeth(-hw, -hh, 1, 1, w * (0.34 + rand() * 0.16), h * (0.42 + rand() * 0.22), 3));
    addShard(cornerTeeth(hw, -hh, -1, 1, w * (0.28 + rand() * 0.18), h * (0.32 + rand() * 0.2), 2));
    addShard(cornerTeeth(-hw, hh, 1, -1, w * (0.38 + rand() * 0.22), h * (0.24 + rand() * 0.18), 2));
    addShard(cornerTeeth(hw, hh, -1, -1, w * (0.24 + rand() * 0.18), h * (0.28 + rand() * 0.18), 2));
  } else {
    // Archetype 5: Left-side intact strip, right half blown completely out!
    const splitX = (rand() - 0.5) * w * 0.24;
    addShard([
      [-hw, -hh],
      [splitX + (rand() - 0.5) * w * 0.14, -hh],
      [splitX + (rand() - 0.5) * w * 0.22, -hh + h * 0.35],
      [splitX + (rand() - 0.5) * w * 0.22, -hh + h * 0.68],
      [splitX + (rand() - 0.5) * w * 0.14, hh],
      [-hw, hh],
    ]);
    addShard(cornerTeeth(hw, hh, -1, -1, w * (0.26 + rand() * 0.16), h * (0.3 + rand() * 0.2), 2));
    addShard(cornerTeeth(hw, -hh, -1, 1, w * (0.22 + rand() * 0.15), h * (0.2 + rand() * 0.16), 2));
  }

  return group;
}

/**
 * Detailed NYC tenement window — EVERY window has unique breakage, unique sash/mullion damage,
 * optional crooked wooden board-up or tattered interior curtain, carved stone sill with twin brackets,
 * recessed brick reveal, and sculpted corner-drifted snow!
 */
export function createDetailedWindow({
  w = 1.08,
  h = 1.85,
  arched = false,
  mats,
  seed = 1,
  withSnow = true,
  archetype = -1,
}) {
  const g = new THREE.Group();
  const rand = mulberry32(seed * 4127 + 9);

  // Deep recessed dark room cavity + brick reveal surround
  const back = new THREE.Mesh(new THREE.BoxGeometry(w - 0.08, h - 0.08, 0.2), mats.interiorDark);
  back.position.z = -0.1;
  g.add(back);

  // Subtle recessed jamb moldings (gives real masonry reveal shadow!)
  const jambL = new THREE.Mesh(new THREE.BoxGeometry(0.08, h + 0.06, 0.12), mats.stoneDark);
  jambL.position.set(-w / 2 - 0.02, 0, 0.02);
  const jambR = jambL.clone();
  jambR.position.x = w / 2 + 0.02;
  g.add(jambL, jambR);

  // Outer timber window frame
  const frameT = 0.08;
  const frameD = 0.14;
  const leftBar = new THREE.Mesh(new THREE.BoxGeometry(frameT, h, frameD), mats.storefrontWood);
  leftBar.position.set(-w / 2 + frameT / 2, 0, 0.01);
  const rightBar = leftBar.clone();
  rightBar.position.x = w / 2 - frameT / 2;
  const topBar = new THREE.Mesh(new THREE.BoxGeometry(w, frameT, frameD), mats.storefrontWood);
  topBar.position.set(0, h / 2 - frameT / 2, 0.01);
  const botBar = topBar.clone();
  botBar.position.y = -h / 2 + frameT / 2;
  g.add(leftBar, rightBar, topBar, botBar);

  // Unique sash & mullion damage per window!
  const sashVariant = seed % 5;
  if (sashVariant === 0) {
    // Intact center meeting rail + broken snapped upper vertical muntin
    const midSash = new THREE.Mesh(new THREE.BoxGeometry(w - frameT * 2, 0.055, 0.075), mats.storefrontWood);
    midSash.position.set(0, 0.06, 0.015);
    const brokenMuntin = new THREE.Mesh(new THREE.BoxGeometry(0.032, h * 0.36, 0.04), mats.storefrontWood);
    brokenMuntin.position.set(0.04, h * 0.28, 0.015);
    brokenMuntin.rotation.z = -0.22;
    g.add(midSash, brokenMuntin);
  } else if (sashVariant === 1) {
    // Crooked half-open lower sash jammed partway up + faint tattered curtain inside!
    const openSash = new THREE.Mesh(new THREE.BoxGeometry(w - frameT * 2, 0.05, 0.07), mats.storefrontWood);
    openSash.position.set(0, 0.24, 0.025);
    openSash.rotation.z = 0.07;
    g.add(openSash);

    // Tattered dark dusty curtain strip hanging inside the broken opening
    const curt = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.32, h * 0.62), mats.stoneTrim);
    curt.position.set(-w * 0.22, h * 0.1, -0.02);
    curt.rotation.y = 0.28;
    curt.rotation.z = -0.08;
    g.add(curt);
  } else if (sashVariant === 2) {
    // Missing upper muntin, splintered lower crossbar + 1 weathered wooden plank nailed diagonally across bottom!
    const midSash = new THREE.Mesh(new THREE.BoxGeometry(w - frameT * 2, 0.05, 0.07), mats.storefrontWood);
    midSash.position.set(0, 0.02, 0.015);
    g.add(midSash);

    const plank = new THREE.Mesh(new THREE.BoxGeometry(w * 0.94, 0.16, 0.035), mats.woodCrate);
    plank.position.set(0, -h * 0.22, 0.045);
    plank.rotation.z = (rand() > 0.5 ? 1 : -1) * (0.12 + rand() * 0.14);
    g.add(plank);
  } else if (sashVariant === 3) {
    // Classic 6-over-6 muntin grid with half the bars snapped out
    const midSash = new THREE.Mesh(new THREE.BoxGeometry(w - frameT * 2, 0.055, 0.075), mats.storefrontWood);
    midSash.position.set(0, 0.04, 0.015);
    const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.03, h * 0.44, 0.04), mats.storefrontWood);
    vBar.position.set(0, -h * 0.24, 0.015);
    const hBar = new THREE.Mesh(new THREE.BoxGeometry((w - frameT * 2) * 0.48, 0.028, 0.04), mats.storefrontWood);
    hBar.position.set(-w * 0.2, -h * 0.22, 0.015);
    g.add(midSash, vBar, hBar);
  } else {
    // Blown-out center rail hanging crooked on one side
    const hangingBar = new THREE.Mesh(new THREE.BoxGeometry(w * 0.65, 0.045, 0.06), mats.storefrontWood);
    hangingBar.position.set(w * 0.12, -0.05, 0.02);
    hangingBar.rotation.z = -0.34;
    g.add(hangingBar);
  }

  // 100% Unique shattered glass pattern per window!
  const shards = createUniqueBrokenGlass(w - frameT * 2, h - frameT * 2, mats, seed, archetype);
  shards.position.z = 0.03;
  g.add(shards);

  // Profiled stone sill + twin carved stone sill brackets (corbels) underneath!
  const sill = new THREE.Mesh(new THREE.BoxGeometry(w + 0.28, 0.13, 0.26), mats.stoneTrim);
  sill.position.set(0, -h / 2 - 0.06, 0.1);
  const sillSub = new THREE.Mesh(new THREE.BoxGeometry(w + 0.18, 0.06, 0.18), mats.stoneDark);
  sillSub.position.set(0, -h / 2 - 0.14, 0.07);
  g.add(sill, sillSub);

  for (const bx of [-w * 0.42, w * 0.42]) {
    const corbel = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.18, 0.16), mats.stoneTrim);
    corbel.position.set(bx, -h / 2 - 0.2, 0.08);
    g.add(corbel);
  }

  if (withSnow) {
    const sillSnow = createSnowLedge({
      length: w + 0.22,
      width: 0.23,
      thickness: 0.085,
      mats,
      seed: seed + 11,
      overhang: 0.035,
      cornerPile: 0.38,
    });
    sillSnow.position.set(0, -h / 2 + 0.012, 0.12);
    g.add(sillSnow);
  }

  // Ornate window header (segmental stone arch OR stepped carved stone lintel + raised keystone!)
  if (arched) {
    const archGeo = new THREE.CylinderGeometry(w * 0.58, w * 0.58, 0.22, 16, 1, false, 0, Math.PI);
    archGeo.rotateZ(Math.PI / 2);
    archGeo.rotateY(Math.PI / 2);
    const arch = new THREE.Mesh(archGeo, mats.stoneTrim);
    arch.scale.set(1, 0.44, 1);
    arch.position.set(0, h / 2 - 0.02, 0.07);
    g.add(arch);

    // Raised keystone at apex of arch
    const ks = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.24, 0.26), mats.stoneTrim);
    ks.position.set(0, h / 2 + 0.2, 0.09);
    g.add(ks);

    if (withSnow) {
      const archSnow = createSnowCap({ rx: w * 0.44, ry: 0.068, rz: 0.13, mats, seed: seed + 19 });
      archSnow.position.set(0, h / 2 + 0.24, 0.09);
      g.add(archSnow);
    }
  } else {
    const lintelMain = new THREE.Mesh(new THREE.BoxGeometry(w + 0.3, 0.19, 0.22), mats.stoneTrim);
    lintelMain.position.set(0, h / 2 + 0.09, 0.08);
    // Projecting drip hood molding above lintel
    const lintelCap = new THREE.Mesh(new THREE.BoxGeometry(w + 0.38, 0.08, 0.28), mats.stoneTrim);
    lintelCap.position.set(0, h / 2 + 0.21, 0.11);
    const keystone = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.28, 0.27), mats.stoneTrim);
    keystone.position.set(0, h / 2 + 0.12, 0.1);
    g.add(lintelMain, lintelCap, keystone);

    if (withSnow) {
      const lintelSnow = createSnowLedge({
        length: w + 0.34,
        width: 0.24,
        thickness: 0.072,
        mats,
        seed: seed + 23,
        overhang: 0.03,
        cornerPile: 0.22,
      });
      lintelSnow.position.set(0, h / 2 + 0.255, 0.11);
      g.add(lintelSnow);
    }
  }

  return enableShadows(g);
}

/**
 * Ground-floor storefront with recessed dark interior, unique interior furniture/clutter,
 * unique shattered display glass per bay, pilasters with capitals, and sculpted sill snow.
 */
export function createStorefront({
  width = 6.2,
  height = 2.95,
  doorOffset = 0,
  doorWidth = 1.15,
  frameMat,
  mats,
  seed = 1,
}) {
  const g = new THREE.Group();
  const rand = mulberry32(seed * 733 + 5);

  const cavityDepth = 1.35;
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(width - 0.2, height - 0.1, 0.08), mats.interiorDark);
  backWall.position.set(0, height / 2, -cavityDepth);
  const floor = new THREE.Mesh(new THREE.BoxGeometry(width - 0.2, 0.08, cavityDepth), mats.interiorDark);
  floor.position.set(0, 0.04, -cavityDepth / 2);
  const ceil = floor.clone();
  ceil.position.y = height - 0.06;
  const sideL = new THREE.Mesh(new THREE.BoxGeometry(0.08, height, cavityDepth), mats.interiorDark);
  sideL.position.set(-width / 2 + 0.1, height / 2, -cavityDepth / 2);
  const sideR = sideL.clone();
  sideR.position.x = width / 2 - 0.1;
  g.add(backWall, floor, ceil, sideL, sideR);

  // Unique interior shelving, tilted counter & abandoned boxes visible through broken storefront glass!
  const shelf1 = new THREE.Mesh(new THREE.BoxGeometry(width * 0.72, 0.07, 0.45), mats.interiorShelf);
  shelf1.position.set(-0.2, 0.92, -0.82);
  const shelf2 = new THREE.Mesh(new THREE.BoxGeometry(width * 0.65, 0.06, 0.35), mats.interiorShelf);
  shelf2.position.set(-0.15, 1.58, -0.95);
  shelf2.rotation.z = (rand() - 0.5) * 0.08;
  const support1 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.65, 0.4), mats.interiorShelf);
  support1.position.set(-width * 0.28, 0.82, -0.85);
  const support2 = support1.clone();
  support2.position.x = width * 0.22;
  g.add(shelf1, shelf2, support1, support2);

  // A couple of dusty boxes/crates sitting inside the shop shelves
  for (let b = 0; b < 3; b++) {
    const bw = 0.32 + rand() * 0.26;
    const bh = 0.24 + rand() * 0.22;
    const box = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, 0.3), mats.woodDark);
    box.position.set((rand() - 0.5) * width * 0.5, 0.95 + bh / 2, -0.82);
    box.rotation.y = (rand() - 0.5) * 0.6;
    g.add(box);
  }

  // Moulded top fascia & decorative cast-iron storefront cornice beam
  const fascia = new THREE.Mesh(new THREE.BoxGeometry(width + 0.14, 0.34, 0.26), frameMat);
  fascia.position.set(0, height - 0.17, 0.08);
  const fasciaMold = new THREE.Mesh(new THREE.BoxGeometry(width + 0.2, 0.08, 0.32), mats.ironBlack);
  fasciaMold.position.set(0, height - 0.02, 0.11);
  g.add(fascia, fasciaMold);

  // Outer fluted pilasters with base plinths & capitals
  const pilasterW = 0.26;
  for (const sx of [-1, 1]) {
    const px = sx * (width / 2 - pilasterW / 2);
    const pil = new THREE.Mesh(new THREE.BoxGeometry(pilasterW, height, 0.25), frameMat);
    pil.position.set(px, height / 2, 0.07);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(pilasterW + 0.08, 0.14, 0.31), mats.stoneDark);
    cap.position.set(px, height - 0.38, 0.09);
    const base = new THREE.Mesh(new THREE.BoxGeometry(pilasterW + 0.06, 0.36, 0.29), mats.stoneDark);
    base.position.set(px, 0.18, 0.09);
    g.add(pil, cap, base);
  }

  const doorLeftEdge = doorOffset - doorWidth / 2;
  const doorRightEdge = doorOffset + doorWidth / 2;

  const doorFrameL = new THREE.Mesh(new THREE.BoxGeometry(0.14, height - 0.3, 0.22), frameMat);
  doorFrameL.position.set(doorLeftEdge, (height - 0.3) / 2, 0.05);
  const doorFrameR = doorFrameL.clone();
  doorFrameR.position.x = doorRightEdge;
  g.add(doorFrameL, doorFrameR);

  const doorLeaf = new THREE.Mesh(new THREE.BoxGeometry(doorWidth - 0.14, height - 0.65, 0.08), mats.woodDark);
  doorLeaf.position.set(doorOffset, (height - 0.65) / 2, -0.26);
  g.add(doorLeaf);

  const doorWindow = new THREE.Mesh(new THREE.BoxGeometry(doorWidth * 0.56, 0.95, 0.09), mats.interiorDark);
  doorWindow.position.set(doorOffset, height * 0.55, -0.25);
  g.add(doorWindow);
  const handle = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.22, 0.08), mats.chrome);
  handle.position.set(doorOffset + doorWidth * 0.28, 1.05, -0.2);
  g.add(handle);

  const buildBay = (x0, x1, baySeed, bayArch) => {
    const bw = x1 - x0;
    if (bw < 0.55) return;
    const cx = (x0 + x1) / 2;
    const bulkheadH = 0.56;
    const winH = height - 0.34 - bulkheadH;

    const bulkhead = new THREE.Mesh(new THREE.BoxGeometry(bw, bulkheadH, 0.2), frameMat);
    bulkhead.position.set(cx, bulkheadH / 2, 0.04);
    g.add(bulkhead);

    const trim = new THREE.Mesh(new THREE.BoxGeometry(bw - 0.16, bulkheadH - 0.18, 0.22), mats.stoneDark);
    trim.position.set(cx, bulkheadH / 2, 0.05);
    g.add(trim);

    const sill = new THREE.Mesh(new THREE.BoxGeometry(bw + 0.06, 0.08, 0.26), frameMat);
    sill.position.set(cx, bulkheadH + 0.03, 0.08);
    g.add(sill);

    // Unique shattered storefront display glass!
    const shards = createUniqueBrokenGlass(bw - 0.08, winH - 0.08, mats, baySeed, bayArch);
    shards.position.set(cx, bulkheadH + winH / 2, 0.04);
    g.add(shards);

    const snow = createSnowLedge({
      length: bw - 0.06,
      width: 0.2,
      thickness: 0.068,
      mats,
      seed: baySeed + 7,
      overhang: 0.025,
      cornerPile: 0.4,
    });
    snow.position.set(cx, bulkheadH + 0.075, 0.11);
    g.add(snow);
  };

  buildBay(-width / 2 + pilasterW, doorLeftEdge - 0.07, seed * 13 + 1, seed % 6);
  buildBay(doorRightEdge + 0.07, width / 2 - pilasterW, seed * 13 + 2, (seed + 3) % 6);

  return enableShadows(g);
}

/**
 * Striped sloped storefront awning with sculpted 3D snow tongues & delicate hanging icicles
 */
export function createStripedAwning(width, depth = 1.25, drop = 0.72, mats, seed = 1) {
  const g = new THREE.Group();

  const slopeLen = Math.hypot(depth, drop);
  const angle = Math.atan2(drop, depth);

  const canopyGeo = new THREE.PlaneGeometry(width, slopeLen, 1, 1);
  const canopy = new THREE.Mesh(canopyGeo, mats.awning);
  canopy.rotation.x = -Math.PI / 2 + angle;
  canopy.position.set(0, -drop / 2, depth / 2);
  g.add(canopy);

  const valanceH = 0.22;
  const valance = new THREE.Mesh(new THREE.BoxGeometry(width, valanceH, 0.04), mats.awning);
  valance.position.set(0, -drop - valanceH / 2 + 0.02, depth);
  g.add(valance);

  const sideShape = new THREE.Shape();
  sideShape.moveTo(0, 0);
  sideShape.lineTo(depth, -drop);
  sideShape.lineTo(depth, -drop - valanceH);
  sideShape.lineTo(0, -drop);
  sideShape.closePath();
  const sideGeo = new THREE.ShapeGeometry(sideShape);
  sideGeo.rotateY(-Math.PI / 2);

  const leftSide = new THREE.Mesh(sideGeo, mats.awning);
  leftSide.position.set(-width / 2 + 0.01, 0, 0);
  const rightSide = new THREE.Mesh(sideGeo, mats.awning);
  rightSide.position.set(width / 2 - 0.01, 0, 0);
  g.add(leftSide, rightSide);

  for (const sx of [-width / 2 + 0.12, 0, width / 2 - 0.12]) {
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, depth, 6), mats.ironBlack);
    bar.rotation.x = Math.PI / 2;
    bar.position.set(sx, -drop, depth / 2);
    g.add(bar);
  }

  g.add(createAwningSnowBlanket({ width, depth, drop, mats, seed }));

  return enableShadows(g);
}

/**
 * Ornate Multi-Tier Classical NYC Tenement Roofline Entablature Cornice!
 * Includes:
 *  - Lower architrave bed molding
 *  - Crisp dentil tooth course across full width
 *  - Recessed frieze band with framed decorative panels
 *  - Heavy stepped end-consoles + evenly spaced sculpted modillion brackets (corbels)
 *  - Deep projecting crown corona + cyma drip overhang
 *  - Sculpted overhanging 3D snow ridge + crystal icicle row!
 */
export function createOrnateCornice(length, depth, mats, { withSnow = true, seed = 1, trimMat = null } = {}) {
  const g = new THREE.Group();
  const matMain = trimMat || mats.stoneTrim;
  const matRecess = mats.stoneDark;

  // 1. Lower architrave bed molding strip
  const bed = new THREE.Mesh(new THREE.BoxGeometry(length + 0.06, 0.1, depth * 0.45), matMain);
  bed.position.set(0, -0.32, depth * 0.08);
  g.add(bed);

  // 2. Recessed frieze band
  const friezeH = 0.28;
  const frieze = new THREE.Mesh(new THREE.BoxGeometry(length, friezeH, depth * 0.36), matRecess);
  frieze.position.set(0, -0.14, depth * 0.05);
  g.add(frieze);

  // 3. Closely spaced rectangular dentil blocks right above the frieze!
  const dentilSpacing = 0.19;
  const dentilCount = Math.max(10, Math.floor(length / dentilSpacing));
  const dentilGeo = new THREE.BoxGeometry(0.09, 0.085, depth * 0.28);
  const dentilInst = new THREE.InstancedMesh(dentilGeo, matMain, dentilCount);
  dentilInst.castShadow = true;
  dentilInst.receiveShadow = true;
  const dummy = new THREE.Object3D();
  for (let i = 0; i < dentilCount; i++) {
    const t = (i + 0.5) / dentilCount - 0.5;
    dummy.position.set(t * (length - 0.24), 0.04, depth * 0.22);
    dummy.updateMatrix();
    dentilInst.setMatrixAt(i, dummy.matrix);
  }
  dentilInst.instanceMatrix.needsUpdate = true;
  g.add(dentilInst);

  // 4. Heavy end-console brackets at left & right facade corners + intermediate scrolled modillion brackets
  const bracketCount = Math.max(5, Math.round(length / 0.92));
  for (let i = 0; i < bracketCount; i++) {
    const t = bracketCount === 1 ? 0 : i / (bracketCount - 1) - 0.5;
    const bx = t * (length - 0.28);
    const isEnd = i === 0 || i === bracketCount - 1;
    const bw = isEnd ? 0.22 : 0.13;
    const bh = isEnd ? 0.48 : 0.34;
    const bd = isEnd ? depth * 0.78 : depth * 0.62;

    // Upper stepped scroll block
    const bTop = new THREE.Mesh(new THREE.BoxGeometry(bw, bh * 0.55, bd), matMain);
    bTop.position.set(bx, -0.02, depth * 0.24);
    // Lower tapering volute drop
    const bBot = new THREE.Mesh(new THREE.BoxGeometry(bw * 0.85, bh * 0.55, bd * 0.58), matMain);
    bBot.position.set(bx, -0.22, depth * 0.14);
    g.add(bTop, bBot);

    // Decorative recessed frieze panel between consecutive brackets!
    if (i < bracketCount - 1) {
      const nextBx = ((i + 1) / (bracketCount - 1) - 0.5) * (length - 0.28);
      const midX = (bx + nextBx) / 2;
      const panW = Math.max(0.2, nextBx - bx - 0.28);
      const panel = new THREE.Mesh(new THREE.BoxGeometry(panW, 0.14, 0.05), matMain);
      panel.position.set(midX, -0.14, depth * 0.21);
      g.add(panel);
    }
  }

  // 5. Stepped projecting crown corona + overhanging cyma top drip molding!
  const soffit = new THREE.Mesh(new THREE.BoxGeometry(length + 0.14, 0.1, depth * 0.88), matMain);
  soffit.position.set(0, 0.13, depth * 0.28);
  const corona = new THREE.Mesh(new THREE.BoxGeometry(length + 0.24, 0.17, depth * 1.12), matMain);
  corona.position.set(0, 0.24, depth * 0.36);
  const cyma = new THREE.Mesh(new THREE.BoxGeometry(length + 0.3, 0.09, depth * 1.22), matMain);
  cyma.position.set(0, 0.35, depth * 0.4);
  g.add(soffit, corona, cyma);

  // 6. Sculpted overhanging snow cornice + crystal icicles
  if (withSnow) {
    const snow = createSnowLedge({
      length: length + 0.26,
      width: depth * 1.15,
      thickness: 0.115,
      mats,
      seed,
      overhang: 0.065,
      cornerPile: 0.18,
    });
    snow.position.set(0, 0.405, depth * 0.4);
    g.add(snow);

    const icicles = createIcicleRow({
      length: length * 0.9,
      count: Math.max(10, Math.round(length * 2.5)),
      maxLen: 0.3,
      mats,
      seed: seed + 41,
    });
    icicles.position.set(0, 0.16, depth * 0.92);
    g.add(icicles);
  }

  return enableShadows(g);
}

/**
 * 3D Alternating Masonry Corner Quoins running vertically up a building corner!
 */
export function createCornerQuoins(height, brickMat, mats, startY = 0.45) {
  const g = new THREE.Group();
  const courseH = 0.34;
  const count = Math.floor((height - startY - 0.5) / courseH);
  for (let i = 0; i < count; i++) {
    const isLong = i % 2 === 0;
    const qw = isLong ? 0.36 : 0.22;
    const qd = isLong ? 0.22 : 0.36;
    const block = new THREE.Mesh(new THREE.BoxGeometry(qw, courseH - 0.04, qd), i % 3 === 0 ? mats.stoneTrim : brickMat);
    block.position.set(qw / 2 - 0.03, startY + i * courseH + courseH / 2, qd / 2 - 0.03);
    g.add(block);
  }
  return enableShadows(g);
}

/**
 * Rich Architectural Side-Wall Detailing (eliminates flat boring brick sides!):
 * - Recessed vertical masonry blind-panel bays framed by projecting pilasters
 * - Horizontal projecting brick stringcourses / belt bands
 * - Stepped corbelled brick dentil frieze right under the side roofline coping!
 * - Historic NYC cast-iron structural star tie-rod anchor plates
 * - Weathered galvanized rainwater downspout pipe with mounting straps & bottom elbow!
 */
export function createSideWallArchitecture({
  width,
  height,
  brickMat,
  mats,
  seed = 1,
  withDownspout = true,
  downspoutSide = 1, // -1 left, +1 right
}) {
  const g = new THREE.Group();

  // 1. Projecting brick corner pilasters + central divider pilaster (creates framed masonry bays!)
  const pilW = 0.36;
  const pilPositions = width > 6.5 ? [-width / 2 + pilW / 2, -width / 6, width / 6, width / 2 - pilW / 2] : [-width / 2 + pilW / 2, 0, width / 2 - pilW / 2];
  for (const px of pilPositions) {
    const pil = new THREE.Mesh(new THREE.BoxGeometry(pilW, height - 0.3, 0.14), brickMat);
    pil.position.set(px, height / 2, 0.04);
    g.add(pil);
  }

  // 2. Stepped horizontal stone/brick belt courses (at 1st-floor level & mid-height)
  const beltYs = height > 8.0 ? [3.35, 6.45] : [3.35];
  for (const by of beltYs) {
    const belt = new THREE.Mesh(new THREE.BoxGeometry(width + 0.08, 0.18, 0.18), mats.stoneTrim);
    belt.position.set(0, by, 0.06);
    g.add(belt);

    const bSnow = createSnowLedge({
      length: width * 0.96,
      width: 0.15,
      thickness: 0.048,
      mats,
      seed: seed + Math.round(by * 10),
      overhang: 0.015,
    });
    bSnow.position.set(0, by + 0.095, 0.08);
    g.add(bSnow);
  }

  // 3. Stepped corbelled brick dentil frieze directly beneath the side roofline overhang!
  const friezeY = height - 0.28;
  const topBand = new THREE.Mesh(new THREE.BoxGeometry(width + 0.18, 0.22, 0.28), mats.stoneTrim);
  topBand.position.set(0, height - 0.06, 0.1);
  g.add(topBand);

  const corbelCount = Math.max(8, Math.floor(width / 0.28));
  const corbGeo = new THREE.BoxGeometry(0.13, 0.16, 0.18);
  const corbInst = new THREE.InstancedMesh(corbGeo, brickMat, corbelCount);
  corbInst.castShadow = true;
  corbInst.receiveShadow = true;
  const dummy = new THREE.Object3D();
  for (let i = 0; i < corbelCount; i++) {
    const t = (i + 0.5) / corbelCount - 0.5;
    dummy.position.set(t * (width - 0.2), friezeY, 0.08);
    dummy.updateMatrix();
    corbInst.setMatrixAt(i, dummy.matrix);
  }
  corbInst.instanceMatrix.needsUpdate = true;
  g.add(corbInst);

  // Sculpted snow crest along the side roofline cornice + sparse icicles
  const sideSnow = createSnowLedge({
    length: width + 0.14,
    width: 0.24,
    thickness: 0.085,
    mats,
    seed: seed + 55,
    overhang: 0.035,
  });
  sideSnow.position.set(0, height + 0.055, 0.11);
  g.add(sideSnow);

  const sideIcicles = createIcicleRow({
    length: width * 0.82,
    count: Math.max(6, Math.round(width * 1.6)),
    maxLen: 0.22,
    mats,
    seed: seed + 61,
  });
  sideIcicles.position.set(0, height - 0.16, 0.22);
  g.add(sideIcicles);

  // 4. Historic NYC cast-iron structural star tie-rod anchor plates bolted onto the brick facade!
  const anchorYs = height > 8.0 ? [3.65, 6.75] : [3.65];
  const anchorXs = [-width * 0.34, 0, width * 0.34];
  for (const ay of anchorYs) {
    for (const ax of anchorXs) {
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.05, 6), mats.ironBlack);
      plate.rotation.x = Math.PI / 2;
      plate.position.set(ax, ay, 0.08);
      const bolt = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.09), mats.ironRust);
      bolt.position.set(ax, ay, 0.09);
      g.add(plate, bolt);
    }
  }

  // 5. Weathered galvanized rainwater downspout pipe + leader head box + wall straps + bottom spout elbow!
  if (withDownspout) {
    const px = downspoutSide * (width / 2 - 0.44);
    const pipeH = height - 0.55;
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, pipeH, 8), mats.metalGrey);
    pipe.position.set(px, 0.38 + pipeH / 2, 0.14);
    g.add(pipe);

    // Top collector leader-head box under roof scupper
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.28, 0.22), mats.metalGrey);
    head.position.set(px, height - 0.32, 0.16);
    g.add(head);

    // Wall mounting bracket straps every ~1.8m
    for (let sy = 1.2; sy < height - 0.8; sy += 1.75) {
      const strap = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.045, 0.16), mats.ironBlack);
      strap.position.set(px, sy, 0.09);
      g.add(strap);
    }

    // Bottom angled discharge elbow toward sidewalk
    const elbow = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.28, 8), mats.metalGrey);
    elbow.rotation.x = Math.PI * 0.35;
    elbow.position.set(px, 0.32, 0.22);
    g.add(elbow);
  }

  return enableShadows(g);
}

/**
 * Classic NYC wrought-iron fire escape with delicate snow strips on top railings,
 * corner snow drifts on balcony floor grates, and frost on stair treads!
 */
export function createFireEscape({
  width = 3.2,
  depth = 1.05,
  floorHeight = 3.1,
  levels = 2,
  mats,
  seed = 1,
}) {
  const g = new THREE.Group();
  const railH = 0.92;

  for (let lv = 0; lv < levels; lv++) {
    const y = lv * floorHeight;

    const frameF = new THREE.Mesh(new THREE.BoxGeometry(width, 0.07, 0.06), mats.ironBlack);
    frameF.position.set(0, y, depth);
    const frameB = frameF.clone();
    frameB.position.z = 0.04;
    const frameL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.07, depth), mats.ironBlack);
    frameL.position.set(-width / 2, y, depth / 2);
    const frameR = frameL.clone();
    frameR.position.x = width / 2;
    g.add(frameF, frameB, frameL, frameR);

    const slatCount = 12;
    for (let s = 1; s < slatCount; s++) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, depth - 0.06), mats.ironBlack);
      slat.position.set(-width / 2 + (s / slatCount) * width, y, depth / 2);
      g.add(slat);
    }

    const cornerSnowL = createSnowCap({ rx: 0.42, ry: 0.055, rz: 0.34, mats, seed: seed + lv * 17 + 1 });
    cornerSnowL.position.set(-width / 2 + 0.38, y + 0.02, depth * 0.52);
    const cornerSnowR = createSnowCap({ rx: 0.38, ry: 0.05, rz: 0.32, mats, seed: seed + lv * 17 + 2 });
    cornerSnowR.position.set(width / 2 - 0.36, y + 0.02, depth * 0.48);
    g.add(cornerSnowL, cornerSnowR);

    for (const bx of [-width / 2 + 0.25, 0, width / 2 - 0.25]) {
      const strutLen = Math.hypot(depth * 0.85, 0.65);
      const strut = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, strutLen), mats.ironBlack);
      strut.position.set(bx, y - 0.34, depth * 0.44);
      strut.rotation.x = Math.atan2(0.65, depth * 0.85);
      g.add(strut);
    }

    const topF = new THREE.Mesh(new THREE.BoxGeometry(width, 0.045, 0.045), mats.ironBlack);
    topF.position.set(0, y + railH, depth);
    const midF = new THREE.Mesh(new THREE.BoxGeometry(width, 0.03, 0.03), mats.ironBlack);
    midF.position.set(0, y + railH * 0.5, depth);
    const topL = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.045, depth), mats.ironBlack);
    topL.position.set(-width / 2, y + railH, depth / 2);
    const topR = topL.clone();
    topR.position.x = width / 2;
    g.add(topF, midF, topL, topR);

    const railSnow = createSnowLedge({
      length: width * 0.94,
      width: 0.055,
      thickness: 0.032,
      mats,
      seed: seed + lv * 19 + 5,
      overhang: 0.01,
    });
    railSnow.position.set(0, y + railH + 0.024, depth);
    g.add(railSnow);

    const balCount = Math.floor(width / 0.19);
    for (let i = 0; i <= balCount; i++) {
      const bx = -width / 2 + (i / balCount) * width;
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.025, railH, 0.025), mats.ironBlack);
      bar.position.set(bx, y + railH / 2, depth);
      g.add(bar);
    }

    const sideBars = 5;
    for (let i = 1; i < sideBars; i++) {
      const bz = (i / sideBars) * depth;
      const barL = new THREE.Mesh(new THREE.BoxGeometry(0.025, railH, 0.025), mats.ironBlack);
      barL.position.set(-width / 2, y + railH / 2, bz);
      const barR = barL.clone();
      barR.position.x = width / 2;
      g.add(barL, barR);
    }

    if (lv > 0) {
      const stairRun = width * 0.54;
      const stairRise = floorHeight;
      const stairLen = Math.hypot(stairRun, stairRise);
      const stairAngle = Math.atan2(stairRise, stairRun);
      const stairZ = depth * 0.62;

      for (const szOff of [-0.22, 0.22]) {
        const stringer = new THREE.Mesh(new THREE.BoxGeometry(stairLen, 0.06, 0.035), mats.ironBlack);
        stringer.position.set(0, y - stairRise / 2, stairZ + szOff);
        stringer.rotation.z = stairAngle;
        g.add(stringer);

        const handrail = new THREE.Mesh(new THREE.BoxGeometry(stairLen, 0.03, 0.03), mats.ironBlack);
        handrail.position.set(0, y - stairRise / 2 + 0.68, stairZ + szOff);
        handrail.rotation.z = stairAngle;
        g.add(handrail);
      }

      const steps = 11;
      for (let st = 1; st < steps; st++) {
        const t = st / steps;
        const tx = -stairRun / 2 + t * stairRun;
        const ty = y - stairRise + t * stairRise;
        const tread = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.028, 0.44), mats.ironBlack);
        tread.position.set(tx, ty, stairZ);
        g.add(tread);

        if (st % 2 === 1) {
          const stSnow = createSnowCap({ rx: 0.09, ry: 0.022, rz: 0.16, mats, seed: seed + st * 7 });
          stSnow.position.set(tx, ty + 0.015, stairZ);
          g.add(stSnow);
        }
      }
    }
  }

  const ladderH = 1.85;
  const lx = -width * 0.25;
  for (const dx of [-0.17, 0.17]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.03, ladderH, 0.03), mats.ironBlack);
    rail.position.set(lx + dx, -ladderH / 2 + 0.25, depth + 0.05);
    g.add(rail);
  }
  for (let r = 0; r < 6; r++) {
    const rung = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.024, 0.024), mats.ironBlack);
    rung.position.set(lx, -ladderH + 0.4 + r * 0.28, depth + 0.05);
    g.add(rung);
  }

  return enableShadows(g);
}

/**
 * Rooftop HVAC condenser with side ducting elbow, louvered grille & sculpted uneven snow
 */
export function createHvacUnit(w, h, d, mats, seed = 1) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mats.metalGrey);
  body.position.y = h / 2;
  g.add(body);

  const grille = new THREE.Mesh(new THREE.BoxGeometry(w * 0.72, h * 0.62, 0.04), mats.ironBlack);
  grille.position.set(0, h * 0.52, d / 2 + 0.01);
  g.add(grille);

  const ring = new THREE.Mesh(
    new THREE.CylinderGeometry(Math.min(w, d) * 0.3, Math.min(w, d) * 0.3, 0.08, 12),
    mats.ironBlack
  );
  ring.position.set(0, h + 0.03, 0);
  g.add(ring);

  // Side galvanized supply duct curving down into roof deck
  const duct = new THREE.Mesh(new THREE.BoxGeometry(0.26, h * 0.42, 0.24), mats.metalGrey);
  duct.position.set(w / 2 + 0.12, h * 0.3, 0);
  g.add(duct);

  const topSnow = createSnowLedge({
    length: w * 0.94,
    width: d * 0.94,
    thickness: 0.09,
    mats,
    seed,
    overhang: 0.03,
    cornerPile: 0.25,
  });
  topSnow.position.set(0, h + 0.005, 0);
  g.add(topSnow);

  return enableShadows(g);
}

/**
 * Brick chimney stack with stepped corbelled brick crown courses, stone coping cap, twin clay flue pots & snow
 */
export function createChimney(w, h, d, brickMat, mats, seed = 1) {
  const g = new THREE.Group();
  const shaft = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), brickMat);
  shaft.position.y = h / 2;
  g.add(shaft);

  // Stepped corbelled brick crown band right below the stone cap!
  const corbel1 = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, 0.1, d + 0.08), brickMat);
  corbel1.position.y = h - 0.14;
  const corbel2 = new THREE.Mesh(new THREE.BoxGeometry(w + 0.14, 0.09, d + 0.14), brickMat);
  corbel2.position.y = h - 0.04;
  g.add(corbel1, corbel2);

  const cap = new THREE.Mesh(new THREE.BoxGeometry(w + 0.2, 0.12, d + 0.2), mats.stoneTrim);
  cap.position.y = h + 0.06;
  g.add(cap);

  // Twin clay chimney flue pots
  for (const fx of [-w * 0.2, w * 0.2]) {
    const flue = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.24, 8), mats.stoneDark);
    flue.position.set(fx, h + 0.2, 0);
    g.add(flue);
  }

  const snow = createSnowLedge({
    length: w + 0.16,
    width: d + 0.16,
    thickness: 0.08,
    mats,
    seed,
    overhang: 0.03,
  });
  snow.position.y = h + 0.125;
  g.add(snow);

  return enableShadows(g);
}

/**
 * High-Detail Rooftop with raised corner parapet piers, stepped limestone coping caps,
 * dark tar deck, sculpted 3D roof snow field, and overhanging parapet snow cornices!
 */
export function createSnowyRoofDeck(w, d, yTop, brickMat, mats, seed = 1, parapetH = 0.52) {
  const g = new THREE.Group();
  const pThick = 0.28;
  const innerW = w - pThick * 2 + 0.06;
  const innerD = d - pThick * 2 + 0.06;

  const tarDeck = new THREE.Mesh(new THREE.PlaneGeometry(innerW, innerD), mats.roofTar);
  tarDeck.rotation.x = -Math.PI / 2;
  tarDeck.position.set(0, yTop + 0.02, 0);
  tarDeck.receiveShadow = true;
  g.add(tarDeck);

  const roofSnow = createSnowField({
    width: innerW,
    depth: innerD,
    segX: Math.max(20, Math.round(innerW * 5)),
    segZ: Math.max(24, Math.round(innerD * 5)),
    uvScale: 0.65,
    worldOffsetX: seed * 2.1,
    worldOffsetZ: seed * 1.7,
    maxColorHeight: 0.26,
    mats,
    heightFn: (lx, lz) => {
      const fbm1 = fbm2D(lx * 0.55 + seed * 3.1, lz * 0.55 - seed * 2.3, seed, 4);
      const fbm2 = fbm2D(lx * 1.6 - seed, lz * 1.6 + seed, seed + 29, 3);
      const dxEdge = innerW / 2 - Math.abs(lx);
      const dzEdge = innerD / 2 - Math.abs(lz);
      const wallPile =
        Math.exp(-dxEdge * dxEdge * 1.8) * 0.21 +
        Math.exp(-dzEdge * dzEdge * 1.8) * 0.21;
      return (fbm1 - 0.27) * 0.22 + (fbm2 - 0.45) * 0.075 + wallPile;
    },
  });
  roofSnow.position.set(0, yTop + 0.025, 0);
  g.add(roofSnow);

  // 4 perimeter brick parapet walls with stepped stone coping & uneven snow cornices
  const walls = [
    { x: 0, z: d / 2 - pThick / 2, bw: w, bd: pThick, rotY: 0, len: w },
    { x: 0, z: -d / 2 + pThick / 2, bw: w, bd: pThick, rotY: 0, len: w },
    { x: -w / 2 + pThick / 2, z: 0, bw: pThick, bd: d - pThick * 2, rotY: Math.PI / 2, len: d - pThick * 2 },
    { x: w / 2 - pThick / 2, z: 0, bw: pThick, bd: d - pThick * 2, rotY: Math.PI / 2, len: d - pThick * 2 },
  ];

  for (let i = 0; i < walls.length; i++) {
    const pw = walls[i];
    const wall = new THREE.Mesh(new THREE.BoxGeometry(pw.bw, parapetH, pw.bd), brickMat);
    wall.position.set(pw.x, yTop + parapetH / 2, pw.z);
    g.add(wall);

    const coping = new THREE.Mesh(new THREE.BoxGeometry(pw.bw + 0.08, 0.11, pw.bd + 0.08), mats.stoneTrim);
    coping.position.set(pw.x, yTop + parapetH + 0.045, pw.z);
    g.add(coping);

    const capSnow = createSnowLedge({
      length: pw.len + 0.04,
      width: pThick + 0.1,
      thickness: 0.1,
      mats,
      seed: seed + i * 13,
      overhang: 0.04,
      cornerPile: 0.2,
    });
    capSnow.position.set(pw.x, yTop + parapetH + 0.1, pw.z);
    capSnow.rotation.y = pw.rotY;
    g.add(capSnow);
  }

  // Raised architectural corner parapet piers with stepped stone finial caps & snow pillows!
  const pierH = parapetH + 0.26;
  const pierSize = pThick + 0.16;
  for (const [sx, sz] of [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ]) {
    const px = sx * (w / 2 - pThick / 2);
    const pz = sz * (d / 2 - pThick / 2);
    const pier = new THREE.Mesh(new THREE.BoxGeometry(pierSize, pierH, pierSize), brickMat);
    pier.position.set(px, yTop + pierH / 2, pz);
    const pCap = new THREE.Mesh(new THREE.BoxGeometry(pierSize + 0.1, 0.12, pierSize + 0.1), mats.stoneTrim);
    pCap.position.set(px, yTop + pierH + 0.05, pz);
    const pSnow = createSnowCap({ rx: pierSize * 0.56, ry: 0.075, rz: pierSize * 0.56, mats, seed: seed + sx * 5 + sz * 7 });
    pSnow.position.set(px, yTop + pierH + 0.105, pz);
    g.add(pier, pCap, pSnow);
  }

  return enableShadows(g);
}

export { createIcicleRow };
