import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { buildTerrainAndCliffs } from './scene/terrain.js';
import { buildPropsAndCampfire } from './scene/props.js';
import { buildForestAndFoliage } from './scene/trees.js';
import { createAtmosphereSystem } from './scene/atmosphere.js';
import { createPixelPostPipeline } from './post/pixelPass.js';
import {
  CELL_SIZE,
  cellKey,
  createMapData,
  fillDefaultMapData,
  clearMapData,
  generateAutoRoadsOnCore,
  createProceduralDioramaEngine,
} from './editor/mapEngine.js';
import { createMapEditorController } from './editor/brushController.js';

const params = new URLSearchParams(window.location.search);
if (params.get('clean') === '1') {
  document.getElementById('hud')?.classList.add('hidden');
  document.getElementById('mode-bar')?.classList.add('hidden');
}

const canvas = document.querySelector('#scene-canvas');
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: false,
  powerPreference: 'high-performance',
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.NoToneMapping;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);

const FRUSTUM_SIZE = 24.0;
const DEFAULT_TARGET = new THREE.Vector3(0.0, 1.55, 0.0);
const DEFAULT_CAM_OFFSET = new THREE.Vector3(24.0, 18.05, 24.0);
const DEFAULT_CAM_POS = DEFAULT_TARGET.clone().add(DEFAULT_CAM_OFFSET);

function makeOrthoCamera(w, h) {
  const aspect = w / h;
  const cam = new THREE.OrthographicCamera(
    (-FRUSTUM_SIZE * aspect) / 2,
    (FRUSTUM_SIZE * aspect) / 2,
    FRUSTUM_SIZE / 2,
    -FRUSTUM_SIZE / 2,
    -80,
    240
  );
  cam.position.copy(DEFAULT_CAM_POS);
  cam.lookAt(DEFAULT_TARGET);
  return cam;
}

const camera = makeOrthoCamera(window.innerWidth, window.innerHeight);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.copy(DEFAULT_TARGET);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.minZoom = 0.22;
controls.maxZoom = 2.8;
controls.maxPolarAngle = Math.PI * 0.48;
controls.minPolarAngle = Math.PI * 0.14;
controls.autoRotateSpeed = 0.45;
controls.update();

// =========================================================
// TWILIGHT LIGHTING RIG
// =========================================================
const hemiLight = new THREE.HemisphereLight(0x95b0c7, 0x3f3730, 1.65);
scene.add(hemiLight);

const keyLight = new THREE.DirectionalLight(0xe6cf9a, 1.92);
keyLight.position.set(-10.5, 20.5, 12.0);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(2048, 2048);
keyLight.shadow.bias = -0.0005;
keyLight.shadow.normalBias = 0.04;
scene.add(keyLight);
scene.add(keyLight.target);

function fitShadowCameraToBounds(bounds) {
  if (!bounds) return;
  const cx = (bounds.minX + bounds.maxX) * 0.5;
  const cz = (bounds.minZ + bounds.maxZ) * 0.5;
  const halfSpan = Math.max(15.5, Math.max(bounds.maxX - bounds.minX, bounds.maxZ - bounds.minZ) * 0.72 + 5.0);

  keyLight.target.position.set(cx, 0, cz);
  keyLight.position.set(cx - halfSpan * 0.65, halfSpan * 1.25, cz + halfSpan * 0.75);

  const sc = keyLight.shadow.camera;
  sc.near = 2;
  sc.far = halfSpan * 4.2;
  sc.left = -halfSpan;
  sc.right = halfSpan;
  sc.top = halfSpan;
  sc.bottom = -halfSpan;
  sc.updateProjectionMatrix();
}

fitShadowCameraToBounds({ minX: -10, maxX: 10, minZ: -10, maxZ: 10 });

const rimLight = new THREE.DirectionalLight(0x7d99b5, 0.85);
rimLight.position.set(-8.0, 14.0, -16.0);
scene.add(rimLight);

const rightFill = new THREE.DirectionalLight(0x6d7491, 0.42);
rightFill.position.set(16.0, 9.0, 6.0);
scene.add(rightFill);

