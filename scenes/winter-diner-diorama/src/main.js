import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

import {
  createSnowTextures,
  createSoilTextures,
  createCorrugatedSteelTextures,
  createStonePaverTextures,
  createDinerSignTextures,
  createInteriorWallTexture,
  createCheckerFloorTexture,
  createSoftParticleTexture,
  createLouverTexture,
  createPineNeedleTexture,
  createBarkTextures,
  createWindowFrostTexture,
  createJukeboxTextures,
  createOpenSignTextures,
} from './textures.js';
import { createTerrain, DINER_CENTER, DOOR_Z } from './diorama/terrain.js';
import { createDiner } from './diorama/diner.js';
import { createFoliage } from './diorama/foliage.js';
import { createAtmosphere, MOOD_PRESETS } from './diorama/atmosphere.js';

const canvas = document.querySelector('#scene-canvas');

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  powerPreference: 'high-performance',
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = MOOD_PRESETS.midnight.exposure;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x07152e);

// Subtle environment reflections so stainless steel & chrome catch crisp highlights
const pmremGenerator = new THREE.PMREMGenerator(renderer);
const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
scene.environment = envRT.texture;
scene.environmentIntensity = 0.24;
pmremGenerator.dispose();

// Low-FOV perspective camera matching the iconic isometric diorama composition
const camera = new THREE.PerspectiveCamera(
  30,
  window.innerWidth / window.innerHeight,
  0.5,
  160
);

const CAMERA_PRESETS = {
  iso: {
    pos: new THREE.Vector3(17.4, 16.4, 20.6),
    target: new THREE.Vector3(-0.15, 0.55, 0.3),
  },
  entrance: {
    pos: new THREE.Vector3(3.8, 4.1, 10.6),
    target: new THREE.Vector3(DINER_CENTER.x, 2.0, DOOR_Z - 0.3),
  },
  window: {
    pos: new THREE.Vector3(2.35, 1.98, 5.25),
    target: new THREE.Vector3(0.65, 1.28, -1.65),
  },
  roof: {
    pos: new THREE.Vector3(12.2, 17.5, 9.2),
    target: new THREE.Vector3(DINER_CENTER.x + 0.5, 2.4, DINER_CENTER.z - 0.3),
  },
};

camera.position.copy(CAMERA_PRESETS.iso.pos);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.target.copy(CAMERA_PRESETS.iso.target);
controls.minDistance = 7.5;
controls.maxDistance = 42;
controls.maxPolarAngle = Math.PI * 0.47;
controls.minPolarAngle = 0.22;
controls.autoRotate = false;
controls.autoRotateSpeed = 0.45;
controls.update();

// Build procedural PBR textures once
const textures = {
  snow: createSnowTextures(),
  soil: createSoilTextures(),
  steel: createCorrugatedSteelTextures(),
  stone: createStonePaverTextures(),
  dinerSign: createDinerSignTextures(),
  interiorWall: createInteriorWallTexture(),
  checker: { map: createCheckerFloorTexture() },
  particle: createSoftParticleTexture(),
  louver: createLouverTexture(),
  pineNeedle: createPineNeedleTexture(),
  bark: createBarkTextures(),
  windowFrost: createWindowFrostTexture(),
  jukebox: createJukeboxTextures(),
  openSign: createOpenSignTextures(),
};

// Assemble diorama scene graph
const dioramaRoot = new THREE.Group();
dioramaRoot.name = 'WinterDinerDiorama';
scene.add(dioramaRoot);

const terrain = createTerrain(textures);
dioramaRoot.add(terrain);

const diner = createDiner(textures);
dioramaRoot.add(diner.group);

const foliage = createFoliage(textures);
dioramaRoot.add(foliage);

const atmosphere = createAtmosphere(scene, diner.chimneyWorldPos, textures);

// Post-processing: RenderPass -> restrained UnrealBloomPass -> OutputPass
const composer = new EffectComposer(renderer);
composer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
composer.setSize(window.innerWidth, window.innerHeight);

const renderPass = new RenderPass(scene, camera);
composer.addPass(renderPass);

const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  MOOD_PRESETS.midnight.bloomStrength,
  0.38,
  1.26
);
composer.addPass(bloomPass);

const outputPass = new OutputPass();
composer.addPass(outputPass);

