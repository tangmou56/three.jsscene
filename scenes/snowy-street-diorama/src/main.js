import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

import { createMaterialLibrary } from './materials.js';
import {
  buildLeftBuilding1,
  buildLeftBuilding2,
  buildLeftBuilding3,
  buildRightBuilding,
} from './buildings.js';
import { createOverturnedTaxi } from './taxi.js';
import { buildGroundAndRoad, buildStreetProps } from './street-props.js';
import { createSnowSystem } from './snow.js';
import { ClarityAndGradingShader } from './post-grading.js';

// ---- Renderer (Crisp HiDPI + ACESFilmic + 4096 PCF Shadows) ----
const canvas = document.querySelector('#scene-canvas');
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  powerPreference: 'high-performance',
});
const pixelRatio = Math.min(window.devicePixelRatio, 2);
renderer.setPixelRatio(pixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.06;

// ---- Scene & Soft Midnight Atmosphere ----
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0b1220);
scene.fog = new THREE.FogExp2(0x0b1220, 0.0022);

const pmrem = new THREE.PMREMGenerator(renderer);
const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
scene.environment = envRT.texture;
scene.environmentIntensity = 0.38;

// ---- Camera (Low-FOV Isometric Diorama Hero Angle) ----
const camera = new THREE.PerspectiveCamera(25, window.innerWidth / window.innerHeight, 0.5, 200);

const CAMERA_PRESETS = {
  hero: {
    pos: new THREE.Vector3(39.0, 30.0, 40.0),
    target: new THREE.Vector3(-0.6, 3.85, 0.1),
  },
  taxi: {
    pos: new THREE.Vector3(9.5, 4.4, 13.5),
    target: new THREE.Vector3(0.2, 0.9, 5.1),
  },
  tower: {
    pos: new THREE.Vector3(14.0, 17.5, 16.5),
    target: new THREE.Vector3(-8.2, 10.2, 0.2),
  },
  street: {
    pos: new THREE.Vector3(2.2, 4.2, 22.0),
    target: new THREE.Vector3(-1.0, 3.2, -6.0),
  },
};

camera.position.copy(CAMERA_PRESETS.hero.pos);

// ---- OrbitControls ----
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.copy(CAMERA_PRESETS.hero.target);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.minDistance = 8;
controls.maxDistance = 95;
controls.maxPolarAngle = Math.PI * 0.48;
controls.autoRotate = false;
controls.autoRotateSpeed = 0.45;
controls.update();

// ---- Build Diorama Geometry ----
const mats = createMaterialLibrary();
const diorama = new THREE.Group();
scene.add(diorama);

diorama.add(buildGroundAndRoad(mats));
diorama.add(buildLeftBuilding1(mats, 0.2));
diorama.add(buildLeftBuilding2(mats, 0.2));
diorama.add(buildLeftBuilding3(mats, 0.2));
diorama.add(buildRightBuilding(mats, 0.2));
diorama.add(createOverturnedTaxi(mats));

const { group: propsGroup, lamps } = buildStreetProps(mats);
diorama.add(propsGroup);

// Boost texture anisotropy to hardware maximum (up to 16x) for razor-sharp oblique brick & road textures!
const maxAniso = Math.min(16, renderer.capabilities.getMaxAnisotropy());
scene.traverse((obj) => {
  if (!obj.isMesh) return;
  for (const m of [].concat(obj.material ?? [])) {
    for (const key of ['map', 'bumpMap', 'roughnessMap', 'normalMap']) {
      if (m[key] && m[key].anisotropy < maxAniso) {
        m[key].anisotropy = maxAniso;
        m[key].needsUpdate = true;
      }
    }
  }
});

// ---- Balanced, Low-Contrast Natural Night Lighting Rig ----

// 1. Generous neutral night hemisphere fill to keep shadow areas soft and readable
const hemiLight = new THREE.HemisphereLight(0x9cb0cc, 0x3b404d, 1.08);
scene.add(hemiLight);

// 2. Soft neutral-pale moonlit key light (4096x4096 crisp shadows, restrained intensity)
const moonLight = new THREE.DirectionalLight(0xd8e3f2, 1.55);
moonLight.position.set(14, 29, 24);
moonLight.castShadow = true;
moonLight.shadow.mapSize.set(4096, 4096);
moonLight.shadow.bias = -0.00035;
moonLight.shadow.normalBias = 0.024;
const sc = moonLight.shadow.camera;
sc.near = 6;
sc.far = 75;
sc.left = -18.5;
sc.right = 18.5;
sc.top = 18.5;
sc.bottom = -18.5;
scene.add(moonLight);

// 3. Soft neutral fill light from opposite side to further reduce harsh dark shadows
const rimLight = new THREE.DirectionalLight(0xa8b8cf, 0.78);
rimLight.position.set(-22, 18, -16);
scene.add(rimLight);