// =========================================================
// 1. DEFAULT PRESET DIORAMA (Unified Fir Forest)
// =========================================================
const presetRoot = new THREE.Group();
presetRoot.name = 'PresetDioramaRoot';
scene.add(presetRoot);

const { group: terrainGroup } = buildTerrainAndCliffs();
presetRoot.add(terrainGroup);

const { group: propsGroup, updateCampfire, campfirePos } = buildPropsAndCampfire();
presetRoot.add(propsGroup);

const { group: forestGroup, updateFoliage } = buildForestAndFoliage();
presetRoot.add(forestGroup);

const presetFireLight = new THREE.PointLight(0xff9630, 14.5, 7.6, 1.95);
presetFireLight.position.set(campfirePos.x, campfirePos.y + 0.85, campfirePos.z);
scene.add(presetFireLight);

const presetFireBounce = new THREE.PointLight(0xffbb54, 5.6, 13.5, 1.55);
presetFireBounce.position.set(campfirePos.x, campfirePos.y + 2.2, campfirePos.z);
scene.add(presetFireBounce);

// =========================================================
// 2. CHUNKED INCREMENTAL PROCEDURAL DIORAMA ENGINE
// =========================================================
const mapData = fillDefaultMapData(createMapData(2026));
const editorEngine = createProceduralDioramaEngine();
editorEngine.group.visible = false;
scene.add(editorEngine.group);

let activeWorld = 'preset';
let proceduralInitialized = false;

function activateWorld(worldName) {
  activeWorld = worldName;
  const isPreset = worldName === 'preset';
  presetRoot.visible = isPreset;
  presetFireLight.visible = isPreset;
  presetFireBounce.visible = isPreset;

  editorEngine.group.visible = !isPreset;
  editorEngine.setDynamicLightsVisible(!isPreset);

  if (isPreset) {
    fitShadowCameraToBounds({ minX: -10, maxX: 10, minZ: -10, maxZ: 10 });
  } else if (!proceduralInitialized) {
    proceduralInitialized = true;
    const b = editorEngine.rebuildAll(mapData, scene);
    fitShadowCameraToBounds(b);
  }
  syncPinLabelsDOM();
}

function fitCameraToWorld() {
  const b = activeWorld === 'preset' ? { minX: -10, maxX: 10, minZ: -10, maxZ: 10 } : editorEngine.getWorldBounds();
  const cx = (b.minX + b.maxX) * 0.5;
  const cz = (b.minZ + b.maxZ) * 0.5;
  const spanX = Math.max(16, b.maxX - b.minX);
  const spanZ = Math.max(16, b.maxZ - b.minZ);
  const diag = (spanX + spanZ) * 0.58;
  const zoomFit = Math.min(1.15, Math.max(0.26, 22.0 / diag));

  controls.target.set(cx, 1.55, cz);
  camera.position.set(cx + DEFAULT_CAM_OFFSET.x, 1.55 + DEFAULT_CAM_OFFSET.y, cz + DEFAULT_CAM_OFFSET.z);
  camera.zoom = zoomFit;
  camera.updateProjectionMatrix();
  controls.update();
}

// =========================================================
// PIXEL-PAINTERLY POST-PROCESSING PIPELINE & ATMOSPHERE
// =========================================================
const initialPixelScale = Number(params.get('pixel')) || 1.9;
const pipeline = createPixelPostPipeline(renderer, initialPixelScale);
pipeline.setSize(window.innerWidth, window.innerHeight);

const atmosphere = createAtmosphereSystem({
  scene,
  hemiLight,
  keyLight,
  rimLight,
  rightFill,
  pipeline,
});

function applyPresetWetness(wet) {
  const roughGround = 0.97 - wet * 0.43;
  const roughRock = 0.95 - wet * 0.37;
  presetRoot.traverse((o) => {
    if (!o.isMesh) return;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    for (const m of mats) {
      if (!m || !m.isMeshStandardMaterial) continue;
      if (o.name === 'MeadowGround') m.roughness = roughGround;
      else if (m.flatShading) m.roughness = roughRock;
    }
  });
}

