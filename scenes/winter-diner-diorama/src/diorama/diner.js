import * as THREE from 'three';
import { DINER_CENTER, getSnowHeight } from './terrain.js';
import { createRealisticSnowMaterial, displaceSnowGeometry } from './snowMaterial.js';

function createRoundedRectShape(width, depth, radius) {
  const s = new THREE.Shape();
  const hw = width / 2;
  const hd = depth / 2;
  const r = Math.min(radius, hw, hd);
  s.moveTo(-hw + r, -hd);
  s.lineTo(hw - r, -hd);
  s.quadraticCurveTo(hw, -hd, hw, -hd + r);
  s.lineTo(hw, hd - r);
  s.quadraticCurveTo(hw, hd, hw - r, hd);
  s.lineTo(-hw + r, hd);
  s.quadraticCurveTo(-hw, hd, -hw, hd - r);
  s.lineTo(-hw, -hd + r);
  s.quadraticCurveTo(-hw, -hd, -hw + r, -hd);
  return s;
}

function createExtrudedRoundedRing(width, depth, radius, height, bevelSize = 0.03) {
  const shape = createRoundedRectShape(width, depth, radius);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: bevelSize > 0,
    bevelThickness: bevelSize,
    bevelSize,
    bevelSegments: 3,
    curveSegments: 16,
  });
  // Extrude goes along +Z; rotate so it extrudes upward along +Y
  geo.rotateX(-Math.PI / 2);
  return geo;
}

function createCapsuleShape(width, height) {
  const s = new THREE.Shape();
  const r = height / 2;
  const straight = Math.max(0.01, width - height);
  const hs = straight / 2;
  s.moveTo(-hs, -r);
  s.lineTo(hs, -r);
  s.absarc(hs, 0, r, -Math.PI / 2, Math.PI / 2, false);
  s.lineTo(-hs, r);
  s.absarc(-hs, 0, r, Math.PI / 2, (Math.PI * 3) / 2, false);
  return s;
}

