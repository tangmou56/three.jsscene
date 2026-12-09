import * as THREE from 'three';

// ---- Deterministic 2D Smooth Value Noise + FBM ----
function hash2(ix, iz, seed = 0) {
  let n = Math.imul(ix, 374761393) + Math.imul(iz, 668265263) + Math.imul(seed, 1442695041);
  n = (n ^ (n >>> 13)) | 0;
  n = Math.imul(n, 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

export function noise2D(x, z, seed = 1) {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uz = fz * fz * (3 - 2 * fz);

  const a = hash2(ix, iz, seed);
  const b = hash2(ix + 1, iz, seed);
  const c = hash2(ix, iz + 1, seed);
  const d = hash2(ix + 1, iz + 1, seed);

  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
}

export function fbm2D(x, z, seed = 1, octaves = 4) {
  let value = 0;
  let amp = 0.5;
  let freq = 1.0;
  let norm = 0;
  for (let o = 0; o < octaves; o++) {
    value += amp * noise2D(x * freq, z * freq, seed + o * 31);
    norm += amp;
    amp *= 0.5;
    freq *= 2.04;
  }
  return value / norm; // [0, 1]
}

const COLOR_SLUSH = new THREE.Color(0x889eb8);
const COLOR_MID = new THREE.Color(0xcbd8ea);
const COLOR_CREST = new THREE.Color(0xf0f6ff);

function assignSnowVertexColor(outColor, height, maxExpected) {
  const t = THREE.MathUtils.clamp(height / Math.max(maxExpected, 0.04), 0, 1);
  if (t < 0.28) {
    outColor.copy(COLOR_SLUSH).lerp(COLOR_MID, t / 0.28);
  } else {
    outColor.copy(COLOR_MID).lerp(COLOR_CREST, (t - 0.28) / 0.72);
  }
}

/**
 * High-resolution sculpted 3D snow blanket over any rectangular area (width x depth).
 * - Uses world-scale 1:1 planar UVs (zero texture stretching!)
 * - Where heightFn(lx, lz) <= 0, mesh drops smoothly below surface (-0.022) so underlying
 *   concrete slabs, wet asphalt, or dark roof tar peek through natural jagged snow edges!
 * - Removes triangles completely below ground to keep draw calls & overdraw super clean!
 */
export function createSnowField({
  width,
  depth,
  segX = 48,
  segZ = 48,
  heightFn,
  mats,
  uvScale = 0.55,
  worldOffsetX = 0,
  worldOffsetZ = 0,
  maxColorHeight = 0.16,
  material = null,
}) {
  const cols = segX + 1;
  const rows = segZ + 1;
  const heights = new Float32Array(cols * rows);

  // Sample heights
  for (let iz = 0; iz < rows; iz++) {
    const lz = (iz / segZ - 0.5) * depth;
    for (let ix = 0; ix < cols; ix++) {
      const lx = (ix / segX - 0.5) * width;
      heights[iz * cols + ix] = heightFn(lx, lz);
    }
  }

  // Build vertex buffers
  const positions = new Float32Array(cols * rows * 3);
  const uvs = new Float32Array(cols * rows * 2);
  const colors = new Float32Array(cols * rows * 3);
  const tmpCol = new THREE.Color();

  for (let iz = 0; iz < rows; iz++) {
    const lz = (iz / segZ - 0.5) * depth;
    for (let ix = 0; ix < cols; ix++) {
      const lx = (ix / segX - 0.5) * width;
      const idx = iz * cols + ix;
      const rawH = heights[idx];
      // Soft pillowed rounding right where snow edge meets concrete (height near 0)
      let y;
      if (rawH > 0) {
        y = Math.pow(rawH, 0.82) * Math.pow(maxColorHeight, 0.18) * 0.92 + 0.006;
      } else {
        // Tuck cleanly below surface so edges slope gently into concrete/asphalt
        y = Math.max(-0.032, rawH * 0.45 - 0.008);
      }

      positions[idx * 3] = lx;
      positions[idx * 3 + 1] = y;
      positions[idx * 3 + 2] = lz;

      // TRUE 1:1 world-scale UVs (never stretched!)
      uvs[idx * 2] = (lx + worldOffsetX) * uvScale;
      uvs[idx * 2 + 1] = (lz + worldOffsetZ) * uvScale;

      assignSnowVertexColor(tmpCol, Math.max(0, y), maxColorHeight);
      colors[idx * 3] = tmpCol.r;
      colors[idx * 3 + 1] = tmpCol.g;
      colors[idx * 3 + 2] = tmpCol.b;
    }
  }

  // Only emit triangles that have at least one vertex visibly above ground (eliminates buried waste!)
  const indices = [];
  for (let iz = 0; iz < segZ; iz++) {
    for (let ix = 0; ix < segX; ix++) {
      const a = iz * cols + ix;
      const b = a + 1;
      const c = a + cols;
      const d = c + 1;
      const ha = heights[a];
      const hb = heights[b];
      const hc = heights[c];
      const hd = heights[d];

      if (ha > -0.012 || hb > -0.012 || hc > -0.012) {
        indices.push(a, c, b);
      }
      if (hb > -0.012 || hc > -0.012 || hd > -0.012) {
        indices.push(b, c, d);
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();

  const mesh = new THREE.Mesh(geo, material || mats.snowVertex);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/**
 * Hand-sculpted organic 3D snow ridge for ledges, window sills, stone lintels,
 * cornices, brick parapets, stoop treads, and fire-escape rails.
 * - Subdivided rounded cushion with FBM uneven height & irregular overhanging edge
 * - World-scale 1:1 UVs (never stretched along long cornices or short window sills!)
 */
export function createSnowLedge({
  length = 1.2,
  width = 0.24,
  thickness = 0.085,
  mats,
  seed = 1,
  overhang = 0.025,
  cornerPile = 0.0, // extra thickness piled near left/right ends (great for window sills & stair treads!)
  uvScale = 0.75,
}) {
  const segL = Math.max(10, Math.min(44, Math.round(length * 9)));
  const segW = 6;
  const geo = new THREE.BoxGeometry(length, thickness, width, segL, 2, segW);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  const colors = new Float32Array(pos.count * 3);
  const tmpCol = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i); // in [-thickness/2, +thickness/2]
    let z = pos.getZ(i); // in [-width/2, +width/2]

    const nx = x / (length / 2); // [-1, 1]
    const nz = z / (width / 2);  // [-1, 1]
    const isTop = y > 0;
    const isMid = Math.abs(y) < thickness * 0.1;

    // Multi-octave uneven drift variation along the ledge
    const n1 = fbm2D(x * 1.45 + seed * 3.1, z * 1.85 + seed * 1.7, seed, 3);
    const n2 = noise2D(x * 3.8 - seed * 2.1, z * 3.2, seed + 19);

    // Taper smoothly at ends so the snow cushion hugs the ledge instead of looking like a brick
    const endTaper = 1 - Math.pow(Math.abs(nx), 4.5) * 0.72;
    const edgeTaper = 1 - Math.pow(Math.abs(nz), 2.4) * 0.62;
    const cornerBoost = 1 + cornerPile * Math.pow(Math.abs(nx), 1.8);

    const localH = thickness * (0.48 + n1 * 0.85) * endTaper * cornerBoost;

    if (isTop) {
      y = localH * edgeTaper;
    } else if (isMid) {
      y = localH * 0.38 * edgeTaper;
      // Irregular fluffy belly bulge & slight overhang along front (+Z)
      z += nz * overhang * (0.4 + n2 * 0.9) * endTaper;
    } else {
      y = -0.008;
      // Tuck base slightly inward so top pillows softly over the stone edge
      z *= 0.92;
      x *= 0.985;
    }

    // Subtle organic wave along front lip
    if (nz > 0.3) {
      z += (n1 - 0.45) * width * 0.24 * endTaper;
    }

    pos.setXYZ(i, x, y, z);

    // 1:1 world-scale UVs!
    uv.setXY(i, x * uvScale + seed * 0.37, (z + y) * uvScale);

    assignSnowVertexColor(tmpCol, Math.max(0, y), thickness * 1.25);
    colors[i * 3] = tmpCol.r;
    colors[i * 3 + 1] = tmpCol.g;
    colors[i * 3 + 2] = tmpCol.b;
  }

  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();

  const mesh = new THREE.Mesh(geo, mats.snowVertex);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/**
 * High-detail organic lumpy snow cap with true 1:1 world-scale UVs & vertex shading
 * (Used for hydrant dome, lamp hoods, trash can mound, chimney caps, HVAC snow pillows)
 */
export function createSnowCap({
  rx = 0.25,
  ry = 0.1,
  rz = 0.25,
  mats,
  seed = 1,
  uvScale = 0.8,
}) {
  const geo = new THREE.SphereGeometry(1, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.56);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  const colors = new Float32Array(pos.count * 3);
  const tmpCol = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    const ux = pos.getX(i);
    const uy = pos.getY(i);
    const uz = pos.getZ(i);

    const n = fbm2D(ux * 2.1 + seed * 4.3, uz * 2.1 - seed * 2.7, seed, 3);
    const radialScale = 0.84 + n * 0.34;
    const x = ux * rx * radialScale;
    const z = uz * rz * radialScale;
    const y = Math.max(-0.005, uy * ry * (0.72 + n * 0.58));

    pos.setXYZ(i, x, y, z);
    uv.setXY(i, x * uvScale + seed * 0.19, z * uvScale + seed * 0.23);

    assignSnowVertexColor(tmpCol, Math.max(0, y), ry * 1.15);
    colors[i * 3] = tmpCol.r;
    colors[i * 3 + 1] = tmpCol.g;
    colors[i * 3 + 2] = tmpCol.b;
  }

  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();

  const mesh = new THREE.Mesh(geo, mats.snowVertex);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/**
 * Sculpted 3D snow blanket clinging organically to a sloped striped storefront awning!
 * Thickest near the wall crease (z near 0), breaking into jagged wind-swept tongues
 * halfway down the awning slope, with crisp world-scale UVs and hanging crystal icicles!
 */
export function createAwningSnowBlanket({ width, depth, drop, mats, seed = 1 }) {
  const group = new THREE.Group();
  const slopeLen = Math.hypot(depth, drop);
  const angle = Math.atan2(drop, depth);

  const snowMesh = createSnowField({
    width: width * 0.98,
    depth: slopeLen * 0.96,
    segX: Math.max(24, Math.round(width * 6)),
    segZ: 14,
    uvScale: 0.65,
    worldOffsetX: seed * 1.3,
    worldOffsetZ: seed * 0.7,
    maxColorHeight: 0.14,
    mats,
    heightFn: (lx, lz) => {
      // lz in [-slopeLen/2 (top wall crease), +slopeLen/2 (front valance lip)]
      const tDown = (lz + slopeLen * 0.48) / (slopeLen * 0.96); // 0 at wall -> 1 at front edge
      const nBig = fbm2D(lx * 0.95 + seed * 2.3, tDown * 1.6, seed, 4);
      const nFine = noise2D(lx * 3.4, tDown * 4.2, seed + 41);

      // Thick drift near upper crease + secondary slumping snow shelf near lower lip
      const topDrift = Math.max(0, 0.72 - tDown * 1.12 + (nBig - 0.42) * 0.55);
      const edgeLip = Math.max(0, (tDown - 0.74) * 1.25 - (1 - nBig) * 0.35) * 0.32;
      const edgeFadeX = Math.min(1, (width * 0.49 - Math.abs(lx)) * 3.2);
      const raw = (topDrift + edgeLip) * edgeFadeX;

      if (raw <= 0.08) return -0.04;
      return (raw - 0.08) * (0.17 + nFine * 0.05);
    },
  });

  snowMesh.rotation.x = angle;
  snowMesh.position.set(0, -drop / 2 + 0.015, depth / 2 + 0.01);
  group.add(snowMesh);

  // Delicate translucent icicles hanging along the awning front valance lip
  const icicles = createIcicleRow({
    length: width * 0.9,
    count: Math.max(8, Math.round(width * 2.4)),
    maxLen: 0.24,
    mats,
    seed: seed + 77,
  });
  icicles.position.set(0, -drop - 0.2, depth + 0.02);
  group.add(icicles);

  return group;
}

/**
 * Delicate cluster of tapered translucent winter icicles hanging along an edge (+X span, hanging -Y)
 */
export function createIcicleRow({ length = 3.0, count = 10, maxLen = 0.26, mats, seed = 1 }) {
  const g = new THREE.Group();
  const baseGeo = new THREE.ConeGeometry(0.016, 1.0, 5);
  baseGeo.rotateX(Math.PI); // tip pointing down (-Y)
  baseGeo.translate(0, -0.5, 0);

  for (let i = 0; i < count; i++) {
    const r1 = hash2(i, 1, seed);
    const r2 = hash2(i, 2, seed);
    const r3 = hash2(i, 3, seed);
    if (r1 < 0.28) continue; // natural irregular gaps between icicle clusters
    const x = ((i + (r2 - 0.5) * 0.7) / count - 0.5) * length;
    const len = maxLen * (0.35 + r3 * 0.65);
    const thick = 0.75 + r2 * 0.65;

    const ic = new THREE.Mesh(baseGeo, mats.icicle);
    ic.position.set(x, 0, (r1 - 0.5) * 0.02);
    ic.scale.set(thick, len, thick);
    g.add(ic);
  }
  return g;
}

/**
 * Instanced scatter of organic irregular 3D snow/slush clumps & chunks
 * (Gives tactile micro-detail around curbs, taxi, crates, hydrant, and snow margins!)
 */
export function createSnowClumpScatter({ items, mats, seed = 1, useSlush = false }) {
  if (!items || items.length === 0) return new THREE.Group();

  // Sculpt a single bumpy organic snow chunk base geometry with world-like UVs
  const geo = new THREE.IcosahedronGeometry(0.12, 1);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const n = 0.78 + noise2D(x * 16 + seed, z * 16 - y * 12, seed) * 0.44;
    pos.setXYZ(i, x * n, Math.max(-0.04, y * n * 0.52), z * n);
  }
  geo.computeVertexNormals();

  const inst = new THREE.InstancedMesh(geo, useSlush ? mats.slush : mats.snow, items.length);
  inst.castShadow = true;
  inst.receiveShadow = true;

  const dummy = new THREE.Object3D();
  items.forEach((it, idx) => {
    dummy.position.set(it.x, it.y, it.z);
    dummy.rotation.set(
      (hash2(idx, 1, seed) - 0.5) * 0.25,
      hash2(idx, 2, seed) * Math.PI * 2,
      (hash2(idx, 3, seed) - 0.5) * 0.25
    );
    const sx = (it.scale || 1) * (0.75 + hash2(idx, 4, seed) * 0.65);
    const sy = (it.scale || 1) * (0.6 + hash2(idx, 5, seed) * 0.65);
    const sz = (it.scale || 1) * (0.75 + hash2(idx, 6, seed) * 0.65);
    dummy.scale.set(sx, sy, sz);
    dummy.updateMatrix();
    inst.setMatrixAt(idx, dummy.matrix);
  });
  inst.instanceMatrix.needsUpdate = true;
  return inst;
}