// =========================================================
// TOAST NOTIFICATION & SEED BADGE
// =========================================================
const toastEl = document.getElementById('toast');
let toastTimer = null;
function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('visible'), 2500);
}

const seedBadge = document.getElementById('seed-badge');
function updateSeedBadge() {
  if (seedBadge) seedBadge.textContent = `#${mapData.seed}`;
}
updateSeedBadge();

// =========================================================
// 3D-PROJECTED ENTITY ANNOTATION LABELS & MODAL EDITOR
// =========================================================
const PIN_ICONS = {
  signpost: '📍',
  enemy: '⚔️',
  chest: '💎',
  npc: '🧙',
  waypoint: '🚩',
};

const pinLabelsLayer = document.getElementById('pin-labels-layer');
const pinModal = document.getElementById('pin-modal');
const pinKindEl = document.getElementById('pin-kind');
const pinTitleEl = document.getElementById('pin-title');
const pinNoteEl = document.getElementById('pin-note');
const showPinsToggle = document.getElementById('show-pins-toggle');

let showPinLabels = true;
let editingPin = null;
const pinTagEls = new Map(); // pin.id -> DOM element
const projVec = new THREE.Vector3();

function openPinModal(pin) {
  editingPin = pin;
  if (!pinModal) return;
  pinKindEl.value = pin.kind || 'signpost';
  pinTitleEl.value = pin.title || '';
  pinNoteEl.value = pin.note || '';
  pinModal.classList.remove('hidden');
  setTimeout(() => pinTitleEl?.focus(), 30);
}

function closePinModal() {
  editingPin = null;
  pinModal?.classList.add('hidden');
}

function syncPinLabelsDOM() {
  if (!pinLabelsLayer) return;
  pinLabelsLayer.innerHTML = '';
  pinTagEls.clear();

  if (activeWorld !== 'procedural' || !showPinLabels) {
    pinLabelsLayer.classList.add('hidden');
    return;
  }
  pinLabelsLayer.classList.remove('hidden');

  for (const pin of mapData.pins) {
    const el = document.createElement('div');
    el.className = `pin-tag kind-${pin.kind}`;

    const head = document.createElement('div');
    head.className = 'pin-tag-head';
    head.textContent = `${PIN_ICONS[pin.kind] || '📍'} ${pin.title || '未命名批注'}`;
    el.appendChild(head);

    if (pin.note && pin.note.trim()) {
      const note = document.createElement('div');
      note.className = 'pin-tag-note';
      note.textContent = pin.note.trim();
      el.appendChild(note);
    }

    el.addEventListener('click', (e) => {
      e.stopPropagation();
      openPinModal(pin);
    });

    pinLabelsLayer.appendChild(el);
    pinTagEls.set(pin.id, el);
  }
}

function updatePinLabelPositions() {
  if (activeWorld !== 'procedural' || !showPinLabels || pinTagEls.size === 0) return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  for (const pin of mapData.pins) {
    const el = pinTagEls.get(pin.id);
    if (!el) continue;
    const py = editorEngine.getHeightAt(pin.x, pin.z, mapData) + 1.85;
    projVec.set(pin.x, py, pin.z).project(camera);
    const sx = (projVec.x * 0.5 + 0.5) * w;
    const sy = (-projVec.y * 0.5 + 0.5) * h;
    if (projVec.z > 1 || sx < -120 || sx > w + 120 || sy < -80 || sy > h + 80) {
      el.style.display = 'none';
    } else {
      el.style.display = 'block';
      el.style.left = `${Math.round(sx)}px`;
      el.style.top = `${Math.round(sy)}px`;
    }
  }
}

document.getElementById('pin-close')?.addEventListener('click', closePinModal);

document.getElementById('pin-save')?.addEventListener('click', () => {
  if (!editingPin) return;
  editingPin.kind = pinKindEl.value;
  editingPin.title = pinTitleEl.value.trim() || '地标批注';
  editingPin.note = pinNoteEl.value.trim();
  editorEngine.rebuildPins(mapData);
  syncPinLabelsDOM();
  closePinModal();
  showToast(`已保存批注「${editingPin.title}」`);
});

