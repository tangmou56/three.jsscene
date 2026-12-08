import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { outlineMeshes } from './palette.js';
import { buildBaseSlice } from './diorama/baseSlice.js';
import { buildStore711 } from './diorama/store711.js';
import { buildSakuraSystem } from './diorama/sakuraTrees.js';
import { buildStreetProps } from './diorama/streetProps.js';
import { buildRainSystem } from './diorama/rainSystem.js';

// --- 1. Renderer & Canvas ---
const canvas = document.querySelector('#scene-canvas');
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true,
  powerPreference: 'high-performance',
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.outputColorSpace = THREE.SRGBColorSpace;

// --- 2. Scene ---
const scene = new THREE.Scene();
scene.background = null;

// --- 3. True Isometric Orthographic Camera ---
const FRUSTUM_HALF = 9.8;
function createIsoCamera() {
  const aspect = window.innerWidth / window.innerHeight;
  const cam = new THREE.OrthographicCamera(
    -FRUSTUM_HALF * aspect,
    FRUSTUM_HALF * aspect,
    FRUSTUM_HALF,
    -FRUSTUM_HALF,
    0.1,
    120
  );
  cam.position.set(22, 18.5, 22);
  cam.zoom = 1.06;
  cam.updateProjectionMatrix();
  return cam;
}
const camera = createIsoCamera();

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.065;
controls.target.set(0.0, 1.35, -0.2);
controls.minZoom = 0.65;
controls.maxZoom = 2.6;
controls.maxPolarAngle = Math.PI * 0.465;
controls.minPolarAngle = Math.PI * 0.14;
controls.autoRotate = false;
controls.autoRotateSpeed = 0.65;
controls.update();

// --- 4. Fresh Anime Cel-Shading Lighting Rig ---
const hemiLight = new THREE.HemisphereLight(0xd9f0ff, 0xffdce8, 1.15);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight(0xfffaf0, 2.1);
sunLight.position.set(14, 21, 13);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
sunLight.shadow.bias = -0.0004;
sunLight.shadow.normalBias = 0.03;
const sCam = sunLight.shadow.camera;
sCam.near = 2;
sCam.far = 55;
sCam.left = -11.5;
sCam.right = 11.5;
sCam.top = 11.5;
sCam.bottom = -11.5;
scene.add(sunLight);
scene.add(sunLight.target);

const rimLight = new THREE.DirectionalLight(0xbbe4ff, 0.5);
rimLight.position.set(-14, 10, -12);
scene.add(rimLight);

// --- 5. Assemble Diorama World ---
const dioramaRoot = new THREE.Group();
dioramaRoot.name = 'JapaneseStreetDiorama';
scene.add(dioramaRoot);

const base = buildBaseSlice();
dioramaRoot.add(base.group);

const store = buildStore711();
dioramaRoot.add(store.group);

const sakura = buildSakuraSystem();
dioramaRoot.add(sakura.group);

const props = buildStreetProps();
dioramaRoot.add(props.group);

const rain = buildRainSystem();
dioramaRoot.add(rain.group);

