import * as THREE from 'three';
import {
  createBrickTextures,
  createRoadTextures,
  createConcreteSlabTextures,
  createSnowTextures,
  createRoofTarTextures,
  createAwningTexture,
  createWoodTextures,
  createTaxiTextures,
  createNewspaperTexture,
  createBaseEdgeTexture,
} from './textures.js';

export function createMaterialLibrary() {
  const redBrickTex = createBrickTextures({
    seed: 101,
    baseColors: ['#692e23', '#57241c', '#76382b', '#49201a', '#6d352a'],
    mortarColor: '#221d1b',
    grimeAmount: 0.38,
    frostAmount: 0.14,
  });
  redBrickTex.map.repeat.set(2.2, 2.2);
  redBrickTex.bumpMap.repeat.set(2.2, 2.2);
  redBrickTex.roughnessMap.repeat.set(2.2, 2.2);

  const deepBrickTex = createBrickTextures({
    seed: 109,
    baseColors: ['#5f2920', '#4e2018', '#6b3226', '#421a14', '#632e24'],
    mortarColor: '#1f1a18',
    grimeAmount: 0.42,
    frostAmount: 0.15,
  });
  deepBrickTex.map.repeat.set(1.8, 1.8);
  deepBrickTex.bumpMap.repeat.set(1.8, 1.8);
  deepBrickTex.roughnessMap.repeat.set(1.8, 1.8);

  const tanBrickTex = createBrickTextures({
    seed: 205,
    baseColors: ['#7d6852', '#6d5844', '#89735c', '#604e3d', '#75604b'],
    mortarColor: '#2a241e',
    grimeAmount: 0.38,
    frostAmount: 0.12,
  });
  tanBrickTex.map.repeat.set(2.0, 2.4);
  tanBrickTex.bumpMap.repeat.set(2.0, 2.4);
  tanBrickTex.roughnessMap.repeat.set(2.0, 2.4);

  const roadTex = createRoadTextures();
  const concreteTex = createConcreteSlabTextures();
  const snowTex = createSnowTextures();
  const roofTarTex = createRoofTarTextures();
  const awningTex = createAwningTexture(512);
  const woodDarkTex = createWoodTextures(606, '#483628');
  const woodCrateTex = createWoodTextures(618, '#735337');
  const taxiTex = createTaxiTextures();
  const newspaperTex = createNewspaperTexture();
  const baseEdgeTex = createBaseEdgeTexture();

  return {
    brickRed: new THREE.MeshStandardMaterial({
      map: redBrickTex.map,
      bumpMap: redBrickTex.bumpMap,
      bumpScale: 0.055,
      roughnessMap: redBrickTex.roughnessMap,
      roughness: 0.94,
      metalness: 0.02,
    }),
    brickDeep: new THREE.MeshStandardMaterial({
      map: deepBrickTex.map,
      bumpMap: deepBrickTex.bumpMap,
      bumpScale: 0.06,
      roughnessMap: deepBrickTex.roughnessMap,
      roughness: 0.94,
      metalness: 0.02,
    }),
    brickTan: new THREE.MeshStandardMaterial({
      map: tanBrickTex.map,
      bumpMap: tanBrickTex.bumpMap,
      bumpScale: 0.055,
      roughnessMap: tanBrickTex.roughnessMap,
      roughness: 0.92,
      metalness: 0.02,
    }),
    stoneTrim: new THREE.MeshStandardMaterial({
      color: 0x676460,
      roughness: 0.9,
      metalness: 0.04,
      bumpMap: concreteTex.bumpMap,
      bumpScale: 0.025,
    }),
    stoneDark: new THREE.MeshStandardMaterial({
      color: 0x3c3d42,
      roughness: 0.9,
      metalness: 0.06,
    }),
    roofTar: new THREE.MeshStandardMaterial({
      map: roofTarTex.map,
      bumpMap: roofTarTex.bumpMap,
      bumpScale: 0.04,
      roughness: 0.92,
      metalness: 0.04,
    }),
    storefrontWood: new THREE.MeshStandardMaterial({
      color: 0x2b2928,
      roughness: 0.85,
      metalness: 0.08,
    }),
    storefrontGreen: new THREE.MeshStandardMaterial({
      color: 0x27322d,
      roughness: 0.84,
      metalness: 0.08,
    }),
    interiorDark: new THREE.MeshStandardMaterial({
      color: 0x090b10,
      roughness: 0.98,
      metalness: 0.0,
    }),
    interiorShelf: new THREE.MeshStandardMaterial({
      color: 0x45382c,
      roughness: 0.9,
      metalness: 0.02,
    }),
    brokenGlass: new THREE.MeshPhysicalMaterial({
      color: 0x5c7288,
      roughness: 0.12,
      metalness: 0.15,
      transparent: true,
      opacity: 0.28,
      reflectivity: 0.95,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
    groundGlass: new THREE.MeshPhysicalMaterial({
      color: 0x8ca6be,
      roughness: 0.1,
      metalness: 0.2,
      transparent: true,
      opacity: 0.45,
      reflectivity: 1.0,
      side: THREE.DoubleSide,
    }),
    road: new THREE.MeshStandardMaterial({
      map: roadTex.map,
      bumpMap: roadTex.bumpMap,
      bumpScale: 0.082,
      roughnessMap: roadTex.roughnessMap,
      roughness: 0.7,
      metalness: 0.14,
    }),
    roadLineYellow: new THREE.MeshStandardMaterial({
      color: 0xc28a22,
      roughness: 0.72,
      metalness: 0.04,
      bumpMap: roadTex.bumpMap,
      bumpScale: 0.025,
    }),
    // Pure crisp 1:1 weathered concrete paving slab material (zero stretched snow!)
    sidewalkSlab: new THREE.MeshStandardMaterial({
      map: concreteTex.map,
      bumpMap: concreteTex.bumpMap,
      bumpScale: 0.04,
      roughnessMap: concreteTex.roughnessMap,
      roughness: 0.88,
      metalness: 0.04,
    }),
    sidewalkSeam: new THREE.MeshStandardMaterial({
      color: 0x20242c,
      roughness: 0.95,
      metalness: 0.02,
    }),
    curb: new THREE.MeshStandardMaterial({
      color: 0x626770,
      roughness: 0.88,
      metalness: 0.04,
      bumpMap: concreteTex.bumpMap,
      bumpScale: 0.03,
    }),
    // Sculpted 3D snow material with vertexColors (icy-blue hollows + powdery frost crests!)
    snowVertex: new THREE.MeshStandardMaterial({
      map: snowTex.map,
      bumpMap: snowTex.bumpMap,
      bumpScale: 0.038,
      roughnessMap: snowTex.roughnessMap,
      roughness: 0.86,
      metalness: 0.03,
      vertexColors: true,
    }),
    // Standard crystalline snow for small instanced clumps & prop caps
    snow: new THREE.MeshStandardMaterial({
      map: snowTex.map,
      bumpMap: snowTex.bumpMap,
      bumpScale: 0.035,
      roughnessMap: snowTex.roughnessMap,
      roughness: 0.86,
      metalness: 0.03,
      color: 0xdbe6f4,
    }),
    // Wet icy slush snow (slightly darker, icier sheen along asphalt gutters & melted edges)
    slush: new THREE.MeshStandardMaterial({
      map: snowTex.map,
      bumpMap: snowTex.bumpMap,
      bumpScale: 0.045,
      roughness: 0.48,
      metalness: 0.06,
      color: 0x9aaec6,
    }),
    // Translucent crystal icicles hanging from roof cornices & awnings
    icicle: new THREE.MeshPhysicalMaterial({
      color: 0xcbe2f8,
      roughness: 0.1,
      metalness: 0.05,
      transparent: true,
      opacity: 0.72,
      reflectivity: 0.95,
    }),
    baseEdge: new THREE.MeshStandardMaterial({
      map: baseEdgeTex.map,
      bumpMap: baseEdgeTex.bumpMap,
      bumpScale: 0.055,
      roughness: 0.95,
      metalness: 0.04,
    }),
    awning: new THREE.MeshStandardMaterial({
      map: awningTex,
      roughness: 0.88,
      metalness: 0.02,
      side: THREE.DoubleSide,
    }),
    ironBlack: new THREE.MeshStandardMaterial({
      color: 0x1a1c21,
      roughness: 0.58,
      metalness: 0.72,
    }),
    ironRust: new THREE.MeshStandardMaterial({
      color: 0x3a2920,
      roughness: 0.82,
      metalness: 0.45,
    }),
    metalGrey: new THREE.MeshStandardMaterial({
      color: 0x525760,
      roughness: 0.58,
      metalness: 0.62,
    }),
    woodDark: new THREE.MeshStandardMaterial({
      map: woodDarkTex.map,
      bumpMap: woodDarkTex.bumpMap,
      bumpScale: 0.04,
      roughness: 0.9,
      metalness: 0.04,
    }),
    woodCrate: new THREE.MeshStandardMaterial({
      map: woodCrateTex.map,
      bumpMap: woodCrateTex.bumpMap,
      bumpScale: 0.035,
      roughness: 0.88,
      metalness: 0.02,
    }),
    taxiYellow: new THREE.MeshStandardMaterial({
      map: taxiTex.map,
      roughnessMap: taxiTex.roughnessMap,
      roughness: 0.66,
      metalness: 0.24,
    }),
    taxiPlainYellow: new THREE.MeshStandardMaterial({
      color: 0xc98a1c,
      roughness: 0.56,
      metalness: 0.24,
    }),
    taxiUndercarriage: new THREE.MeshStandardMaterial({
      color: 0x252427,
      roughness: 0.82,
      metalness: 0.48,
    }),
    tireRubber: new THREE.MeshStandardMaterial({
      color: 0x181a1e,
      roughness: 0.88,
      metalness: 0.06,
    }),
    chrome: new THREE.MeshStandardMaterial({
      color: 0x9098a3,
      roughness: 0.36,
      metalness: 0.84,
    }),
    hydrantRed: new THREE.MeshStandardMaterial({
      color: 0x962a22,
      roughness: 0.58,
      metalness: 0.3,
    }),
    orangeFruit: new THREE.MeshStandardMaterial({
      color: 0xe66518,
      roughness: 0.58,
      metalness: 0.02,
    }),
    newspaper: new THREE.MeshStandardMaterial({
      map: newspaperTex,
      roughness: 0.92,
      metalness: 0.0,
      side: THREE.DoubleSide,
    }),
    lampBulb: new THREE.MeshStandardMaterial({
      color: 0xfff0c4,
      emissive: 0xffa838,
      emissiveIntensity: 5.5,
      roughness: 0.18,
      metalness: 0.0,
    }),
    tailLight: new THREE.MeshStandardMaterial({
      color: 0x6b1814,
      roughness: 0.3,
      metalness: 0.2,
    }),
  };
}