document.getElementById('pin-delete')?.addEventListener('click', () => {
  if (!editingPin) return;
  const idx = mapData.pins.findIndex((p) => p.id === editingPin.id);
  if (idx !== -1) mapData.pins.splice(idx, 1);
  editorEngine.rebuildPins(mapData);
  syncPinLabelsDOM();
  closePinModal();
  showToast('已删除实体批注');
});

showPinsToggle?.addEventListener('change', (e) => {
  showPinLabels = e.target.checked;
  syncPinLabelsDOM();
});

// =========================================================
// MAP EDITOR CONTROLLER (True Incremental Chunk Rebuilds!)
// =========================================================
const editorController = createMapEditorController({
  scene,
  camera,
  renderer,
  controls,
  canvas,
  mapData,
  onRegionRebuild(dirtyBounds) {
    if (activeWorld !== 'procedural') activateWorld('procedural');
    const res = editorEngine.rebuildRegion(mapData, scene, dirtyBounds);
    fitShadowCameraToBounds(res?.bounds || editorEngine.getWorldBounds());
    updateSeedBadge();
    syncPinLabelsDOM();
  },
  onFullRebuild() {
    if (activeWorld !== 'procedural') activateWorld('procedural');
    const b = editorEngine.rebuildAll(mapData, scene);
    fitShadowCameraToBounds(b);
    updateSeedBadge();
    syncPinLabelsDOM();
  },
  onPinEditRequest(pin, isNew) {
    if (activeWorld !== 'procedural') activateWorld('procedural');
    editorEngine.rebuildPins(mapData);
    syncPinLabelsDOM();
    openPinModal(pin);
    if (isNew) showToast('已放置实体，请填写批注');
  },
  onStatus(msg) {
    showToast(msg);
  },
  onMapReplaced(newData) {
    mapData.seed = newData.seed;
    mapData.core = new Set(newData.core);
    mapData.road = new Set(newData.road);
    mapData.water = new Set(newData.water);
    mapData.graveyard = new Set(newData.graveyard);
    mapData.flowers = new Set(newData.flowers);
    mapData.ruins = new Set(newData.ruins);
    mapData.campfires = newData.campfires.map((c) => ({ x: c.x, z: c.z }));
    mapData.pins = newData.pins.map((p) => ({ ...p }));
    proceduralInitialized = true;
    activateWorld('procedural');
    const b = editorEngine.rebuildAll(mapData, scene);
    fitShadowCameraToBounds(b);
    fitCameraToWorld();
    updateSeedBadge();
    syncPinLabelsDOM();
  },
});

// =========================================================
// MODE SWITCHING & UI WIRING
// =========================================================
const modeViewBtn = document.getElementById('mode-view');
const modeEditBtn = document.getElementById('mode-edit');
const editorPanel = document.getElementById('editor-panel');
const hudHintView = document.getElementById('hud-hint-view');

function setEditorMode(on) {
  editorController.setEnabled(on);
  modeViewBtn?.classList.toggle('active', !on);
  modeEditBtn?.classList.toggle('active', on);
  editorPanel?.classList.toggle('hidden', !on);

  if (on) {
    controls.autoRotate = false;
    document.getElementById('btn-orbit')?.classList.remove('active');
    if (activeWorld !== 'procedural') {
      activateWorld('procedural');
    }
    if (hudHintView) hudHintView.textContent = '编辑中：左键绘制/批注 · WASD平移';
    showToast('已进入增量分块关卡编辑器');
  } else {
    closePinModal();
    if (hudHintView) hudHintView.textContent = '左键旋转 · 滚轮缩放 · WASD平移';
  }
}

modeViewBtn?.addEventListener('click', () => setEditorMode(false));
modeEditBtn?.addEventListener('click', () => setEditorMode(true));

window.addEventListener('keydown', (e) => {
  if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
  if (e.key.toLowerCase() === 'e') {
    setEditorMode(!editorController.isEnabled());
  } else if (e.key === 'Escape') {
    closePinModal();
  }
});