// 4. Gentle natural streetlamps (soft warm-white glow, no harsh warm/cool clash or hot spots)
const lampLights = [];
lamps.forEach((lamp, idx) => {
  const isFar = idx === 1;

  const ptIntensity = isFar ? 14 : 13;
  const pt = new THREE.PointLight(0xffb464, ptIntensity, 14.5, 1.75);
  pt.position.copy(lamp.pos);
  pt.position.y -= 0.14;
  scene.add(pt);
  lampLights.push({ light: pt, baseIntensity: ptIntensity, phase: idx * 2.1 });

  const spotIntensity = isFar ? 22 : 18;
  const spot = new THREE.SpotLight(0xffba6e, spotIntensity, 16, Math.PI * 0.46, 0.85, 1.55);
  spot.position.copy(lamp.pos);
  spot.target.position.set(
    lamp.pos.x + (isFar ? 3.2 : 2.6),
    0,
    lamp.pos.z + (isFar ? 2.0 : 1.5)
  );
  scene.add(spot, spot.target);
});

// ---- Falling Snow Particle System ----
const snowSystem = createSnowSystem(
  lamps.map((l) => l.pos),
  { count: 1050 }
);
scene.add(snowSystem.points);

// ---- 4x MSAA HDR EffectComposer + Selective Bloom + Clarity Sharpen & Warm/Cool Grading ----
const rtWidth = Math.floor(window.innerWidth * pixelRatio);
const rtHeight = Math.floor(window.innerHeight * pixelRatio);
const msaaTarget = new THREE.WebGLRenderTarget(rtWidth, rtHeight, {
  samples: 4,
  type: THREE.HalfFloatType,
});

const composer = new EffectComposer(renderer, msaaTarget);
composer.setPixelRatio(pixelRatio);
composer.setSize(window.innerWidth, window.innerHeight);

composer.addPass(new RenderPass(scene, camera));

const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  0.16,
  0.38,
  1.15
);
composer.addPass(bloomPass);

const gradingPass = new ShaderPass(ClarityAndGradingShader);
gradingPass.uniforms.uResolution.value.set(rtWidth, rtHeight);
composer.addPass(gradingPass);

composer.addPass(new OutputPass());

// ---- Smooth Camera Transition Helper ----
let camAnim = null;
function goToPreset(name) {
  const preset = CAMERA_PRESETS[name];
  if (!preset) return;
  camAnim = {
    startPos: camera.position.clone(),
    endPos: preset.pos.clone(),
    startTarget: controls.target.clone(),
    endTarget: preset.target.clone(),
    t: 0,
    duration: 0.9,
  };
}

// ---- HUD Interactions ----
document.querySelectorAll('.cam-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.cam-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    goToPreset(btn.dataset.cam);
  });
});

document.querySelector('#toggle-hud').addEventListener('click', (e) => {
  const body = document.querySelector('#hud-body');
  const collapsed = body.classList.toggle('collapsed');
  e.target.textContent = collapsed ? '+' : '−';
});

let snowEnabled = true;
let bloomEnabled = true;

document.querySelector('#opt-snow').addEventListener('change', (e) => {
  snowEnabled = e.target.checked;
  snowSystem.points.visible = snowEnabled;
});

document.querySelector('#opt-bloom').addEventListener('change', (e) => {
  bloomEnabled = e.target.checked;
  bloomPass.enabled = bloomEnabled;
});

document.querySelector('#opt-orbit').addEventListener('change', (e) => {
  controls.autoRotate = e.target.checked;
});

// ---- Resize Handler ----
window.addEventListener('resize', () => {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const pr = Math.min(window.devicePixelRatio, 2);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(pr);
  renderer.setSize(w, h);
  composer.setPixelRatio(pr);
  composer.setSize(w, h);
  gradingPass.uniforms.uResolution.value.set(Math.floor(w * pr), Math.floor(h * pr));
});

// ---- Render Loop using THREE.Timer (r187) ----
const timer = new THREE.Timer();
timer.connect(document);
let totalTime = 0;
let metricsRecorded = false;

renderer.setAnimationLoop(() => {
  timer.update();
  const dt = Math.min(Math.max(timer.getDelta(), 0), 0.1);
  totalTime += dt;

  if (camAnim) {
    camAnim.t += dt / camAnim.duration;
    const p = Math.min(camAnim.t, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    camera.position.lerpVectors(camAnim.startPos, camAnim.endPos, ease);
    controls.target.lerpVectors(camAnim.startTarget, camAnim.endTarget, ease);
    if (p >= 1) camAnim = null;
  }

  for (let i = 0; i < lampLights.length; i++) {
    const l = lampLights[i];
    const flicker = 1 + Math.sin(totalTime * 6.5 + l.phase) * 0.02 + Math.sin(totalTime * 17.3 + l.phase) * 0.012;
    l.light.intensity = l.baseIntensity * flicker;
    lamps[i].halo.material.opacity = 0.68 * flicker;
  }

  if (snowEnabled) {
    snowSystem.update(dt);
  }

  controls.update();
  composer.render();

  if (!metricsRecorded) {
    metricsRecorded = true;
    const srgbMissing = [];
    let casters = 0;
    let lights = 0;
    scene.traverse((o) => {
      if (o.isLight) lights++;
      if (o.isMesh && o.castShadow) casters++;
      for (const m of [].concat(o.material ?? [])) {
        if (m.map && m.map.colorSpace !== 'srgb') srgbMissing.push(m.type);
      }
    });
    canvas.dataset.metrics = JSON.stringify({
      drawCalls: renderer.info.render.calls,
      triangles: renderer.info.render.triangles,
      lights,
      shadowCasters: casters,
      srgbMissing: srgbMissing.length,
    });
  }
});

Object.assign(window, { renderer, scene, camera, controls, goToPreset });