// --- 6. Time & Weather Presets (Fresh Manga Toon Palette) ---
const TIME_PRESETS = {
  day: {
    subtitle: '春日晴空 · 清新漫画风箱庭切片',
    darkUI: false,
    bodyBg: 'linear-gradient(165deg, #cdeaff 0%, #eff8ff 52%, #ffebf2 100%)',
    hemiSky: 0xd9f0ff,
    hemiGround: 0xffdce8,
    hemiIntensity: 1.15,
    sunColor: 0xfffaf0,
    sunIntensity: 2.1,
    sunPos: [14, 21, 13],
    rimColor: 0xbbe4ff,
    rimIntensity: 0.5,
    interiorIntensity: 4.0,
    entranceSpill: 0.0,
    vendingGlow: 0.0,
    signGlow: 0.0,
    streetLampIntensity: 0.0,
    signEmissive: 0.14,
    lampColor: 0xfff8e2,
    headLightEmissive: 0.25,
    tailLightEmissive: 0.15,
    carLightIntensity: 0.0,
    showBeams: false,
    wetness: 0.0,
    rainDefault: false,
    reflectionStrength: 0.0,
    exposure: 1.0,
  },
  sunset: {
    subtitle: '樱色黄昏 · 暖阳微风漫画切片',
    darkUI: false,
    bodyBg: 'linear-gradient(165deg, #ffd0bd 0%, #ffe6db 48%, #f8d4e8 100%)',
    hemiSky: 0xffd7c4,
    hemiGround: 0xc29bd1,
    hemiIntensity: 1.12,
    sunColor: 0xffad75,
    sunIntensity: 2.3,
    sunPos: [18, 11, 14],
    rimColor: 0xc9b2ff,
    rimIntensity: 0.62,
    interiorIntensity: 7.2,
    entranceSpill: 1.5,
    vendingGlow: 1.1,
    signGlow: 0.8,
    streetLampIntensity: 1.8,
    signEmissive: 0.48,
    lampColor: 0xffe49e,
    headLightEmissive: 0.75,
    tailLightEmissive: 0.6,
    carLightIntensity: 1.0,
    showBeams: false,
    wetness: 0.0,
    rainDefault: false,
    reflectionStrength: 0.0,
    exposure: 1.02,
  },
  night: {
    subtitle: '温柔初夜 · 便利店暖光漫画切片',
    darkUI: true,
    bodyBg: 'linear-gradient(165deg, #1d2b4f 0%, #2d3f6e 52%, #4c4d7a 100%)',
    hemiSky: 0x6f8ed6,
    hemiGround: 0x323759,
    hemiIntensity: 0.62,
    sunColor: 0x94baff,
    sunIntensity: 0.58,
    sunPos: [-11, 18, 12],
    rimColor: 0xffb3d1,
    rimIntensity: 0.3,
    interiorIntensity: 10.5,
    entranceSpill: 2.0,
    vendingGlow: 2.2,
    signGlow: 0.9,
    streetLampIntensity: 3.0,
    signEmissive: 0.56,
    lampColor: 0xfff0b3,
    headLightEmissive: 1.2,
    tailLightEmissive: 1.2,
    carLightIntensity: 1.8,
    showBeams: true,
    wetness: 0.0,
    rainDefault: false,
    reflectionStrength: 0.0,
    exposure: 1.02,
  },
  rainyNight: {
    subtitle: '春雨霓夜 · 清新动漫雨夜切片',
    darkUI: true,
    bodyBg: 'linear-gradient(165deg, #131e3a 0%, #1d2d54 50%, #2e3b66 100%)',
    hemiSky: 0x6788d1,
    hemiGround: 0x262d4d,
    hemiIntensity: 0.52,
    sunColor: 0x89b5ff,
    sunIntensity: 0.48,
    sunPos: [-12, 19, 13],
    rimColor: 0x8cc9ff,
    rimIntensity: 0.34,
    interiorIntensity: 11.2,
    entranceSpill: 2.3,
    vendingGlow: 2.8,
    signGlow: 1.0,
    streetLampIntensity: 3.4,
    signEmissive: 0.6,
    lampColor: 0xfff1b8,
    headLightEmissive: 1.35,
    tailLightEmissive: 1.35,
    carLightIntensity: 2.2,
    showBeams: true,
    wetness: 1.0,
    rainDefault: true,
    reflectionStrength: 0.9,
    exposure: 1.0,
  },
};

const subtitleEl = document.querySelector('#scene-subtitle');
const btnRain = document.querySelector('#btn-rain');
let rainEnabled = false;
let currentMode = 'day';

function syncRainUI() {
  btnRain.classList.toggle('active', rainEnabled);
  btnRain.setAttribute('aria-pressed', String(rainEnabled));
  rain.setRainEnabled(rainEnabled);
  const p = TIME_PRESETS[currentMode] || TIME_PRESETS.day;
  const wet = rainEnabled ? 1.0 : p.wetness;
  base.setWetness(wet);
  const refl = rainEnabled ? (p.darkUI ? 0.9 : 0.25) : p.reflectionStrength;
  rain.setReflectionStrength(refl);
  if (store.umbrellaStand.userData.openUmbrella) {
    store.umbrellaStand.userData.openUmbrella.visible = rainEnabled;
  }
}