const brushBtns = document.querySelectorAll('.brush-btn');
brushBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    brushBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    editorController.setBrushTool(btn.dataset.brush);
  });
});

const brushSizeSlider = document.getElementById('brush-size-slider');
const brushSizeVal = document.getElementById('brush-size-val');
brushSizeSlider?.addEventListener('input', (e) => {
  const val = Number(e.target.value);
  editorController.setBrushRadius(val);
  if (brushSizeVal) brushSizeVal.textContent = val.toFixed(1);
});

document.getElementById('organic-toggle')?.addEventListener('change', (e) => {
  editorController.setOrganicEdge(e.target.checked);
});
document.getElementById('snap-toggle')?.addEventListener('change', (e) => {
  editorController.setEdgeSnap(e.target.checked);
});

document.getElementById('btn-reseed')?.addEventListener('click', () => {
  editorController.pushUndoSnapshot();
  mapData.seed = Math.floor(1000 + Math.random() * 8999);
  proceduralInitialized = true;
  activateWorld('procedural');
  const b = editorEngine.rebuildAll(mapData, scene);
  fitShadowCameraToBounds(b);
  updateSeedBadge();
  showToast(`已按种子 #${mapData.seed} 重新随机生长外圈边界`);
});

document.getElementById('btn-auto-road')?.addEventListener('click', () => {
  editorController.pushUndoSnapshot();
  proceduralInitialized = true;
  activateWorld('procedural');
  const count = generateAutoRoadsOnCore(mapData);
  const b = editorEngine.rebuildAll(mapData, scene);
  fitShadowCameraToBounds(b);
  showToast(count > 0 ? `已沿地形脉络自动生成道路（${count} 格）` : '地形区域过小，请先绘制更多地形');
});

document.getElementById('btn-undo')?.addEventListener('click', () => editorController.undo());
document.getElementById('btn-fit')?.addEventListener('click', () => {
  fitCameraToWorld();
  showToast('已自适应完整视野');
});

document.getElementById('btn-clear')?.addEventListener('click', () => {
  editorController.pushUndoSnapshot();
  clearMapData(mapData);
  proceduralInitialized = true;
  activateWorld('procedural');
  const b = editorEngine.rebuildAll(mapData, scene);
  fitShadowCameraToBounds(b);
  syncPinLabelsDOM();
  showToast('画布已清空 — 可自由绘制新地形');
});

document.getElementById('btn-default-map')?.addEventListener('click', () => {
  editorController.pushUndoSnapshot();
  fillDefaultMapData(mapData);
  proceduralInitialized = true;
  activateWorld('procedural');
  const b = editorEngine.rebuildAll(mapData, scene);
  fitShadowCameraToBounds(b);
  fitCameraToWorld();
  syncPinLabelsDOM();
  showToast('已恢复默认营地地形');
});

document.getElementById('btn-save-local')?.addEventListener('click', () => editorController.saveToLocalStorage());
document.getElementById('btn-load-local')?.addEventListener('click', () => editorController.loadFromLocalStorage());
document.getElementById('btn-export-json')?.addEventListener('click', () => editorController.exportJSON());

const importInput = document.getElementById('import-file-input');
document.getElementById('btn-import-json')?.addEventListener('click', () => importInput?.click());
importInput?.addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (file) editorController.importJSONFile(file);
  e.target.value = '';
});

document.getElementById('btn-export-glb')?.addEventListener('click', () => {
  const target = activeWorld === 'preset' ? presetRoot : editorEngine.group;
  editorController.exportGLB(target);
});

document.getElementById('btn-export-png')?.addEventListener('click', () => {
  editorController.exportPNG(() => pipeline.render(scene, camera));
});

// =========================================================
// RIGHT-BOTTOM TIME, WEATHER & RENDER HUD
// =========================================================
let fireMultiplier = 1.0;

const hud = document.getElementById('hud');
const toggleBtn = document.getElementById('toggle-hud');
toggleBtn?.addEventListener('click', () => {
  hud.classList.toggle('collapsed');
  toggleBtn.textContent = hud.classList.contains('collapsed') ? '+' : '−';
});