export function createDiner(textures) {
  const root = new THREE.Group();
  root.name = 'RetroDiner';

  const baseY = getSnowHeight(DINER_CENTER.x, DINER_CENTER.z) - 0.04;
  root.position.set(DINER_CENTER.x, baseY, DINER_CENTER.z);

  const W = 8.4;
  const D = 4.7;
  const R = 0.62;
  const wallBottomH = 0.72;
  const winBottomY = 0.72;
  const winTopY = 2.04;
  const fasciaTopY = 2.60;

  // Materials
  const steelMat = new THREE.MeshStandardMaterial({
    color: 0xd0dbea,
    map: textures.steel.map,
    normalMap: textures.steel.normalMap,
    normalScale: new THREE.Vector2(0.85, 0.85),
    roughnessMap: textures.steel.roughnessMap,
    roughness: 0.30,
    metalness: 0.84,
  });

  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0xe2ecf8,
    roughness: 0.26,
    metalness: 0.90,
  });

  const darkMetalMat = new THREE.MeshStandardMaterial({
    color: 0x3b4554,
    roughness: 0.44,
    metalness: 0.75,
  });

  const redEnamelMat = new THREE.MeshStandardMaterial({
    color: 0xc21c26,
    roughness: 0.24,
    metalness: 0.26,
  });

  const snowMat = createRealisticSnowMaterial(textures.snow, {
    color: 0xeff6ff,
    normalScale: 0.72,
    roughness: 0.87,
    sparkleStrength: 0.46,
    sparkleDensity: 34.0,
    subsurfaceTint: 0.13,
  });

  const roofSnowMat = createRealisticSnowMaterial(textures.snow, {
    color: 0xeff6ff,
    normalScale: 0.76,
    roughness: 0.86,
    sparkleStrength: 0.48,
    sparkleDensity: 34.0,
    subsurfaceTint: 0.14,
    vertexColors: true,
  });

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffe8c2,
    transparent: true,
    opacity: 0.12,
    roughness: 0.08,
    metalness: 0.05,
    reflectivity: 0.58,
    depthWrite: false,
  });

  const windowFrostMat = new THREE.MeshBasicMaterial({
    map: textures.windowFrost,
    transparent: true,
    opacity: 0.62,
    depthWrite: false,
  });

  const warmBulbMat = new THREE.MeshStandardMaterial({
    color: 0xfff0c2,
    emissive: 0xffa638,
    emissiveIntensity: 1.75,
    roughness: 0.2,
  });

  const neonBarMat = new THREE.MeshStandardMaterial({
    color: 0xfff3d4,
    emissive: 0xffad42,
    emissiveIntensity: 1.95,
    roughness: 0.2,
  });

  // 1. Foundation plinth & lower fluted stainless steel body with Art Deco chrome speedlines
  const plinth = new THREE.Mesh(
    createExtrudedRoundedRing(W + 0.14, D + 0.14, R + 0.05, 0.14, 0.02),
    darkMetalMat
  );
  plinth.position.y = -0.04;
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  root.add(plinth);

  const lowerWall = new THREE.Mesh(
    createExtrudedRoundedRing(W, D, R, wallBottomH - 0.06, 0.02),
    steelMat
  );
  lowerWall.position.y = 0.08;
  lowerWall.castShadow = true;
  lowerWall.receiveShadow = true;
  root.add(lowerWall);

  // Lower crimson stripe framed by crisp parallel Art Deco chrome beading
  const lowerRedStripe = new THREE.Mesh(
    createExtrudedRoundedRing(W + 0.055, D + 0.055, R + 0.022, 0.085, 0.01),
    redEnamelMat
  );
  lowerRedStripe.position.y = 0.23;
  root.add(lowerRedStripe);

  for (const beadY of [0.195, 0.33, 0.54]) {
    const bead = new THREE.Mesh(
      createExtrudedRoundedRing(W + 0.075, D + 0.075, R + 0.028, 0.022, 0.008),
      chromeMat
    );
    bead.position.y = beadY;
    root.add(bead);
  }

  // Deep overhanging window sill ledge with lower drip flange
  const sillTrim = new THREE.Mesh(
    createExtrudedRoundedRing(W + 0.14, D + 0.14, R + 0.045, 0.065, 0.018),
    chromeMat
  );
  sillTrim.position.y = winBottomY - 0.05;
  sillTrim.castShadow = true;
  sillTrim.receiveShadow = true;
  root.add(sillTrim);

  // 2. Upper fascia (reeded multi-tier chrome moldings + bold red enamel band + stepped roof cornice)
  const fasciaLowerChrome = new THREE.Mesh(
    createExtrudedRoundedRing(W + 0.10, D + 0.10, R + 0.035, 0.14, 0.022),
    chromeMat
  );
  fasciaLowerChrome.position.y = winTopY;
  fasciaLowerChrome.castShadow = true;
  root.add(fasciaLowerChrome);

  const fasciaRedBand = new THREE.Mesh(
    createExtrudedRoundedRing(W + 0.115, D + 0.115, R + 0.042, 0.17, 0.02),
    redEnamelMat
  );
  fasciaRedBand.position.y = winTopY + 0.155;
  fasciaRedBand.castShadow = true;
  root.add(fasciaRedBand);

  // Crisp Art Deco chrome ribs bracketing the red upper band
  for (const ribY of [winTopY + 0.135, winTopY + 0.34, winTopY + 0.445]) {
    const rib = new THREE.Mesh(
      createExtrudedRoundedRing(W + 0.165, D + 0.165, R + 0.058, 0.028, 0.01),
      chromeMat
    );
    rib.position.y = ribY;
    rib.castShadow = true;
    root.add(rib);
  }

  const fasciaUpperChrome = new THREE.Mesh(
    createExtrudedRoundedRing(W + 0.15, D + 0.15, R + 0.052, 0.17, 0.03),
    chromeMat
  );
  fasciaUpperChrome.position.y = winTopY + 0.36;
  fasciaUpperChrome.castShadow = true;
  fasciaUpperChrome.receiveShadow = true;
  root.add(fasciaUpperChrome);

  // 3. Detailed Sculpted Rooftop Snow Blanket:
  //    - Organic overhanging eave snow lip wrapping the rounded cornice
  //    - High-res 112x68 wind-carved rooftop snowfield with vertex AO, leeward HVAC/sign drifts, and warm chimney melt ring
  const roofSnowGeo = createExtrudedRoundedRing(W + 0.14, D + 0.14, R + 0.055, 0.22, 0.16);
  const rPos = roofSnowGeo.attributes.position;
  for (let i = 0; i < rPos.count; i++) {
    const vx = rPos.getX(i);
    const vy = rPos.getY(i);
    const vz = rPos.getZ(i);
    const edgeRipple =
      0.038 * Math.sin(vx * 1.45 + vz * 1.25) +
      0.024 * Math.cos(vx * 2.85 - vz * 2.35);
    const radial = Math.hypot(vx, vz) || 1;
    // Softly bulge lower/outer snow cornice outward so the roof rim feels lush and hand-drifted
    if (vy < 0.24) {
      const overhang = 0.045 + 0.035 * Math.sin(vx * 1.6 - vz * 1.9);
      rPos.setX(i, vx + (vx / radial) * overhang);
      rPos.setZ(i, vz + (vz / radial) * overhang);
      rPos.setY(i, vy + edgeRipple * 0.85);
    } else {
      rPos.setY(i, vy + edgeRipple * 0.7);
    }
  }
  roofSnowGeo.computeVertexNormals();
  const roofSnow = new THREE.Mesh(roofSnowGeo, snowMat);
  roofSnow.position.y = fasciaTopY - 0.05;
  roofSnow.castShadow = true;
  roofSnow.receiveShadow = true;
  root.add(roofSnow);

  // High-resolution 112x68 wind-sculpted snow blanket across the rooftop with baked vertex AO
  const roofCapGeo = new THREE.PlaneGeometry(W + 0.04, D + 0.04, 112, 68);
  roofCapGeo.rotateX(-Math.PI / 2);
  const rcPos = roofCapGeo.attributes.position;
  const hwCap = (W + 0.04) / 2;
  const hdCap = (D + 0.04) / 2;
  const rCap = R + 0.05;

  const evalRoofSnowHeight = (x, z) => {
    const cx = Math.max(0, Math.abs(x) - (hwCap - rCap));
    const cz = Math.max(0, Math.abs(z) - (hdCap - rCap));
    const cDist = Math.hypot(cx, cz);

    const edgeDist = Math.min(
      hwCap - Math.abs(x),
      hdCap - Math.abs(z),
      cDist > 0 ? Math.max(0, rCap - cDist) : rCap
    );
    const edgeTaper = Math.min(1, Math.max(0, edgeDist / 0.44));
    const smoothEdge = edgeTaper * edgeTaper * (3 - 2 * edgeTaper);

    // Subtle pillowed snow lip right inside the parapet rim (typical of wind-swept flat diner roofs)
    const rimPillow = Math.exp(-Math.pow((edgeDist - 0.36) / 0.34, 2)) * 0.095;

    // Multi-octave sastrugi wind ripples & soft roof drifts
    const drift =
      0.085 * Math.sin(x * 0.68 + 0.45) * Math.cos(z * 0.88 - 0.25) +
      0.048 * Math.cos(x * 1.48 - z * 1.32 + 0.6) +
      0.025 * Math.sin(x * 2.95 + z * 2.45) +
      0.012 * Math.cos(x * 5.2 - z * 4.6);

    // Thick leeward wind-blown snowbank piled directly behind the DINER marquee
    const signBackDrift = Math.exp(-((x * x) / 3.8 + Math.pow(z - 1.38, 2) / 0.92)) * 0.24;

    // Leeward snow tail drifted beside & behind the HVAC box (at x=2.38, z=-1.18)
    const hvacTail =
      Math.exp(-(Math.pow(x - 1.55, 2) / 1.45 + Math.pow(z + 1.05, 2) / 1.25)) * 0.20 +
      Math.exp(-(Math.pow(x - 2.38, 2) / 1.35 + Math.pow(z + 0.25, 2) / 0.85)) * 0.14;

    // Warm chimney stack (at x=1.25, z=-1.32): outer wind drift ring + melted concave collar right next to pipe!
    const distChimney = Math.hypot(x - 1.25, z + 1.32);
    const chimneyOuterDrift = Math.exp(-Math.pow((distChimney - 0.62) / 0.35, 2)) * 0.12;
    const chimneyHeatMelt = -Math.exp(-Math.pow(distChimney / 0.34, 2)) * 0.14;

    // Soft secondary drift ridge on left back corner of roof
    const leftBackDrift = Math.exp(-(Math.pow(x + 2.35, 2) / 3.2 + Math.pow(z + 1.05, 2) / 1.8)) * 0.15;

    return (
      smoothEdge * (0.15 + rimPillow + drift + signBackDrift + hvacTail + chimneyOuterDrift + leftBackDrift) +
      chimneyHeatMelt * smoothEdge
    );
  };

  // Clamp corners onto rounded rectangle & compute sculpted Y
  for (let i = 0; i < rcPos.count; i++) {
    let x = rcPos.getX(i);
    let z = rcPos.getZ(i);
    const cx = Math.max(0, Math.abs(x) - (hwCap - rCap));
    const cz = Math.max(0, Math.abs(z) - (hdCap - rCap));
    const cDist = Math.hypot(cx, cz);
    if (cDist > rCap) {
      const scale = rCap / cDist;
      x = Math.sign(x) * (hwCap - rCap + cx * scale);
      z = Math.sign(z) * (hdCap - rCap + cz * scale);
      rcPos.setX(i, x);
      rcPos.setZ(i, z);
    }
    rcPos.setY(i, evalRoofSnowHeight(x, z));
  }

  // Bake subtle cool-blue crevice AO into roof snow vertex colors (around HVAC, chimney melt ring & hollows)
  const rcColors = new Float32Array(rcPos.count * 3);
  const rcCol = new THREE.Color();
  for (let i = 0; i < rcPos.count; i++) {
    const x = rcPos.getX(i);
    const y = rcPos.getY(i);
    const z = rcPos.getZ(i);
    const eps = 0.20;
    const avg =
      (evalRoofSnowHeight(x + eps, z) +
        evalRoofSnowHeight(x - eps, z) +
        evalRoofSnowHeight(x, z + eps) +
        evalRoofSnowHeight(x, z - eps)) *
      0.25;
    const hollow = Math.max(0, (avg - y) * 2.8);

    // Subtle contact AO hugging HVAC box, chimney base, and sign back
    const dxHvac = Math.max(0, Math.abs(x - 2.38) - 0.60);
    const dzHvac = Math.max(0, Math.abs(z + 1.18) - 0.54);
    const hvacAO = 1.0 - Math.exp(-Math.hypot(dxHvac, dzHvac) / 0.35) * 0.20;
    const chimDist = Math.hypot(x - 1.25, z + 1.32);
    const chimAO = 1.0 - Math.exp(-chimDist / 0.38) * 0.24;
    const ao = hvacAO * chimAO;

    rcCol.setRGB(
      Math.min(1, (0.98 - hollow * 0.16) * ao),
      Math.min(1, (0.99 - hollow * 0.09) * ao),
      Math.min(1, (1.0 - hollow * 0.02) * (0.92 + 0.08 * ao))
    );
    rcColors[i * 3] = rcCol.r;
    rcColors[i * 3 + 1] = rcCol.g;
    rcColors[i * 3 + 2] = rcCol.b;
  }
  roofCapGeo.setAttribute('color', new THREE.BufferAttribute(rcColors, 3));
  roofCapGeo.computeVertexNormals();

  const roofCap = new THREE.Mesh(roofCapGeo, roofSnowMat);
  roofCap.position.y = fasciaTopY + 0.25;
  roofCap.castShadow = true;
  roofCap.receiveShadow = true;
  root.add(roofCap);

  // Soft pillowy snow-overhang nodules clinging irregularly along the roof cornice rim
  const rimClumpGeo = new THREE.SphereGeometry(1, 10, 8);
  displaceSnowGeometry(rimClumpGeo, { amount: 0.18, freq: 3.6, seed: 71 });
  const rimClumpSpecs = [
    [-3.65, D / 2 + 0.08, 0.52, 0.11, 0.16],
    [-2.55, D / 2 + 0.09, 0.62, 0.12, 0.17],
    [2.45, D / 2 + 0.09, 0.58, 0.12, 0.16],
    [3.55, D / 2 + 0.08, 0.48, 0.11, 0.16],
    [W / 2 + 0.08, 1.35, 0.16, 0.12, 0.54],
    [W / 2 + 0.09, 0.15, 0.17, 0.13, 0.64],
    [W / 2 + 0.08, -1.25, 0.16, 0.11, 0.52],
    [-W / 2 - 0.08, 0.85, 0.16, 0.12, 0.58],
    [-W / 2 - 0.08, -0.95, 0.16, 0.12, 0.56],
    [-2.20, -D / 2 - 0.08, 0.72, 0.13, 0.17],
    [0.65, -D / 2 - 0.08, 0.68, 0.12, 0.17],
    [2.95, -D / 2 - 0.08, 0.64, 0.13, 0.17],
  ];
  for (const [rx, rz, sx, sy, sz] of rimClumpSpecs) {
    const clump = new THREE.Mesh(rimClumpGeo, snowMat);
    clump.position.set(rx, fasciaTopY + 0.17, rz);
    clump.scale.set(sx, sy, sz);
    clump.castShadow = true;
    clump.receiveShadow = true;
    root.add(clump);
  }

  // Delicate translucent icicles hanging in natural clusters along canopy edge and eaves
  const icicleMat = new THREE.MeshPhysicalMaterial({
    color: 0xdcf0ff,
    transparent: true,
    opacity: 0.78,
    roughness: 0.06,
    metalness: 0.05,
    reflectivity: 0.96,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
  });
  const icicleGeo = new THREE.ConeGeometry(0.022, 1, 6);
  icicleGeo.rotateX(Math.PI);
  const icicleSpecs = [
    // Front eaves (left and right of marquee)
    [-3.62, fasciaTopY - 0.03, D / 2 + 0.09, 0.16],
    [-3.48, fasciaTopY - 0.03, D / 2 + 0.09, 0.26],
    [-3.35, fasciaTopY - 0.03, D / 2 + 0.09, 0.14],
    [-2.58, fasciaTopY - 0.03, D / 2 + 0.09, 0.21],
    [-2.46, fasciaTopY - 0.03, D / 2 + 0.09, 0.13],
    [-1.78, fasciaTopY - 0.03, D / 2 + 0.09, 0.17],
    [1.82, fasciaTopY - 0.03, D / 2 + 0.09, 0.23],
    [1.95, fasciaTopY - 0.03, D / 2 + 0.09, 0.15],
    [2.78, fasciaTopY - 0.03, D / 2 + 0.09, 0.25],
    [2.90, fasciaTopY - 0.03, D / 2 + 0.09, 0.16],
    [3.52, fasciaTopY - 0.03, D / 2 + 0.09, 0.19],
    // Right side eaves
    [W / 2 + 0.09, fasciaTopY - 0.03, 1.42, 0.22],
    [W / 2 + 0.09, fasciaTopY - 0.03, 1.30, 0.14],
    [W / 2 + 0.09, fasciaTopY - 0.03, 0.22, 0.19],
    [W / 2 + 0.09, fasciaTopY - 0.03, -0.35, 0.24],
    [W / 2 + 0.09, fasciaTopY - 0.03, -0.47, 0.15],
    [W / 2 + 0.09, fasciaTopY - 0.03, -1.45, 0.19],
    // Entrance canopy front lip
    [-0.90, 2.02, D / 2 + 0.72, 0.15],
    [-0.78, 2.02, D / 2 + 0.72, 0.22],
    [-0.66, 2.02, D / 2 + 0.72, 0.12],
    [0.68, 2.02, D / 2 + 0.72, 0.13],
    [0.79, 2.02, D / 2 + 0.72, 0.21],
    [0.91, 2.02, D / 2 + 0.72, 0.14],
  ];
  const icicleInst = new THREE.InstancedMesh(icicleGeo, icicleMat, icicleSpecs.length);
  const icDummy = new THREE.Object3D();
  icicleSpecs.forEach(([ix, iy, iz, len], idx) => {
    icDummy.position.set(ix, iy - len * 0.5, iz);
    icDummy.scale.set(0.82 + (idx % 3) * 0.24, len, 0.82 + (idx % 3) * 0.24);
    icDummy.updateMatrix();
    icicleInst.setMatrixAt(idx, icDummy.matrix);
  });
  icicleInst.instanceMatrix.needsUpdate = true;
  root.add(icicleInst);

  // 4. Corner curved stainless piers & solid back wall
  const winH = winTopY - winBottomY;
  const winMidY = (winBottomY + winTopY) / 2;

  // Back solid wall (keeps warm light contained inside & gives strong silhouette)
  const backWall = new THREE.Mesh(
    new THREE.BoxGeometry(W - R * 1.4, winH + 0.06, 0.22),
    steelMat
  );
  backWall.position.set(0, winMidY, -D / 2 + 0.12);
  backWall.castShadow = true;
  backWall.receiveShadow = true;
  root.add(backWall);

  // Corner vertical rounded pillars
  const cornerOffsets = [
    [-W / 2 + 0.28, D / 2 - 0.28],
    [W / 2 - 0.28, D / 2 - 0.28],
    [-W / 2 + 0.28, -D / 2 + 0.28],
    [W / 2 - 0.28, -D / 2 + 0.28],
  ];
  const cornerCylGeo = new THREE.CylinderGeometry(0.28, 0.28, winH + 0.08, 16);
  for (const [cx, cz] of cornerOffsets) {
    const pillar = new THREE.Mesh(cornerCylGeo, chromeMat);
    pillar.position.set(cx, winMidY, cz);
    pillar.castShadow = true;
    root.add(pillar);
  }

  // Front window mullions (3 bays left of door, 3 bays right of door) + upper transom bar + sill snow ridges
  const doorHalfW = 0.86;
  const frontZ = D / 2 - 0.04;
  const mullionGeo = new THREE.BoxGeometry(0.085, winH + 0.04, 0.14);
  const leftBaySpan = W / 2 - R - doorHalfW;
  const frontMullionXs = [
    -doorHalfW,
    -doorHalfW - leftBaySpan / 3,
    -doorHalfW - (leftBaySpan * 2) / 3,
    -W / 2 + R,
    doorHalfW,
    doorHalfW + leftBaySpan / 3,
    doorHalfW + (leftBaySpan * 2) / 3,
    W / 2 - R,
  ];
  for (const mx of frontMullionXs) {
    const m = new THREE.Mesh(mullionGeo, chromeMat);
    m.position.set(mx, winMidY, frontZ);
    m.castShadow = true;
    root.add(m);
  }

  // Subtle retro upper transom chrome rails across front window bays
  const frontTransomY = winTopY - 0.28;
  const frontTransomGeo = new THREE.BoxGeometry(leftBaySpan, 0.042, 0.11);
  for (const sideSign of [-1, 1]) {
    const cx = sideSign * (doorHalfW + leftBaySpan / 2);
    const rail = new THREE.Mesh(frontTransomGeo, chromeMat);
    rail.position.set(cx, frontTransomY, frontZ);
    root.add(rail);

    // Clear warm glass + delicate winter corner frost overlay per bay
    const pane = new THREE.Mesh(new THREE.PlaneGeometry(leftBaySpan, winH), glassMat);
    pane.position.set(cx, winMidY, frontZ);
    root.add(pane);

    const bayW = leftBaySpan / 3;
    for (let b = 0; b < 3; b++) {
      const bx = sideSign * (doorHalfW + bayW * (b + 0.5));
      const frost = new THREE.Mesh(new THREE.PlaneGeometry(bayW - 0.07, winH - 0.04), windowFrostMat);
      frost.position.set(bx, winMidY, frontZ + 0.014);
      root.add(frost);

      // Delicate snow ridge settled right along the projecting chrome windowsill
      const sillSnowGeo = new THREE.CapsuleGeometry(0.036, bayW - 0.18, 5, 8);
      sillSnowGeo.rotateZ(Math.PI / 2);
      displaceSnowGeometry(sillSnowGeo, { amount: 0.012, freq: 12, seed: 20 + b * 3 + sideSign });
      const sillSnow = new THREE.Mesh(sillSnowGeo, snowMat);
      sillSnow.scale.set(1, 0.72, 1.15);
      sillSnow.position.set(bx, winBottomY + 0.02, D / 2 + 0.042);
      sillSnow.receiveShadow = true;
      root.add(sillSnow);
    }
  }

  // Side windows (Right +X and Left -X, each 3 bays) with transom rails, frost overlay & windowsill snow
  const sideSpan = D - R * 2;
  const sideGlassGeo = new THREE.PlaneGeometry(sideSpan, winH);
  const sideMullionGeo = new THREE.BoxGeometry(0.14, winH + 0.04, 0.085);
  const sideTransomGeo = new THREE.BoxGeometry(0.11, 0.042, sideSpan);

  for (const sign of [-1, 1]) {
    const sx = sign * (W / 2 - 0.04);
    const pane = new THREE.Mesh(sideGlassGeo, glassMat);
    pane.rotation.y = sign > 0 ? Math.PI / 2 : -Math.PI / 2;
    pane.position.set(sx, winMidY, 0);
    root.add(pane);

    const sRail = new THREE.Mesh(sideTransomGeo, chromeMat);
    sRail.position.set(sx, frontTransomY, 0);
    root.add(sRail);

    for (let i = 0; i <= 3; i++) {
      const mz = -sideSpan / 2 + (sideSpan * i) / 3;
      const sm = new THREE.Mesh(sideMullionGeo, chromeMat);
      sm.position.set(sx, winMidY, mz);
      sm.castShadow = true;
      root.add(sm);
    }

    const sBayW = sideSpan / 3;
    for (let b = 0; b < 3; b++) {
      const bz = -sideSpan / 2 + sBayW * (b + 0.5);
      const sFrost = new THREE.Mesh(new THREE.PlaneGeometry(sBayW - 0.07, winH - 0.04), windowFrostMat);
      sFrost.rotation.y = sign > 0 ? Math.PI / 2 : -Math.PI / 2;
      sFrost.position.set(sx + sign * 0.014, winMidY, bz);
      root.add(sFrost);

      const sSnowGeo = new THREE.CapsuleGeometry(0.036, sBayW - 0.16, 5, 8);
      sSnowGeo.rotateX(Math.PI / 2);
      displaceSnowGeometry(sSnowGeo, { amount: 0.012, freq: 12, seed: 40 + b * 5 + sign });
      const sSnow = new THREE.Mesh(sSnowGeo, snowMat);
      sSnow.scale.set(1.15, 0.72, 1);
      sSnow.position.set(sign * (W / 2 + 0.042), winBottomY + 0.02, bz);
      sSnow.receiveShadow = true;
      root.add(sSnow);
    }
  }

  // 5. Recessed Front Entrance: Double glass doors + Art Deco ribbed columns + snow-capped curved awning
  const entranceGroup = new THREE.Group();
  entranceGroup.position.set(0, 0, D / 2);
  root.add(entranceGroup);

  // Two-step stainless entrance threshold with non-slip ribs
  const threshold = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.10, 0.56), chromeMat);
  threshold.position.set(0, 0.05, 0.10);
  threshold.receiveShadow = true;
  entranceGroup.add(threshold);

  const stepLip = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.04, 0.14), darkMetalMat);
  stepLip.position.set(0, 0.085, 0.34);
  stepLip.receiveShadow = true;
  entranceGroup.add(stepLip);

  // Flanking fluted stainless entrance columns with chrome Art Deco vertical ribs & kickplates
  const colGeo = new THREE.BoxGeometry(0.24, 2.04, 0.36);
  for (const s of [-1, 1]) {
    const col = new THREE.Mesh(colGeo, steelMat);
    col.position.set(s * 0.88, 1.02, 0.03);
    col.castShadow = true;
    entranceGroup.add(col);

    // Base dark kickplate
    const kick = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.22, 0.38), darkMetalMat);
    kick.position.set(s * 0.88, 0.11, 0.03);
    entranceGroup.add(kick);

    // Three slender vertical Art Deco chrome ribs on front face of each door pier
    for (const dx of [-0.06, 0, 0.06]) {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.024, 1.76, 0.03), chromeMat);
      rib.position.set(s * 0.88 + dx, 1.10, 0.215);
      entranceGroup.add(rib);
    }

    // Tiny snow pile nestled in the corner between door pier & threshold step
    const stepSnowGeo = new THREE.SphereGeometry(0.14, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.6);
    displaceSnowGeometry(stepSnowGeo, { amount: 0.025, freq: 8, seed: 55 + s });
    const stepSnow = new THREE.Mesh(stepSnowGeo, snowMat);
    stepSnow.scale.set(1.1, 0.55, 1.25);
    stepSnow.position.set(s * 0.94, 0.06, 0.31);
    stepSnow.receiveShadow = true;
    entranceGroup.add(stepSnow);
  }

  // Double doors (warm glass + chrome frames + handles)
  const doorH = 1.72;
  const leafW = 0.72;
  for (const s of [-1, 1]) {
    const leaf = new THREE.Group();
    leaf.position.set(s * (leafW / 2 + 0.015), 0.1 + doorH / 2, -0.02);

    // Outer frame rails
    const stiles = [
      [leafW / 2 - 0.035, 0, 0.07, doorH],
      [-leafW / 2 + 0.035, 0, 0.07, doorH],
      [0, doorH / 2 - 0.04, leafW, 0.08],
      [0, -doorH / 2 + 0.09, leafW, 0.18],
      [0, -0.04, leafW - 0.1, 0.05], // mid push bar
    ];
    for (const [rx, ry, rw, rh] of stiles) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(rw, rh, 0.07), chromeMat);
      bar.position.set(rx, ry, 0);
      leaf.add(bar);
    }

    // Door glass
    const dGlass = new THREE.Mesh(
      new THREE.PlaneGeometry(leafW - 0.12, doorH - 0.24),
      glassMat
    );
    leaf.add(dGlass);

    // Chrome vertical pull handle near center seam
    const handle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.018, 0.34, 10),
      chromeMat
    );
    handle.position.set(-s * (leafW / 2 - 0.12), -0.02, 0.075);
    leaf.add(handle);

    entranceGroup.add(leaf);
  }

  // Transom window above double doors
  const transomBar = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.07, 0.1), chromeMat);
  transomBar.position.set(0, 1.84, -0.02);
  entranceGroup.add(transomBar);

  // Curved projecting stainless canopy/awning above door
  const canopyW = 2.18;
  const canopyD = 0.88;
  const canopyShape = createRoundedRectShape(canopyW, canopyD, 0.34);
  const canopyGeo = new THREE.ExtrudeGeometry(canopyShape, {
    depth: 0.20,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.04,
    bevelSegments: 3,
    curveSegments: 14,
  });
  canopyGeo.rotateX(-Math.PI / 2);
  const canopy = new THREE.Mesh(canopyGeo, chromeMat);
  canopy.position.set(0, 2.04, 0.28);
  canopy.castShadow = true;
  canopy.receiveShadow = true;
  entranceGroup.add(canopy);

  // Red accent stripe along front edge of awning
  const canopyStripe = new THREE.Mesh(
    createExtrudedRoundedRing(canopyW + 0.06, canopyD + 0.06, 0.36, 0.055, 0.01),
    redEnamelMat
  );
  canopyStripe.position.set(0, 2.11, 0.28);
  entranceGroup.add(canopyStripe);

  // Thick organic snow pillow sitting on top of the entrance canopy
  const canopySnowGeo = createExtrudedRoundedRing(canopyW + 0.06, canopyD + 0.06, 0.37, 0.16, 0.12);
  const csPos = canopySnowGeo.attributes.position;
  for (let i = 0; i < csPos.count; i++) {
    const vx = csPos.getX(i);
    const vy = csPos.getY(i);
    const vz = csPos.getZ(i);
    if (vy > 0.08) {
      const puff = 0.042 * Math.cos(vx * 2.1) * Math.cos(vz * 2.5) + 0.02 * Math.sin(vx * 4.5 + vz * 3.8);
      csPos.setY(i, vy + puff);
    }
  }
  canopySnowGeo.computeVertexNormals();
  const canopySnow = new THREE.Mesh(canopySnowGeo, snowMat);
  canopySnow.position.set(0, 2.24, 0.28);
  canopySnow.castShadow = true;
  canopySnow.receiveShadow = true;
  entranceGroup.add(canopySnow);

  // Glowing dome porch lamp tucked underneath the awning
  const porchGlobe = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 16, 12, 0, Math.PI * 2, Math.PI * 0.35, Math.PI * 0.65),
    warmBulbMat
  );
  porchGlobe.position.set(0, 2.02, 0.32);
  entranceGroup.add(porchGlobe);

  // 6. Iconic Neon "DINER" Marquee Sign + Art Deco Wing Tubes + Red/Chrome Top Fin Crown
  const signGroup = new THREE.Group();
  signGroup.name = 'DinerNeonSign';
  signGroup.position.set(0, fasciaTopY + 0.72, D / 2 + 0.06);
  root.add(signGroup);

  const signW = 2.95;
  const signH = 1.06;

  // Outer chrome bezel capsule
  const bezelGeo = new THREE.ExtrudeGeometry(createCapsuleShape(signW + 0.20, signH + 0.20), {
    depth: 0.26,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.05,
    bevelSegments: 4,
    curveSegments: 24,
  });
  bezelGeo.center();
  const signBezel = new THREE.Mesh(bezelGeo, chromeMat);
  signBezel.castShadow = true;
  signGroup.add(signBezel);

  // Inner recessed crimson backing capsule
  const faceGeo = new THREE.ShapeGeometry(createCapsuleShape(signW, signH), 24);
  // Normalize UVs cleanly into [0,1] for the DINER canvas texture
  faceGeo.computeBoundingBox();
  const fBox = faceGeo.boundingBox;
  const fPos = faceGeo.attributes.position;
  const fUv = new Float32Array(fPos.count * 2);
  for (let i = 0; i < fPos.count; i++) {
    fUv[i * 2] = (fPos.getX(i) - fBox.min.x) / (fBox.max.x - fBox.min.x);
    fUv[i * 2 + 1] = (fPos.getY(i) - fBox.min.y) / (fBox.max.y - fBox.min.y);
  }
  faceGeo.setAttribute('uv', new THREE.BufferAttribute(fUv, 2));

  const signFaceMat = new THREE.MeshStandardMaterial({
    map: textures.dinerSign.map,
    emissive: 0xffffff,
    emissiveMap: textures.dinerSign.emissiveMap,
    emissiveIntensity: 1.38,
    roughness: 0.28,
    metalness: 0.08,
  });

  const signFace = new THREE.Mesh(faceGeo, signFaceMat);
  signFace.position.z = 0.184;
  signGroup.add(signFace);

  // Symmetrical Art Deco horizontal wing neon bars on left & right of marquee
  const wingNeonBars = [];
  for (const s of [-1, 1]) {
    const wingHousingGeo = new THREE.ExtrudeGeometry(createCapsuleShape(1.18, 0.44), {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.035,
      bevelSegments: 3,
      curveSegments: 16,
    });
    wingHousingGeo.center();
    const wingHousing = new THREE.Mesh(wingHousingGeo, chromeMat);
    wingHousing.position.set(s * (signW / 2 + 0.46), 0.0, 0.01);
    wingHousing.castShadow = true;
    signGroup.add(wingHousing);

    // Recessed dark metallic channel so the glowing horizontal speed tubes pop sharply
    const wingBack = new THREE.Mesh(
      new THREE.BoxGeometry(0.98, 0.28, 0.04),
      darkMetalMat
    );
    wingBack.position.set(s * (signW / 2 + 0.46), 0.0, 0.105);
    signGroup.add(wingBack);

    // Two glowing neon horizontal speed lines per wing sitting proudly in front
    for (const row of [-0.072, 0.072]) {
      const len = row > 0 ? 0.78 : 0.62;
      const bar = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.034, len, 6, 10),
        neonBarMat
      );
      bar.rotation.z = Math.PI / 2;
      bar.position.set(s * (signW / 2 + 0.44 - (row < 0 ? 0.06 : 0)), row, 0.145);
      signGroup.add(bar);
      wingNeonBars.push(bar);
    }

    // Little dusting of snow on top of each wing housing
    const wingSnow = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.075, 0.82, 6, 10),
      snowMat
    );
    wingSnow.rotation.z = Math.PI / 2;
    wingSnow.scale.set(1, 0.6, 1.0);
    wingSnow.position.set(s * (signW / 2 + 0.46), 0.24, 0.0);
    signGroup.add(wingSnow);
  }

  // Three vertical retro streamlined red & chrome fins crowning the top of the DINER sign
  const crownGroup = new THREE.Group();
  crownGroup.position.set(0, signH / 2 + 0.24, 0);
  signGroup.add(crownGroup);

  const finSpecs = [
    { x: -0.34, h: 0.44, d: 0.36 },
    { x: 0.0, h: 0.56, d: 0.44 },
    { x: 0.34, h: 0.44, d: 0.36 },
  ];
  for (const f of finSpecs) {
    const fin = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.11, f.h - 0.18, 8, 12),
      redEnamelMat
    );
    fin.scale.set(0.92, 1, 1.45);
    fin.position.set(f.x, (f.h - 0.44) * 0.5, 0);
    fin.castShadow = true;
    crownGroup.add(fin);

    const trim = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.032, f.h - 0.12, 6, 10),
      chromeMat
    );
    trim.position.set(f.x, (f.h - 0.44) * 0.5, 0.15);
    crownGroup.add(trim);
  }

  // Fluffy snow cap nestled organically atop the red crown fins + snow tucked along bezel shoulder
  const crownSnowGeo = new THREE.CapsuleGeometry(0.15, 0.62, 10, 14);
  crownSnowGeo.rotateZ(Math.PI / 2);
  displaceSnowGeometry(crownSnowGeo, { amount: 0.028, freq: 8.0, seed: 33 });
  const crownSnow = new THREE.Mesh(crownSnowGeo, snowMat);
  crownSnow.scale.set(1, 0.80, 1.35);
  crownSnow.position.set(0, 0.28, 0.01);
  crownSnow.castShadow = true;
  crownSnow.receiveShadow = true;
  crownGroup.add(crownSnow);

  // Subtle snow puffs nestled along upper chrome bezel shoulders flanking the red fins
  for (const s of [-1, 1]) {
    const shGeo = new THREE.CapsuleGeometry(0.08, 0.56, 6, 10);
    shGeo.rotateZ(Math.PI / 2);
    displaceSnowGeometry(shGeo, { amount: 0.018, freq: 9.0, seed: 37 + s });
    const shSnow = new THREE.Mesh(shGeo, snowMat);
    shSnow.scale.set(1, 0.65, 1.15);
    shSnow.position.set(s * 0.92, signH / 2 + 0.10, -0.02);
    shSnow.receiveShadow = true;
    signGroup.add(shSnow);
  }

  // Rear structural steel struts bracing the DINER marquee onto the diner roof
  for (const sx of [-1.05, 0, 1.05]) {
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.72), darkMetalMat);
    strut.position.set(sx, -0.18, -0.40);
    strut.rotation.x = 0.48;
    strut.castShadow = true;
    signGroup.add(strut);
  }

  // 7. Rooftop Industrial Props: Detailed HVAC Louver Unit + Stainless Smokestack Chimney (Back-Right)
  const roofY = fasciaTopY + 0.22;

  // HVAC louver unit with mounting frame, top trim bezel, sculpted overhanging snow pillow & tiny corner icicles
  const hvacGroup = new THREE.Group();
  hvacGroup.position.set(2.38, roofY, -1.18);
  root.add(hvacGroup);

  const louverMat = new THREE.MeshStandardMaterial({
    color: 0xaab8c9,
    map: textures.louver.map,
    bumpMap: textures.louver.bumpMap,
    bumpScale: 0.045,
    roughness: 0.46,
    metalness: 0.68,
  });
  const hvacSideMat = new THREE.MeshStandardMaterial({
    color: 0x8998ac,
    roughness: 0.44,
    metalness: 0.72,
  });

  // Mounting curb & corner rails
  const hvacCurb = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.14, 1.12), darkMetalMat);
  hvacCurb.position.y = 0.07;
  hvacGroup.add(hvacCurb);

  const hvacBox = new THREE.Mesh(
    new THREE.BoxGeometry(1.18, 0.86, 1.06),
    [louverMat, hvacSideMat, hvacSideMat, hvacSideMat, louverMat, hvacSideMat]
  );
  hvacBox.position.y = 0.48;
  hvacBox.castShadow = true;
  hvacBox.receiveShadow = true;
  hvacGroup.add(hvacBox);

  // Rolled top metal lid rim
  const hvacRim = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.06, 1.13), chromeMat);
  hvacRim.position.y = 0.91;
  hvacRim.castShadow = true;
  hvacGroup.add(hvacRim);

  // Sculpted organic overhanging snow cushion atop the HVAC unit
  const hvacSnowGeo = createExtrudedRoundedRing(1.24, 1.12, 0.18, 0.16, 0.11);
  const hsPos = hvacSnowGeo.attributes.position;
  for (let i = 0; i < hsPos.count; i++) {
    const vx = hsPos.getX(i);
    const vy = hsPos.getY(i);
    const vz = hsPos.getZ(i);
    if (vy > 0.08) {
      const dome = 0.07 * Math.cos(vx * 1.9) * Math.cos(vz * 2.1) + 0.025 * Math.sin(vx * 4.2 - vz * 3.8);
      hsPos.setY(i, vy + dome);
    }
  }
  hvacSnowGeo.computeVertexNormals();
  const hvacSnow = new THREE.Mesh(hvacSnowGeo, snowMat);
  hvacSnow.position.y = 0.92;
  hvacSnow.castShadow = true;
  hvacSnow.receiveShadow = true;
  hvacGroup.add(hvacSnow);

  // Tiny icicles hanging off the HVAC snow lip
  const hvacIcicleCoords = [
    [0.61, 0.88, 0.35, 0.13],
    [0.61, 0.88, 0.24, 0.09],
    [0.32, 0.88, 0.56, 0.12],
    [-0.18, 0.88, 0.56, 0.10],
  ];
  for (const [hx, hy, hz, hlen] of hvacIcicleCoords) {
    const hic = new THREE.Mesh(icicleGeo, icicleMat);
    hic.position.set(hx, hy - hlen * 0.5, hz);
    hic.scale.set(0.72, hlen, 0.72);
    hvacGroup.add(hic);
  }

  // Stainless Smokestack Chimney beside HVAC with bolted flange, rain-cap standoffs & snow crown
  const chimneyGroup = new THREE.Group();
  chimneyGroup.position.set(1.25, roofY, -1.32);
  root.add(chimneyGroup);

  const stackFlange = new THREE.Mesh(
    new THREE.CylinderGeometry(0.35, 0.38, 0.10, 18),
    darkMetalMat
  );
  stackFlange.position.y = 0.05;
  chimneyGroup.add(stackFlange);

  const stackBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.26, 0.32, 0.24, 16),
    darkMetalMat
  );
  stackBase.position.y = 0.20;
  chimneyGroup.add(stackBase);

  const stackPipe = new THREE.Mesh(
    new THREE.CylinderGeometry(0.20, 0.21, 0.88, 18),
    steelMat
  );
  stackPipe.position.y = 0.66;
  stackPipe.castShadow = true;
  chimneyGroup.add(stackPipe);

  // Dark inner flue bore so smoke rises cleanly from inside the chimney
  const flueInner = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.16, 0.08, 14),
    new THREE.MeshStandardMaterial({ color: 0x101318, roughness: 1 })
  );
  flueInner.position.y = 1.08;
  chimneyGroup.add(flueInner);

  // Two chrome reinforcement clamp rings
  for (const cy of [0.58, 0.92]) {
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.215, 0.025, 8, 18), chromeMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = cy;
    chimneyGroup.add(collar);
  }

  // Three slim standoffs supporting the raised rain cap (leaving a realistic smoke vent gap!)
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.18, 6), chromeMat);
    post.position.set(Math.cos(a) * 0.16, 1.15, Math.sin(a) * 0.16);
    chimneyGroup.add(post);
  }

  const stackCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.30, 0.09, 18),
    chromeMat
  );
  stackCap.position.y = 1.24;
  stackCap.castShadow = true;
  chimneyGroup.add(stackCap);

  // Organic little snow mound resting on the chimney rain cap
  const capSnowGeo = new THREE.SphereGeometry(0.24, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.56);
  displaceSnowGeometry(capSnowGeo, { amount: 0.024, freq: 8.5, seed: 64 });
  const capSnow = new THREE.Mesh(capSnowGeo, snowMat);
  capSnow.scale.set(1.06, 0.45, 1.06);
  capSnow.position.y = 1.27;
  capSnow.castShadow = true;
  capSnow.receiveShadow = true;
  chimneyGroup.add(capSnow);

  // Secondary short roof vent stub next to chimney with small frosted snow ring
  const ventStub = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.095, 0.34, 12),
    darkMetalMat
  );
  ventStub.position.set(-0.56, 0.17, 0.22);
  ventStub.castShadow = true;
  chimneyGroup.add(ventStub);

  const ventCap = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.05, 12), chromeMat);
  ventCap.position.set(-0.56, 0.36, 0.22);
  chimneyGroup.add(ventCap);

  const ventSnow = new THREE.Mesh(
    new THREE.SphereGeometry(0.10, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.52),
    snowMat
  );
  ventSnow.scale.set(1.0, 0.48, 1.0);
  ventSnow.position.set(-0.56, 0.38, 0.22);
  chimneyGroup.add(ventSnow);

  // 8. Warm Detailed Interior (Fully visible through panoramic windows!)
  const interior = buildInterior(W, D, winBottomY, winTopY, textures, warmBulbMat, chromeMat);
  root.add(interior);

  // World position of chimney top for smoke emitter
  const chimneyWorldPos = new THREE.Vector3(
    DINER_CENTER.x + 1.25,
    baseY + roofY + 1.24,
    DINER_CENTER.z - 1.32
  );

  return {
    group: root,
    signFaceMat,
    neonBarMat,
    warmBulbMat,
    chimneyWorldPos,
  };
}