let bloomEnabled = true;
const initialMood = atmosphere.applyMood('midnight', renderer, bloomPass);
const subtitleInitEl = document.querySelector('#scene-subtitle');
if (subtitleInitEl) subtitleInitEl.textContent = initialMood.label;

// Smooth camera preset transition state
const camTransition = {
  active: false,
  t: 0,
  duration: 0.9,
  fromPos: new THREE.Vector3(),
  toPos: new THREE.Vector3(),
  fromTarget: new THREE.Vector3(),
  toTarget: new THREE.Vector3(),
};

function startCameraTransition(key) {
  const preset = CAMERA_PRESETS[key];
  if (!preset) return;
  camTransition.active = true;
  camTransition.t = 0;
  camTransition.fromPos.copy(camera.position);
  camTransition.toPos.copy(preset.pos);
  camTransition.fromTarget.copy(controls.target);
  camTransition.toTarget.copy(preset.target);
}

// Cancel camera transition if user manually grabs viewport
controls.addEventListener('start', () => {
  camTransition.active = false;
});

// HUD Controls Wiring
const subtitleEl = document.querySelector('#scene-subtitle');

document.querySelectorAll('#mood-controls .pill').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#mood-controls .pill').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const mood = atmosphere.applyMood(btn.dataset.mood, renderer, bloomPass);
    if (subtitleEl) subtitleEl.textContent = mood.label;
  });
});

document.querySelectorAll('#camera-controls .pill').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#camera-controls .pill').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    startCameraTransition(btn.dataset.cam);
  });
});

const bindToggle = (selector, onChange) => {
  const el = document.querySelector(selector);
  if (!el) return;
  el.addEventListener('click', () => {
    const next = el.getAttribute('aria-pressed') !== 'true';
    el.setAttribute('aria-pressed', String(next));
    el.classList.toggle('active', next);
    onChange(next, el);
  });
};

bindToggle('#btn-snow', (on) => {
  atmosphere.snowSystem.points.visible = on;
});

bindToggle('#btn-smoke', (on) => {
  atmosphere.smokeSystem.group.visible = on;
});

bindToggle('#btn-bloom', (on) => {
  bloomEnabled = on;
  bloomPass.enabled = on;
});

bindToggle('#btn-rotate', (on) => {
  controls.autoRotate = on;
});

const hudToggleBtn = document.querySelector('#btn-hud');
if (hudToggleBtn) {
  hudToggleBtn.addEventListener('click', () => {
    const hidden = document.body.classList.toggle('hud-hidden');
    hudToggleBtn.textContent = hidden ? '显示界面' : '隐藏界面';
    hudToggleBtn.setAttribute('aria-pressed', String(hidden));
  });
}

// Resize handling
window.addEventListener('resize', () => {
  const w = window.innerWidth;
  const h = window.innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
  composer.setSize(w, h);
  bloomPass.setSize(w, h);
});

// Animation loop using THREE.Timer (r187)
const timer = new THREE.Timer();
timer.connect(document);

renderer.setAnimationLoop(() => {
  timer.update();
  const dt = Math.min(Math.max(timer.getDelta(), 0), 0.1);
  const elapsed = timer.getElapsed();

  if (camTransition.active) {
    camTransition.t += dt / camTransition.duration;
    const u = Math.min(1, camTransition.t);
    const ease = 1 - Math.pow(1 - u, 3);
    camera.position.lerpVectors(camTransition.fromPos, camTransition.toPos, ease);
    controls.target.lerpVectors(camTransition.fromTarget, camTransition.toTarget, ease);
    if (u >= 1) camTransition.active = false;
  }

  // Subtle alive breathing on neon marquee & warm bulbs, scaled naturally by time of day
  const mood = atmosphere.getCurrentMood();
  const neonBreath = (1.38 + Math.sin(elapsed * 1.8) * 0.06) * mood.neonScale;
  diner.signFaceMat.emissiveIntensity = neonBreath;
  diner.neonBarMat.emissiveIntensity = (1.95 + Math.sin(elapsed * 2.1 + 0.5) * 0.08) * mood.neonScale;
  diner.warmBulbMat.emissiveIntensity = 1.75 * mood.bulbScale;

  atmosphere.update(dt, elapsed);
  controls.update();

  if (bloomEnabled) {
    composer.render();
  } else {
    renderer.render(scene, camera);
  }
});

// Expose debug hooks for runtime verification
Object.assign(window, { renderer, scene, camera, controls, composer, bloomPass, diner });