const timeBtns = document.querySelectorAll('[data-time]');
timeBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    timeBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    atmosphere.setTime(btn.dataset.time);
  });
});

const weatherBtns = document.querySelectorAll('[data-weather]');
weatherBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    weatherBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    atmosphere.setWeather(btn.dataset.weather);
  });
});

if (params.get('time')) {
  const t = params.get('time');
  atmosphere.setTime(t);
  timeBtns.forEach((b) => b.classList.toggle('active', b.dataset.time === t));
}
if (params.get('weather')) {
  const w = params.get('weather');
  atmosphere.setWeather(w);
  weatherBtns.forEach((b) => b.classList.toggle('active', b.dataset.weather === w));
}

const pixelBtns = document.querySelectorAll('[data-pixel]');
pixelBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    pixelBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const level = Number(btn.dataset.pixel);
    const scale = level === 1 ? 1.0 : level === 2 ? 1.9 : 3.2;
    pipeline.setPixelScale(scale, window.innerWidth, window.innerHeight);
  });
});

document.getElementById('dither-slider')?.addEventListener('input', (e) => {
  pipeline.uniforms.uDitherStrength.value = Number(e.target.value);
});

document.getElementById('fire-slider')?.addEventListener('input', (e) => {
  fireMultiplier = Number(e.target.value);
});

document.getElementById('btn-reset')?.addEventListener('click', () => {
  camera.position.copy(DEFAULT_CAM_POS);
  camera.zoom = 1;
  camera.updateProjectionMatrix();
  controls.target.copy(DEFAULT_TARGET);
  controls.update();
});

const orbitBtn = document.getElementById('btn-orbit');
orbitBtn?.addEventListener('click', () => {
  if (editorController.isEnabled()) setEditorMode(false);
  controls.autoRotate = !controls.autoRotate;
  orbitBtn.classList.toggle('active', controls.autoRotate);
});

document.getElementById('btn-preset')?.addEventListener('click', () => {
  setEditorMode(false);
  activateWorld('preset');
  camera.position.copy(DEFAULT_CAM_POS);
  camera.zoom = 1;
  camera.updateProjectionMatrix();
  controls.target.copy(DEFAULT_TARGET);
  controls.update();
  showToast('已切换回初始原图精修场景');
});