function buildInterior(W, D, winBottomY, winTopY, textures, warmBulbMat, chromeMat) {
  const group = new THREE.Group();
  group.name = 'DinerInterior';

  // 1. Glossy retro checkerboard tile floor + entrance welcome mat
  const floorMat = new THREE.MeshStandardMaterial({
    map: textures.checker.map,
    roughness: 0.34,
    metalness: 0.08,
  });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.5, D - 0.5), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0.12;
  floor.receiveShadow = true;
  group.add(floor);

  // Deep burgundy ribbed rubber welcome mat just inside the double glass doors
  const matMesh = new THREE.Mesh(
    new THREE.BoxGeometry(1.38, 0.015, 0.62),
    new THREE.MeshStandardMaterial({ color: 0x5d1d22, roughness: 0.94 })
  );
  matMesh.position.set(0, 0.128, D / 2 - 0.58);
  group.add(matMesh);

  // Warm illuminated paneled ceiling with subtle chrome ceiling strips
  const ceiling = new THREE.Mesh(
    new THREE.PlaneGeometry(W - 0.4, D - 0.4),
    new THREE.MeshStandardMaterial({
      color: 0xffdfae,
      emissive: 0xffa644,
      emissiveIntensity: 0.34,
      roughness: 0.78,
    })
  );
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.y = winTopY - 0.02;
  group.add(ceiling);

  // 2. Detailed Back Wall + Glowing Kitchen Pass-Through Window + Backbar Prep Shelf
  const backWallMat = new THREE.MeshStandardMaterial({
    map: textures.interiorWall,
    emissive: 0x5c3416,
    emissiveIntensity: 0.34,
    roughness: 0.68,
  });
  const innerBack = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.7, 2.02), backWallMat);
  innerBack.position.set(0, 1.12, -D / 2 + 0.28);
  group.add(innerBack);

  const darkTrimMat = new THREE.MeshStandardMaterial({ color: 0x2b323d, roughness: 0.48, metalness: 0.65 });
  const redVinylMat = new THREE.MeshStandardMaterial({
    color: 0xb81f26,
    emissive: 0x3b0709,
    emissiveIntensity: 0.24,
    roughness: 0.34,
    metalness: 0.08,
  });
  const creamPipingMat = new THREE.MeshStandardMaterial({
    color: 0xfff2dc,
    emissive: 0x38200c,
    emissiveIntensity: 0.16,
    roughness: 0.36,
  });
  const tableTopMat = new THREE.MeshStandardMaterial({
    color: 0xfff1d6,
    emissive: 0x452810,
    emissiveIntensity: 0.2,
    roughness: 0.24,
    metalness: 0.06,
  });
  const ceramicMat = new THREE.MeshStandardMaterial({ color: 0xfff8ec, roughness: 0.22, metalness: 0.05 });
  const clearGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xe8f4ff,
    transparent: true,
    opacity: 0.36,
    roughness: 0.06,
    metalness: 0.08,
    reflectivity: 0.9,
    depthWrite: false,
  });

  // Glowing stainless kitchen pass-through window centered on the back wall
  const passGroup = new THREE.Group();
  passGroup.position.set(0, 1.18, -D / 2 + 0.32);
  group.add(passGroup);

  const passGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.42, 0.62),
    new THREE.MeshStandardMaterial({
      color: 0xfff2cf,
      emissive: 0xffb347,
      emissiveIntensity: 1.35,
      roughness: 0.3,
    })
  );
  passGroup.add(passGlow);

  // Chrome frame & stainless serving shelf on kitchen pass-through
  const passFrameTop = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.08, 0.14), chromeMat);
  passFrameTop.position.set(0, 0.34, 0.04);
  passGroup.add(passFrameTop);
  const passShelf = new THREE.Mesh(new THREE.BoxGeometry(1.58, 0.06, 0.24), chromeMat);
  passShelf.position.set(0, -0.33, 0.09);
  passGroup.add(passShelf);
  for (const s of [-1, 1]) {
    const sidePost = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.72, 0.12), chromeMat);
    sidePost.position.set(s * 0.75, 0, 0.04);
    passGroup.add(sidePost);
  }
  // Tiny stainless kitchen heat-lamp hood above pass-through + order ticket rail + plates waiting!
  const hood = new THREE.Mesh(new THREE.BoxGeometry(1.46, 0.12, 0.26), chromeMat);
  hood.position.set(0, 0.43, 0.10);
  passGroup.add(hood);
  for (const px of [-0.34, 0.28]) {
    const readyPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.09, 0.025, 12), ceramicMat);
    readyPlate.position.set(px, -0.28, 0.11);
    passGroup.add(readyPlate);
  }

  // Backbar stainless prep credenza & chrome mug shelf behind main counter
  const backCounter = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.78, 0.40), darkTrimMat);
  backCounter.position.set(0, 0.51, -D / 2 + 0.52);
  group.add(backCounter);
  const backTop = new THREE.Mesh(new THREE.BoxGeometry(4.46, 0.05, 0.44), chromeMat);
  backTop.position.set(0, 0.92, -D / 2 + 0.52);
  group.add(backTop);

  // Stacked white diner coffee mugs & retro chrome milkshake mixer on backbar
  for (let m = 0; m < 6; m++) {
    const mx = -1.65 + m * 0.18;
    const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.038, 0.075, 10), ceramicMat);
    mug.position.set(mx, 0.985, -D / 2 + 0.52);
    group.add(mug);
    if (m % 2 === 0) {
      const mug2 = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.038, 0.075, 10), ceramicMat);
      mug2.position.set(mx, 1.06, -D / 2 + 0.52);
      group.add(mug2);
    }
  }
  // Chrome milkshake spindle mixer on right backbar
  const mixerBase = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.04, 0.18), chromeMat);
  mixerBase.position.set(1.52, 0.96, -D / 2 + 0.52);
  group.add(mixerBase);
  const mixerCol = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.34, 10), chromeMat);
  mixerCol.position.set(1.52, 1.14, -D / 2 + 0.48);
  group.add(mixerCol);
  const mixerCup = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.042, 0.16, 10), chromeMat);
  mixerCup.position.set(1.52, 1.07, -D / 2 + 0.56);
  group.add(mixerCup);

  // 3. Classic 1950s Red-and-Chrome Main Service Counter + 6 Swivel Stools + Counter Props
  const counterGroup = new THREE.Group();
  counterGroup.position.set(0, 0.12, -0.88);
  group.add(counterGroup);

  const counterBody = new THREE.Mesh(
    new THREE.BoxGeometry(4.65, 0.86, 0.58),
    new THREE.MeshStandardMaterial({ color: 0x9c1b22, roughness: 0.32, metalness: 0.15 })
  );
  counterBody.position.set(0, 0.43, 0);
  counterGroup.add(counterBody);

  // Parallel chrome Art Deco accent strips along front of service counter
  for (const sy of [0.22, 0.58, 0.72]) {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(4.70, 0.035, 0.60), chromeMat);
    strip.position.set(0, sy, 0);
    counterGroup.add(strip);
  }

  // Glossy cream Formica counter top with ribbed chrome rim
  const counterTop = new THREE.Mesh(new THREE.BoxGeometry(4.82, 0.075, 0.78), tableTopMat);
  counterTop.position.set(0, 0.90, 0.04);
  counterGroup.add(counterTop);
  const counterRim = new THREE.Mesh(new THREE.BoxGeometry(4.85, 0.045, 0.80), chromeMat);
  counterRim.position.set(0, 0.895, 0.04);
  counterGroup.add(counterRim);

  // Chrome foot rail running along front base of counter
  const footRail = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 4.60, 10), chromeMat);
  footRail.rotation.z = Math.PI / 2;
  footRail.position.set(0, 0.14, 0.44);
  counterGroup.add(footRail);

  // Countertop Prop 1: Iconic Glass Dome Pie Stand (with golden lattice cherry pie inside!)
  const pieStand = new THREE.Group();
  pieStand.position.set(-0.62, 0.94, 0.02);
  counterGroup.add(pieStand);
  const standFoot = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.10, 0.10, 12), chromeMat);
  standFoot.position.y = 0.05;
  pieStand.add(standFoot);
  const standPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.20, 0.025, 18), ceramicMat);
  standPlate.position.y = 0.11;
  pieStand.add(standPlate);
  const pieCrust = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.14, 0.06, 16),
    new THREE.MeshStandardMaterial({ color: 0xd99442, roughness: 0.72 })
  );
  pieCrust.position.y = 0.15;
  pieStand.add(pieCrust);
  const pieFilling = new THREE.Mesh(
    new THREE.CylinderGeometry(0.135, 0.135, 0.02, 16),
    new THREE.MeshStandardMaterial({ color: 0x9e1622, roughness: 0.35 })
  );
  pieFilling.position.y = 0.18;
  pieStand.add(pieFilling);
  const pieDome = new THREE.Mesh(
    new THREE.SphereGeometry(0.20, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.54),
    clearGlassMat
  );
  pieDome.position.y = 0.12;
  pieStand.add(pieDome);
  const domeKnob = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 8), clearGlassMat);
  domeKnob.position.y = 0.33;
  pieStand.add(domeKnob);

  // Countertop Prop 2: Chrome Dual-Carafe Coffee Brewer (filled with rich dark coffee!)
  const brewer = new THREE.Group();
  brewer.position.set(-1.68, 0.94, -0.08);
  counterGroup.add(brewer);
  const brewerBase = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.06, 0.26), darkTrimMat);
  brewerBase.position.y = 0.03;
  brewer.add(brewerBase);
  const brewerBack = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.36, 0.12), chromeMat);
  brewerBack.position.set(0, 0.22, -0.06);
  brewer.add(brewerBack);
  const brewerTop = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.08, 0.26), chromeMat);
  brewerTop.position.set(0, 0.40, 0);
  brewer.add(brewerTop);
  const coffeeLiquidMat = new THREE.MeshStandardMaterial({ color: 0x2a1208, roughness: 0.18, metalness: 0.1 });
  for (const cx of [-0.12, 0.12]) {
    const pot = new THREE.Mesh(new THREE.SphereGeometry(0.082, 12, 10), clearGlassMat);
    pot.position.set(cx, 0.14, 0.05);
    brewer.add(pot);
    const coffee = new THREE.Mesh(
      new THREE.SphereGeometry(0.072, 12, 8, 0, Math.PI * 2, Math.PI * 0.42, Math.PI * 0.58),
      coffeeLiquidMat
    );
    coffee.position.set(cx, 0.138, 0.05);
    brewer.add(coffee);
  }

  // Countertop Prop 3: Vintage Chrome Cash Register at right end of counter
  const register = new THREE.Group();
  register.position.set(1.75, 0.94, 0.02);
  register.rotation.y = -0.25;
  counterGroup.add(register);
  const regBase = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.12, 0.34), chromeMat);
  regBase.position.y = 0.06;
  register.add(regBase);
  const regUpper = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.22, 0.22), chromeMat);
  regUpper.position.set(0, 0.22, -0.04);
  register.add(regUpper);
  const regDisplay = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.08, 0.05),
    new THREE.MeshStandardMaterial({ color: 0xfff0c4, emissive: 0xffa838, emissiveIntensity: 0.8 })
  );
  regDisplay.position.set(0, 0.35, -0.05);
  register.add(regDisplay);

  // Countertop Prop 4: Coffee mugs, napkin holders & sugar shakers along the counter
  for (const mx of [-0.08, 0.55, 1.05]) {
    const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.038, 0.08, 10), ceramicMat);
    mug.position.set(mx, 0.98, 0.18);
    counterGroup.add(mug);
    const saucer = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.06, 0.014, 12), ceramicMat);
    saucer.position.set(mx, 0.946, 0.18);
    counterGroup.add(saucer);
  }

  // Six Classic Retro Swivel Barstools (flared chrome base + footrest ring + red vinyl cushion w/ cream piping)
  for (let i = 0; i < 6; i++) {
    const sx = -1.95 + i * 0.78;
    const stool = new THREE.Group();
    stool.position.set(sx, 0, 0.62);

    const baseFoot = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.16, 0.08, 12), chromeMat);
    baseFoot.position.y = 0.04;
    stool.add(baseFoot);

    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.032, 0.56, 10), chromeMat);
    pole.position.y = 0.34;
    stool.add(pole);

    const footRing = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.014, 6, 16), chromeMat);
    footRing.rotation.x = Math.PI / 2;
    footRing.position.y = 0.24;
    stool.add(footRing);

    const cushion = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.178, 0.11, 16), redVinylMat);
    cushion.position.y = 0.65;
    stool.add(cushion);

    const piping = new THREE.Mesh(new THREE.TorusGeometry(0.182, 0.015, 6, 18), creamPipingMat);
    piping.rotation.x = Math.PI / 2;
    piping.position.y = 0.70;
    stool.add(piping);

    counterGroup.add(stool);
  }

  // 4. Glowing 1950s Wurlitzer Arch Jukebox tucked in the back-left corner!
  const jukebox = new THREE.Group();
  jukebox.position.set(-2.98, 0.12, -1.52);
  jukebox.rotation.y = 0.42;
  group.add(jukebox);

  const jukeFrontMat = new THREE.MeshStandardMaterial({
    map: textures.jukebox.map,
    emissive: 0xffffff,
    emissiveMap: textures.jukebox.emissiveMap,
    emissiveIntensity: 1.35,
    roughness: 0.25,
    metalness: 0.18,
  });
  const jukeWoodMat = new THREE.MeshStandardMaterial({ color: 0x562616, roughness: 0.42, metalness: 0.1 });
  const jukeBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 1.05, 0.46),
    [jukeWoodMat, jukeWoodMat, jukeWoodMat, jukeWoodMat, jukeFrontMat, jukeWoodMat]
  );
  jukeBody.position.y = 0.525;
  jukebox.add(jukeBody);

  const jukeArch = new THREE.Mesh(
    new THREE.CylinderGeometry(0.34, 0.34, 0.46, 18, 1, false, 0, Math.PI),
    jukeWoodMat
  );
  jukeArch.rotation.z = Math.PI / 2;
  jukeArch.rotation.x = Math.PI / 2;
  jukeArch.position.y = 1.05;
  jukebox.add(jukeArch);

  const jukeArchTube = new THREE.Mesh(
    new THREE.TorusGeometry(0.32, 0.032, 8, 20, Math.PI),
    new THREE.MeshStandardMaterial({ color: 0xffd27a, emissive: 0xff9b36, emissiveIntensity: 2.0 })
  );
  jukeArchTube.position.set(0, 1.04, 0.235);
  jukebox.add(jukeArchTube);

  // 5. Classic Glowing Neon "OPEN" Sign hanging inside the front-right window next to the entrance!
  const openSignGroup = new THREE.Group();
  openSignGroup.position.set(1.34, 1.38, D / 2 - 0.16);
  group.add(openSignGroup);

  const openSignMat = new THREE.MeshStandardMaterial({
    map: textures.openSign.map,
    emissive: 0xffffff,
    emissiveMap: textures.openSign.emissiveMap,
    emissiveIntensity: 1.45,
    roughness: 0.25,
  });
  const openBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.28, 0.045),
    [darkTrimMat, darkTrimMat, darkTrimMat, darkTrimMat, openSignMat, darkTrimMat]
  );
  openSignGroup.add(openBox);

  // Two thin suspension chains hanging the OPEN sign from window transom
  for (const sx of [-0.20, 0.20]) {
    const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.58, 5), chromeMat);
    chain.position.set(sx, 0.42, 0);
    openSignGroup.add(chain);
  }

  // 6. Sculpted Channeled Red Vinyl Diner Booths + Rich Late-Night Food & Drink Table Props
  const ketchupMat = new THREE.MeshStandardMaterial({ color: 0xd82520, roughness: 0.28 });
  const mustardMat = new THREE.MeshStandardMaterial({ color: 0xf2bf2c, roughness: 0.32 });
  const bunMat = new THREE.MeshStandardMaterial({ color: 0xd68c3e, roughness: 0.65 });
  const pancakeMat = new THREE.MeshStandardMaterial({ color: 0xc97b32, roughness: 0.68 });
  const pattyMat = new THREE.MeshStandardMaterial({ color: 0x4b2416, roughness: 0.78 });
  const butterMat = new THREE.MeshStandardMaterial({ color: 0xffe46b, roughness: 0.35 });
  const shakeMat = new THREE.MeshStandardMaterial({ color: 0xffa8bc, roughness: 0.25 });
  const menuRedMat = new THREE.MeshStandardMaterial({ color: 0xa61c24, roughness: 0.45 });

  function addBoothSet(cx, cz, rotY = 0, mealVariant = 0) {
    const b = new THREE.Group();
    b.position.set(cx, 0.12, cz);
    b.rotation.y = rotY;

    // Two facing tufted red vinyl banquettes with channeled vertical ribs, cream top piping & dark kickbase
    for (const dir of [-1, 1]) {
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.14, 0.86), darkTrimMat);
      base.position.set(dir * 0.54, 0.07, 0);
      b.add(base);

      // Plush rounded seat cushion
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.18, 0.88), redVinylMat);
      seat.position.set(dir * 0.51, 0.24, 0);
      b.add(seat);
      const seatFrontRoll = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.088, 0.88, 10), redVinylMat);
      seatFrontRoll.rotation.x = Math.PI / 2;
      seatFrontRoll.position.set(dir * 0.32, 0.24, 0);
      b.add(seatFrontRoll);

      // Backrest frame + 5 vertical tufted vinyl ribs
      const backFrame = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.72, 0.90), redVinylMat);
      backFrame.position.set(dir * 0.69, 0.54, 0);
      b.add(backFrame);

      for (let r = 0; r < 5; r++) {
        const rz = -0.34 + r * 0.17;
        const rib = new THREE.Mesh(new THREE.CapsuleGeometry(0.052, 0.52, 5, 8), redVinylMat);
        rib.position.set(dir * 0.635, 0.55, rz);
        b.add(rib);
      }

      // Rounded top bolster & cream piping trim
      const topBolster = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.90, 10), redVinylMat);
      topBolster.rotation.x = Math.PI / 2;
      topBolster.position.set(dir * 0.665, 0.90, 0);
      b.add(topBolster);

      const topPiping = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.91, 8), creamPipingMat);
      topPiping.rotation.x = Math.PI / 2;
      topPiping.position.set(dir * 0.61, 0.92, 0);
      b.add(topPiping);
    }

    // Center diner table: flared chrome pedestal base + Formica top + double chrome speed-rim
    const pedBase = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.18, 0.07, 12), chromeMat);
    pedBase.position.set(0, 0.035, 0);
    b.add(pedBase);

    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.052, 0.66, 10), chromeMat);
    leg.position.set(0, 0.36, 0);
    b.add(leg);

    const top = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.058, 0.86), tableTopMat);
    top.position.set(0, 0.70, 0);
    b.add(top);

    const chromeRim = new THREE.Mesh(new THREE.BoxGeometry(0.605, 0.042, 0.885), chromeMat);
    chromeRim.position.set(0, 0.696, 0);
    b.add(chromeRim);

    // Classic tabletop staples: ketchup, mustard, chrome napkin dispenser, salt/pepper & menu stand
    const ketchup = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.03, 0.14, 8), ketchupMat);
    ketchup.position.set(-0.14, 0.80, 0.28);
    b.add(ketchup);

    const mustard = new THREE.Mesh(new THREE.CylinderGeometry(0.021, 0.028, 0.13, 8), mustardMat);
    mustard.position.set(-0.04, 0.795, 0.31);
    b.add(mustard);

    const napkin = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.11, 0.048), chromeMat);
    napkin.position.set(0.11, 0.785, 0.28);
    b.add(napkin);

    const salt = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.018, 0.06, 8), ceramicMat);
    salt.position.set(0.03, 0.76, 0.23);
    b.add(salt);

    // Unique late-night diner meal per table!
    const ty = 0.73;
    if (mealVariant % 3 === 0) {
      // Stack of golden pancakes with melting butter pat + coffee mug
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.10, 0.018, 14), ceramicMat);
      plate.position.set(0.04, ty + 0.009, -0.08);
      b.add(plate);
      for (let p = 0; p < 3; p++) {
        const cake = new THREE.Mesh(new THREE.CylinderGeometry(0.092 - p * 0.005, 0.094, 0.018, 14), pancakeMat);
        cake.position.set(0.04, ty + 0.026 + p * 0.018, -0.08);
        b.add(cake);
      }
      const butter = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.016, 0.042), butterMat);
      butter.position.set(0.04, ty + 0.08, -0.08);
      b.add(butter);

      const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.034, 0.072, 10), ceramicMat);
      mug.position.set(-0.14, ty + 0.036, -0.18);
      b.add(mug);
    } else if (mealVariant % 3 === 1) {
      // Classic cheeseburger on white plate + tall strawberry milkshake glass
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.10, 0.018, 14), ceramicMat);
      plate.position.set(-0.05, ty + 0.009, -0.06);
      b.add(plate);
      const botBun = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.064, 0.024, 12), bunMat);
      botBun.position.set(-0.05, ty + 0.028, -0.06);
      b.add(botBun);
      const patty = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.022, 12), pattyMat);
      patty.position.set(-0.05, ty + 0.048, -0.06);
      b.add(patty);
      const cheese = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.01, 0.11), butterMat);
      cheese.rotation.y = 0.4;
      cheese.position.set(-0.05, ty + 0.062, -0.06);
      b.add(cheese);
      const topBun = new THREE.Mesh(
        new THREE.SphereGeometry(0.068, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55),
        bunMat
      );
      topBun.position.set(-0.05, ty + 0.065, -0.06);
      b.add(topBun);

      // Tall strawberry milkshake + straw
      const shake = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.028, 0.15, 10), shakeMat);
      shake.position.set(0.13, ty + 0.075, -0.18);
      b.add(shake);
      const straw = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.21, 5), ketchupMat);
      straw.position.set(0.14, ty + 0.12, -0.18);
      straw.rotation.z = -0.18;
      b.add(straw);
    } else {
      // Cherry pie slice + folded red menu card + two coffee mugs
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.09, 0.018, 12), ceramicMat);
      plate.position.set(0.06, ty + 0.009, -0.04);
      b.add(plate);
      const pieSlice = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.05, 3), bunMat);
      pieSlice.rotation.x = Math.PI / 2;
      pieSlice.position.set(0.06, ty + 0.038, -0.04);
      b.add(pieSlice);

      const menuCard = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.14, 0.10), menuRedMat);
      menuCard.position.set(-0.14, ty + 0.07, -0.22);
      menuCard.rotation.y = 0.35;
      b.add(menuCard);

      for (const [mx, mz] of [[-0.12, 0.02], [0.12, -0.22]]) {
        const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.034, 0.072, 10), ceramicMat);
        mug.position.set(mx, ty + 0.036, mz);
        b.add(mug);
      }
    }

    group.add(b);
  }

  // Left front window booths (2 cozy booth sets)
  addBoothSet(-2.95, 1.34, 0, 0);
  addBoothSet(-1.62, 1.34, 0, 1);

  // Right front window booths (2 cozy booth sets)
  addBoothSet(1.62, 1.34, 0, 1);
  addBoothSet(2.95, 1.34, 0, 0);

  // Right side window booth (visible from the isometric right-hand side!)
  addBoothSet(3.15, -0.35, Math.PI / 2, 2);

  // Left side window booth
  addBoothSet(-3.15, -0.35, Math.PI / 2, 2);

  // 7. Upgraded Warm Hanging Retro Pendant Lamps (chrome canopy + brass neck + warm glowing glass dome)
  const shadeMat = new THREE.MeshStandardMaterial({
    color: 0xffd078,
    emissive: 0xff8c24,
    emissiveIntensity: 1.25,
    roughness: 0.30,
    side: THREE.DoubleSide,
  });

  const lampPositions = [
    // Front left 3 bays
    [-3.18, 1.56],
    [-2.24, 1.56],
    [-1.34, 1.56],
    // Front right 3 bays
    [1.34, 1.56],
    [2.24, 1.56],
    [3.18, 1.56],
    // Right side window 3 bays
    [3.38, 0.72],
    [3.38, -0.18],
    [3.38, -1.08],
    // Left side window 2 bays
    [-3.38, 0.45],
    [-3.38, -0.75],
    // Center entry & counter pendant lamps
    [0.0, 0.85],
    [-1.15, -0.78],
    [1.15, -0.78],
  ];

  const canopyGeo = new THREE.CylinderGeometry(0.055, 0.075, 0.035, 10);
  const rodGeo = new THREE.CylinderGeometry(0.013, 0.013, 0.28, 6);
  const neckGeo = new THREE.CylinderGeometry(0.032, 0.052, 0.06, 10);
  const shadeGeo = new THREE.SphereGeometry(0.18, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.56);
  const bulbGeo = new THREE.SphereGeometry(0.095, 12, 10);

  for (const [lx, lz] of lampPositions) {
    const lamp = new THREE.Group();
    lamp.position.set(lx, winTopY - 0.02, lz);

    const canopy = new THREE.Mesh(canopyGeo, chromeMat);
    canopy.position.y = -0.018;
    lamp.add(canopy);

    const rod = new THREE.Mesh(rodGeo, chromeMat);
    rod.position.y = -0.16;
    lamp.add(rod);

    const neck = new THREE.Mesh(neckGeo, chromeMat);
    neck.position.y = -0.30;
    lamp.add(neck);

    const shade = new THREE.Mesh(shadeGeo, shadeMat);
    shade.position.y = -0.34;
    lamp.add(shade);

    const bulb = new THREE.Mesh(bulbGeo, warmBulbMat);
    bulb.position.y = -0.38;
    lamp.add(bulb);

    group.add(lamp);
  }

  return group;
}