function setTimeOfDay(mode) {
  currentMode = TIME_PRESETS[mode] ? mode : 'day';
  const p = TIME_PRESETS[currentMode];

  document.body.style.background = p.bodyBg;
  document.body.classList.toggle('theme-dark', p.darkUI);
  if (subtitleEl) subtitleEl.textContent = p.subtitle;

  hemiLight.color.setHex(p.hemiSky);
  hemiLight.groundColor.setHex(p.hemiGround);
  hemiLight.intensity = p.hemiIntensity;

  sunLight.color.setHex(p.sunColor);
  sunLight.intensity = p.sunIntensity;
  sunLight.position.set(...p.sunPos);

  rimLight.color.setHex(p.rimColor);
  rimLight.intensity = p.rimIntensity;

  store.interiorLight.intensity = p.interiorIntensity;
  store.entranceSpillLight.intensity = p.entranceSpill;
  store.vendingLight.intensity = p.vendingGlow;
  store.signGlowLight.intensity = p.signGlow;

  for (const mat of store.emissiveMaterials) {
    mat.emissiveIntensity = p.signEmissive;
  }
  for (const bMat of props.lampBulbs) {
    bMat.color.setHex(p.lampColor);
  }
  for (const l of props.streetLampLights) {
    l.intensity = p.streetLampIntensity;
  }
  for (const hl of props.headLights) {
    hl.emissiveIntensity = p.headLightEmissive;
  }
  for (const tl of props.tailLights) {
    tl.emissiveIntensity = p.tailLightEmissive;
  }
  for (const beam of props.headLightBeams) {
    beam.visible = p.showBeams;
  }
  props.carHeadPointLight.intensity = p.carLightIntensity;

  renderer.toneMappingExposure = p.exposure;

  rainEnabled = p.rainDefault;
  syncRainUI();
}

// --- 7. Camera Presets ---
const CAMERA_PRESETS = {
  iso: {
    pos: new THREE.Vector3(22, 18.5, 22),
    target: new THREE.Vector3(0.0, 1.35, -0.2),
    zoom: 1.06,
  },
  store: {
    pos: new THREE.Vector3(6.2, 8.2, 22.8),
    target: new THREE.Vector3(-0.7, 1.85, -1.55),
    zoom: 1.56,
  },
  sakura: {
    pos: new THREE.Vector3(24.5, 11.5, 10.5),
    target: new THREE.Vector3(1.8, 1.8, -1.3),
    zoom: 1.44,
  },
};

let cameraTransition = null;
function setCameraPreset(key, instant = false) {
  const preset = CAMERA_PRESETS[key];
  if (!preset) return;
  if (instant) {
    camera.position.copy(preset.pos);
    controls.target.copy(preset.target);
    camera.zoom = preset.zoom;
    camera.updateProjectionMatrix();
    controls.update();
    cameraTransition = null;
    return;
  }
  cameraTransition = {
    startPos: camera.position.clone(),
    startTarget: controls.target.clone(),
    startZoom: camera.zoom,
    endPos: preset.pos.clone(),
    endTarget: preset.target.clone(),
    endZoom: preset.zoom,
    progress: 0,
    duration: 0.72,
  };
}

controls.addEventListener('start', () => {
  cameraTransition = null;
});

// --- 8. Wire HUD Controls ---
const timeButtons = document.querySelectorAll('#time-controls .pill');
timeButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    timeButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    setTimeOfDay(btn.dataset.time);
  });
});

const camButtons = document.querySelectorAll('#camera-controls .pill');
camButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    camButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    setCameraPreset(btn.dataset.cam);
  });
});

btnRain.addEventListener('click', () => {
  rainEnabled = !rainEnabled;
  syncRainUI();
});