// Demo mode ?demo=biomes showcases Water Pond, Graveyard, Lush Flowers, Ancient Ruins, Fir Forest, and Annotated Entity Pins!
if (params.get('demo') === 'biomes') {
  setEditorMode(true);
  clearMapData(mapData);
  mapData.seed = 7429;
  const paintDisk = (set, cx, cz, rad, requireCore = false) => {
    const iR = Math.ceil(rad / CELL_SIZE);
    const cgx = Math.floor(cx / CELL_SIZE);
    const cgz = Math.floor(cz / CELL_SIZE);
    for (let dz = -iR; dz <= iR; dz++) {
      for (let dx = -iR; dx <= iR; dx++) {
        const wx = (cgx + dx + 0.5) * CELL_SIZE;
        const wz = (cgz + dz + 0.5) * CELL_SIZE;
        if (Math.hypot(wx - cx, wz - cz) <= rad) {
          const k = cellKey(cgx + dx, cgz + dz);
          if (!requireCore || mapData.core.has(k)) set.add(k);
        }
      }
    }
  };

  // Extended multi-zone RPG woodland island
  paintDisk(mapData.core, 0, 0, 7.6, false);
  paintDisk(mapData.core, -8.2, -2.5, 5.2, false);
  paintDisk(mapData.core, 8.2, 2.2, 5.0, false);

  // 1) Shimmering Water Lake spanning multiple chunks (both z < 0 and z > 0, with an island!)
  paintDisk(mapData.water, 6.8, 1.8, 3.4, true);
  paintDisk(mapData.water, 5.2, -2.2, 2.4, true);
  // 2) Misty Graveyard on the left glade
  paintDisk(mapData.graveyard, -8.0, -2.4, 3.6, true);
  // 3) Lush Wildflower meadow at the front-left clearing
  paintDisk(mapData.flowers, -1.6, 4.6, 2.6, true);
  // 4) Ancient Stone Ruins plaza at the back-right
  paintDisk(mapData.ruins, 3.2, -3.6, 2.5, true);

  // Clean dirt road linking graveyard -> campfire -> ruins
  for (let t = 0; t <= 1; t += 0.03) {
    const rx = -5.5 + t * 9.5;
    const rz = -1.6 + Math.sin(t * Math.PI) * 1.6 - t * 1.4;
    paintDisk(mapData.road, rx, rz, 0.85, true);
  }
  for (const k of mapData.water) mapData.road.delete(k);

  mapData.campfires = [{ x: -0.2, z: 0.4 }];
  mapData.pins = [
    { id: 'p1', x: -8.2, z: -2.2, kind: 'enemy', title: '荒废墓园', note: '夜晚刷新3只骷髅哨兵' },
    { id: 'p2', x: 3.3, z: -3.6, kind: 'chest', title: '遗迹宝箱', note: '内含秘银短剑与火把' },
    { id: 'p3', x: 5.2, z: 3.2, kind: 'npc', title: '湖畔隐士', note: '交付支线任务：寻找林间萤火' },
    { id: 'p4', x: -1.6, z: 4.4, kind: 'waypoint', title: '花丛传送点', note: '初始复活石碑' },
  ];

  proceduralInitialized = true;
  activateWorld('procedural');
  const b = editorEngine.rebuildAll(mapData, scene);
  fitShadowCameraToBounds(b);
  fitCameraToWorld();
  updateSeedBadge();
  syncPinLabelsDOM();
}

Object.assign(window, {
  renderer,
  scene,
  camera,
  controls,
  pipeline,
  atmosphere,
  mapData,
  editorController,
  editorEngine,
  setEditorMode,
  fitCameraToWorld,
});

// =========================================================
// RESIZE HANDLER
// =========================================================
window.addEventListener('resize', () => {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const aspect = w / h;
  camera.left = (-FRUSTUM_SIZE * aspect) / 2;
  camera.right = (FRUSTUM_SIZE * aspect) / 2;
  camera.top = FRUSTUM_SIZE / 2;
  camera.bottom = -FRUSTUM_SIZE / 2;
  camera.updateProjectionMatrix();

  renderer.setSize(w, h);
  pipeline.setSize(w, h);
});

// =========================================================
// ANIMATION LOOP
// =========================================================
const timer = new THREE.Timer();
timer.connect(document);

let elapsed = 0;

renderer.setAnimationLoop(() => {
  timer.update();
  const dt = Math.min(Math.max(timer.getDelta(), 0), 0.1);
  elapsed += dt;

  editorController.updatePan(dt);

  const { fireBoost, windMult } = atmosphere.update(elapsed, dt, controls.target, (wet) => {
    editorEngine.setWetness(wet);
    applyPresetWetness(wet);
  });
  const effFire = fireMultiplier * fireBoost;

  if (activeWorld === 'preset') {
    const flicker =
      1.0 +
      Math.sin(elapsed * 7.8) * 0.09 +
      Math.sin(elapsed * 14.3 + 1.2) * 0.06 +
      Math.cos(elapsed * 21.7) * 0.035;

    presetFireLight.intensity = 14.5 * flicker * effFire;
    presetFireBounce.intensity = 5.6 * (0.94 + flicker * 0.06) * effFire;
    presetFireLight.position.x = campfirePos.x + Math.sin(elapsed * 11.2) * 0.04;
    presetFireLight.position.z = campfirePos.z + Math.cos(elapsed * 9.7) * 0.04;

    updateCampfire(elapsed, dt);
    updateFoliage(elapsed * (0.6 + windMult * 0.4));
  } else {
    editorEngine.updateAnimation(elapsed, dt, effFire, windMult);
  }

  controls.update();
  updatePinLabelPositions();
  pipeline.render(scene, camera);
});