const btnOutline = document.querySelector('#btn-outline');
let outlinesEnabled = true;
btnOutline.addEventListener('click', () => {
  outlinesEnabled = !outlinesEnabled;
  btnOutline.classList.toggle('active', outlinesEnabled);
  btnOutline.setAttribute('aria-pressed', String(outlinesEnabled));
  for (const line of outlineMeshes) {
    line.visible = outlinesEnabled;
  }
});

const btnPetals = document.querySelector('#btn-petals');
let petalsEnabled = true;
btnPetals.addEventListener('click', () => {
  petalsEnabled = !petalsEnabled;
  btnPetals.classList.toggle('active', petalsEnabled);
  btnPetals.setAttribute('aria-pressed', String(petalsEnabled));
  sakura.petalSystem.mesh.visible = petalsEnabled;
});

const btnRotate = document.querySelector('#btn-rotate');
btnRotate.addEventListener('click', () => {
  controls.autoRotate = !controls.autoRotate;
  btnRotate.classList.toggle('active', controls.autoRotate);
  btnRotate.setAttribute('aria-pressed', String(controls.autoRotate));
});

// --- 9. Responsive Resize ---
window.addEventListener('resize', () => {
  const aspect = window.innerWidth / window.innerHeight;
  camera.left = -FRUSTUM_HALF * aspect;
  camera.right = FRUSTUM_HALF * aspect;
  camera.top = FRUSTUM_HALF;
  camera.bottom = -FRUSTUM_HALF;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// --- 10. Nobori Flag Geometry Reference ---
const flagGeo = store.noboriFlag.geometry;
const flagBasePos = flagGeo.attributes.position.array.slice();

// --- 11. Animation Loop (THREE.Timer, r187+) ---
const timer = new THREE.Timer();
timer.connect(document);
let elapsed = 0;

renderer.setAnimationLoop(() => {
  timer.update();
  const dt = Math.min(Math.max(timer.getDelta(), 0), 0.1);
  elapsed += dt;

  if (cameraTransition) {
    cameraTransition.progress = Math.min(cameraTransition.progress + dt / cameraTransition.duration, 1);
    const t = 1 - Math.pow(1 - cameraTransition.progress, 3);
    camera.position.lerpVectors(cameraTransition.startPos, cameraTransition.endPos, t);
    controls.target.lerpVectors(cameraTransition.startTarget, cameraTransition.endTarget, t);
    camera.zoom = THREE.MathUtils.lerp(cameraTransition.startZoom, cameraTransition.endZoom, t);
    camera.updateProjectionMatrix();
    if (cameraTransition.progress >= 1) cameraTransition = null;
  }

  const breezeBoost = rainEnabled ? 1.4 : 1.0;
  for (const c of sakura.canopyGroups) {
    c.node.rotation.z = Math.sin(elapsed * 1.15 * breezeBoost + c.phase) * c.amp * breezeBoost;
    c.node.rotation.x = Math.cos(elapsed * 0.9 * breezeBoost + c.phase) * (c.amp * 0.7 * breezeBoost);
  }

  sakura.petalSystem.update(dt, elapsed);
  rain.update(dt, elapsed);

  const fPos = flagGeo.attributes.position;
  for (let i = 0; i < fPos.count; i++) {
    const bx = flagBasePos[i * 3];
    const by = flagBasePos[i * 3 + 1];
    const swayFactor = Math.max(0, -by / 1.52);
    const wave = Math.sin(elapsed * 3.4 * breezeBoost + by * 3.2 + bx * 2.5) * 0.055 * swayFactor;
    fPos.setZ(i, wave);
  }
  fPos.needsUpdate = true;

  props.keiCar.position.y = Math.sin(elapsed * 9.5) * 0.008;

  controls.update();
  renderer.render(scene, camera);
});

// Start in the restored fresh manga daytime mode (with Rainy Night one click away!)
setTimeOfDay('day');

Object.assign(window, {
  renderer,
  scene,
  camera,
  controls,
  setTimeOfDay,
  setCameraPreset,
});
