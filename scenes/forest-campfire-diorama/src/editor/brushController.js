import * as THREE from 'three';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { fbm2D, clamp } from '../utils/rng.js';
import {
  CELL_SIZE,
  cellKey,
  worldToGrid,
  gridToWorld,
  cloneMapData,
  snapAndFillSmallGaps,
  serializeMapData,
  deserializeMapData,
} from './mapEngine.js';

const STORAGE_KEY = 'twilight_campfire_diorama_map_v3';
const MAX_BRUSH_RADIUS = 16.0;
const MAX_PREVIEW_CELLS = 12000;

const BRUSH_COLORS = {
  land: 0x8cc852,
  road: 0xd99e57,
  water: 0x5caed4,
  graveyard: 0x9aa8b0,
  flowers: 0xe39cc8,
  ruins: 0xc2b89a,
  erase: 0xe86452,
  campfire: 0xff922b,
  pin: 0x70d6ff,
};

export function createMapEditorController({
  scene,
  camera,
  renderer,
  controls,
  canvas,
  mapData,
  onRegionRebuild,
  onFullRebuild,
  onPinEditRequest,
  onStatus,
  onMapReplaced,
}) {
  let enabled = false;
  let brushTool = 'land';
  let brushRadius = 3.0;
  let organicEdge = true;
  let edgeSnapEnabled = true;
  let isPainting = false;
  let lastPaintPoint = null;
  let strokeChanged = false;
  let surfaceOnlyWarned = false;
  let strokeBounds = null;

  const undoStack = [];
  const MAX_UNDO = 35;

  const raycaster = new THREE.Raycaster();
  const pointerNDC = new THREE.Vector2();
  const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const hitPoint = new THREE.Vector3();

  // =========================================================
  // 3D EDITOR OVERLAYS (Infinite Grid + Brush Cursor + Zero-Lag Preview)
  // =========================================================
  const overlayGroup = new THREE.Group();
  overlayGroup.name = 'EditorOverlay';
  overlayGroup.visible = false;
  scene.add(overlayGroup);

  const gridHelper = new THREE.GridHelper(140, 70, 0x38362e, 0x20211f);
  gridHelper.position.y = -0.04;
  gridHelper.material.transparent = true;
  gridHelper.material.opacity = 0.24;
  overlayGroup.add(gridHelper);

  const previewTileGeo = new THREE.PlaneGeometry(CELL_SIZE * 0.96, CELL_SIZE * 0.96);
  previewTileGeo.rotateX(-Math.PI / 2);
  const previewMat = new THREE.MeshBasicMaterial({
    color: BRUSH_COLORS.land,
    transparent: true,
    opacity: 0.48,
    depthWrite: false,
  });
  const strokePreviewMesh = new THREE.InstancedMesh(previewTileGeo, previewMat, MAX_PREVIEW_CELLS);
  strokePreviewMesh.count = 0;
  strokePreviewMesh.frustumCulled = false;
  strokePreviewMesh.renderOrder = 900;
  overlayGroup.add(strokePreviewMesh);

  const previewKeysSet = new Set();
  const previewDummy = new THREE.Object3D();

  function resetStrokePreview() {
    previewKeysSet.clear();
    strokePreviewMesh.count = 0;
    strokePreviewMesh.instanceMatrix.needsUpdate = true;
  }

  function expandStrokeBounds(gx, gz) {
    if (!strokeBounds) {
      strokeBounds = { minGx: gx, maxGx: gx, minGz: gz, maxGz: gz };
    } else {
      if (gx < strokeBounds.minGx) strokeBounds.minGx = gx;
      if (gx > strokeBounds.maxGx) strokeBounds.maxGx = gx;
      if (gz < strokeBounds.minGz) strokeBounds.minGz = gz;
      if (gz > strokeBounds.maxGz) strokeBounds.maxGz = gz;
    }
  }

  function addPreviewCell(gx, gz) {
    expandStrokeBounds(gx, gz);
    if (strokePreviewMesh.count >= MAX_PREVIEW_CELLS) return;
    const k = cellKey(gx, gz);
    if (previewKeysSet.has(k)) return;
    previewKeysSet.add(k);
    const [wx, wz] = gridToWorld(gx, gz);
    previewDummy.position.set(wx, 0.32, wz);
    previewDummy.scale.setScalar(1);
    previewDummy.updateMatrix();
    strokePreviewMesh.setMatrixAt(strokePreviewMesh.count, previewDummy.matrix);
    strokePreviewMesh.count++;
  }

  // 3D Brush Ring Cursor
  const cursorGroup = new THREE.Group();
  cursorGroup.visible = false;
  overlayGroup.add(cursorGroup);

  const ringGeo = new THREE.RingGeometry(0.9, 1.0, 40);
  ringGeo.rotateX(-Math.PI / 2);
  const ringMat = new THREE.MeshBasicMaterial({
    color: BRUSH_COLORS.land,
    transparent: true,
    opacity: 0.92,
    side: THREE.DoubleSide,
    depthTest: false,
  });
  const ringMesh = new THREE.Mesh(ringGeo, ringMat);
  ringMesh.renderOrder = 999;
  cursorGroup.add(ringMesh);

  const fillGeo = new THREE.CircleGeometry(0.9, 40);
  fillGeo.rotateX(-Math.PI / 2);
  const fillMat = new THREE.MeshBasicMaterial({
    color: BRUSH_COLORS.land,
    transparent: true,
    opacity: 0.14,
    side: THREE.DoubleSide,
    depthTest: false,
  });
  const fillMesh = new THREE.Mesh(fillGeo, fillMat);
  fillMesh.renderOrder = 998;
  cursorGroup.add(fillMesh);

  function updateCursorStyle() {
    const col = BRUSH_COLORS[brushTool] || 0x8cc852;
    ringMat.color.setHex(col);
    fillMat.color.setHex(col);
    previewMat.color.setHex(col);
    const isPointTool = brushTool === 'campfire' || brushTool === 'pin';
    const worldRad = isPointTool ? 0.78 : Math.max(0.45, brushRadius * CELL_SIZE);
    cursorGroup.scale.set(worldRad, 1, worldRad);
  }
  updateCursorStyle();

  function pushUndoSnapshot() {
    undoStack.push(cloneMapData(mapData));
    if (undoStack.length > MAX_UNDO) undoStack.shift();
  }

  function undo() {
    if (undoStack.length === 0) {
      onStatus?.('没有可撤销的操作');
      return false;
    }
    const prev = undoStack.pop();
    mapData.seed = prev.seed;
    mapData.core = new Set(prev.core);
    mapData.road = new Set(prev.road);
    mapData.water = new Set(prev.water);
    mapData.graveyard = new Set(prev.graveyard);
    mapData.flowers = new Set(prev.flowers);
    mapData.ruins = new Set(prev.ruins);
    mapData.campfires = prev.campfires.map((c) => ({ x: c.x, z: c.z }));
    mapData.pins = prev.pins.map((p) => ({ ...p }));
    onFullRebuild();
    onStatus?.('已撤销上一步操作');
    return true;
  }

  function clearBiomeLayersAt(k) {
    mapData.road.delete(k);
    mapData.water.delete(k);
    mapData.graveyard.delete(k);
    mapData.flowers.delete(k);
    mapData.ruins.delete(k);
  }

  // Stamp brush at ANY infinite world coordinate
  function stampBrushAt(wx, wz) {
    // 1. Entity Pin Annotation Tool
    if (brushTool === 'pin') {
      const existing = mapData.pins.find((p) => Math.hypot(p.x - wx, p.z - wz) < 1.2);
      if (existing) {
        onPinEditRequest?.(existing, false);
        return false;
      }
      const newPin = {
        id: `pin_${Date.now()}_${Math.floor(Math.random() * 999)}`,
        x: Number(wx.toFixed(2)),
        z: Number(wz.toFixed(2)),
        kind: 'signpost',
        title: `地标 #${mapData.pins.length + 1}`,
        note: '',
      };
      mapData.pins.push(newPin);
      onPinEditRequest?.(newPin, true);
      return true;
    }

    // 2. Campfire Placement Tool
    if (brushTool === 'campfire') {
      const [gx, gz] = worldToGrid(wx, wz);
      const nearIdx = mapData.campfires.findIndex((c) => Math.hypot(c.x - wx, c.z - wz) < 1.6);
      if (nearIdx !== -1) {
        const old = mapData.campfires[nearIdx];
        const [ogx, ogz] = worldToGrid(old.x, old.z);
        expandStrokeBounds(ogx - 3, ogz - 3);
        expandStrokeBounds(ogx + 3, ogz + 3);
        mapData.campfires.splice(nearIdx, 1);
        onStatus?.('已移除篝火');
        return true;
      }
      for (let dz = -2; dz <= 2; dz++) {
        for (let dx = -2; dx <= 2; dx++) {
          if (dx * dx + dz * dz <= 5) {
            const k = cellKey(gx + dx, gz + dz);
            mapData.core.add(k);
            clearBiomeLayersAt(k);
            expandStrokeBounds(gx + dx, gz + dz);
          }
        }
      }
      if (mapData.campfires.length >= 4) mapData.campfires.shift();
      mapData.campfires.push({ x: wx, z: wz });
      onStatus?.(`已放置篝火（当前 ${mapData.campfires.length} 处）`);
      return true;
    }

    // 3. Area Brushes: land, road, water, graveyard, flowers, ruins, erase
    const [cgx, cgz] = worldToGrid(wx, wz);
    const radCells = brushRadius;
    const iRad = Math.ceil(radCells + 1.5);
    const seed = mapData.seed;
    let modified = false;
    let touchedCore = false;

    const isSurfaceBiome = ['road', 'water', 'graveyard', 'flowers', 'ruins'].includes(brushTool);

    for (let dz = -iRad; dz <= iRad; dz++) {
      const gz = cgz + dz;
      const cellZ = (gz + 0.5) * CELL_SIZE;
      const dzW = cellZ - wz;
      for (let dx = -iRad; dx <= iRad; dx++) {
        const gx = cgx + dx;
        const cellX = (gx + 0.5) * CELL_SIZE;
        const distCells = Math.hypot(cellX - wx, dzW) / CELL_SIZE;

        if (distCells > radCells + 0.85) continue;
        let effRad = radCells;
        if (organicEdge && radCells >= 1.3) {
          const jitter = (fbm2D(cellX * 0.85 + seed * 0.13, cellZ * 0.85 - seed * 0.07, 1, seed + 59) - 0.5) * 1.1;
          effRad += jitter;
        }
        if (distCells > effRad) continue;

        const k = cellKey(gx, gz);

        if (brushTool === 'land') {
          if (!mapData.core.has(k)) {
            mapData.core.add(k);
            modified = true;
          }
          // Painting land over biome/water restores clean grass
          if (distCells < effRad * 0.72) {
            if (
              mapData.road.has(k) ||
              mapData.water.has(k) ||
              mapData.graveyard.has(k) ||
              mapData.flowers.has(k) ||
              mapData.ruins.has(k)
            ) {
              clearBiomeLayersAt(k);
              modified = true;
            }
          }
          addPreviewCell(gx, gz);
        } else if (isSurfaceBiome) {
          // Surface biome brushes ONLY paint onto existing terrain — NEVER altering outer boundaries!
          if (!mapData.core.has(k)) continue;
          touchedCore = true;
          const innerLimit = brushTool === 'road' ? Math.max(0.75, effRad * 0.72) : effRad;
          if (distCells > innerLimit) continue;

          const targetSet = mapData[brushTool];
          if (!targetSet.has(k)) {
            // Mutually exclusive surface types (except flowers can replace grass cleanly)
            clearBiomeLayersAt(k);
            targetSet.add(k);
            modified = true;
          }
          addPreviewCell(gx, gz);
        } else if (brushTool === 'erase') {
          if (mapData.core.has(k)) {
            mapData.core.delete(k);
            clearBiomeLayersAt(k);
            modified = true;
            addPreviewCell(gx, gz);
          }
        }
      }
    }

    if (isSurfaceBiome && !touchedCore && !surfaceOnlyWarned) {
      surfaceOnlyWarned = true;
      onStatus?.('该地表笔刷仅绘制在已有地形上（请先用「衍生地形」扩展地块）');
    }

    if (brushTool === 'erase' && modified) {
      mapData.campfires = mapData.campfires.filter((cf) => {
        const [fgx, fgz] = worldToGrid(cf.x, cf.z);
        return mapData.core.has(cellKey(fgx, fgz));
      });
    }

    return modified;
  }

  function paintSegment(a, b) {
    const dist = Math.hypot(b.x - a.x, b.z - a.z);
    const step = Math.max(CELL_SIZE * 0.55, brushRadius * CELL_SIZE * 0.25);
    const count = Math.max(1, Math.ceil(dist / step));
    let anyChanged = false;
    for (let i = 0; i <= count; i++) {
      const t = i / count;
      if (stampBrushAt(a.x + (b.x - a.x) * t, a.z + (b.z - a.z) * t)) anyChanged = true;
    }
    return anyChanged;
  }

  function raycastGround(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNDC, camera);
    const hit = raycaster.ray.intersectPlane(groundPlane, hitPoint);
    return hit ? hitPoint : null;
  }

  // Smooth WASD / Arrow panning
  const pressedKeys = new Set();
  const panForward = new THREE.Vector3();
  const panRight = new THREE.Vector3();
  const panMove = new THREE.Vector3();

  function updatePan(dt) {
    if (overlayGroup.visible) {
      gridHelper.position.x = Math.round(controls.target.x / 2) * 2;
      gridHelper.position.z = Math.round(controls.target.z / 2) * 2;
    }

    if (pressedKeys.size === 0) return;

    camera.getWorldDirection(panForward);
    panForward.y = 0;
    if (panForward.lengthSq() > 1e-5) panForward.normalize();
    panRight.crossVectors(panForward, camera.up).normalize();

    panMove.set(0, 0, 0);
    if (pressedKeys.has('w') || pressedKeys.has('arrowup')) panMove.add(panForward);
    if (pressedKeys.has('s') || pressedKeys.has('arrowdown')) panMove.sub(panForward);
    if (pressedKeys.has('d') || pressedKeys.has('arrowright')) panMove.add(panRight);
    if (pressedKeys.has('a') || pressedKeys.has('arrowleft')) panMove.sub(panRight);

    if (panMove.lengthSq() > 0) {
      panMove.normalize().multiplyScalar((16.0 / Math.max(0.25, camera.zoom)) * dt);
      camera.position.add(panMove);
      controls.target.add(panMove);
    }
  }

  function onPointerDown(e) {
    if (!enabled) return;
    if (e.button !== 0) return;

    const pt = raycastGround(e.clientX, e.clientY);
    if (!pt) return;

    e.preventDefault();
    if (brushTool === 'pin') {
      pushUndoSnapshot();
      stampBrushAt(pt.x, pt.z);
      return;
    }

    pushUndoSnapshot();
    isPainting = true;
    strokeChanged = false;
    surfaceOnlyWarned = false;
    strokeBounds = null;
    lastPaintPoint = pt.clone();
    resetStrokePreview();
    previewMat.color.setHex(BRUSH_COLORS[brushTool] || 0x8cc852);

    if (stampBrushAt(pt.x, pt.z)) {
      strokeChanged = true;
      if (brushTool === 'campfire') {
        isPainting = false;
        resetStrokePreview();
        onRegionRebuild(strokeBounds);
      } else {
        strokePreviewMesh.instanceMatrix.needsUpdate = true;
      }
    }
  }

  function onPointerMove(e) {
    if (!enabled) return;
    const pt = raycastGround(e.clientX, e.clientY);
    if (pt) {
      cursorGroup.visible = true;
      cursorGroup.position.set(pt.x, 0.38, pt.z);
    } else {
      cursorGroup.visible = false;
    }

    if (!isPainting || !pt) return;
    if (paintSegment(lastPaintPoint, pt)) {
      strokeChanged = true;
      strokePreviewMesh.instanceMatrix.needsUpdate = true;
    }
    lastPaintPoint.copy(pt);
  }

  function finishStroke() {
    if (!isPainting) return;
    isPainting = false;
    lastPaintPoint = null;
    resetStrokePreview();

    if (strokeChanged && strokeBounds) {
      strokeChanged = false;
      // Local magnetic edge snapping & small gap auto-fill (ONLY in local strokeBounds!)
      if (brushTool === 'land' && edgeSnapEnabled) {
        snapAndFillSmallGaps(mapData.core, 2, 3, strokeBounds);
        strokeBounds.minGx -= 3;
        strokeBounds.maxGx += 3;
        strokeBounds.minGz -= 3;
        strokeBounds.maxGz += 3;
      } else if (brushTool === 'road' && edgeSnapEnabled) {
        snapAndFillSmallGaps(mapData.road, 1, 1, strokeBounds);
        for (const rk of Array.from(mapData.road)) {
          if (!mapData.core.has(rk)) mapData.road.delete(rk);
        }
      } else if (brushTool === 'water') {
        // Expand dirty chunk bounds slightly so the 5x5 Gaussian sloping shoreline bank blends seamlessly across chunks
        if (edgeSnapEnabled) {
          snapAndFillSmallGaps(mapData.water, 1, 2, strokeBounds);
          for (const wk of Array.from(mapData.water)) {
            if (!mapData.core.has(wk)) mapData.water.delete(wk);
          }
        }
        strokeBounds.minGx -= 3;
        strokeBounds.maxGx += 3;
        strokeBounds.minGz -= 3;
        strokeBounds.maxGz += 3;
      }
      // TRUE INCREMENTAL CHUNK REBUILD — untouched chunks are NEVER recomputed!
      onRegionRebuild(strokeBounds);
    }
    strokeBounds = null;
  }

  function onPointerLeave() {
    cursorGroup.visible = false;
    finishStroke();
  }

  function syncRadiusUI() {
    const sl = document.getElementById('brush-size-slider');
    const vl = document.getElementById('brush-size-val');
    if (sl) sl.value = String(brushRadius);
    if (vl) vl.textContent = brushRadius.toFixed(1);
  }

  function onKeyDown(e) {
    if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    const k = e.key.toLowerCase();
    if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
      pressedKeys.add(k);
    }
    if ((e.ctrlKey || e.metaKey) && k === 'z') {
      if (enabled) {
        e.preventDefault();
        undo();
      }
    } else if (enabled && e.key === '[') {
      setBrushRadius(clamp(brushRadius - 1.0, 1.0, MAX_BRUSH_RADIUS));
      syncRadiusUI();
    } else if (enabled && e.key === ']') {
      setBrushRadius(clamp(brushRadius + 1.0, 1.0, MAX_BRUSH_RADIUS));
      syncRadiusUI();
    }
  }

  function onKeyUp(e) {
    pressedKeys.delete(e.key.toLowerCase());
  }

  canvas.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', finishStroke);
  canvas.addEventListener('pointerleave', onPointerLeave);
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', () => pressedKeys.clear());

  // =========================================================
  // SAVE / LOAD / EXPORT
  // =========================================================
  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function saveToLocalStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, serializeMapData(mapData));
      onStatus?.(`已保存到本地（${mapData.core.size} 格地形，${mapData.pins.length} 个批注）`);
      return true;
    } catch (err) {
      onStatus?.(`本地保存失败：${err.message}`);
      return false;
    }
  }

  function loadFromLocalStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('twilight_campfire_diorama_map_v2');
      if (!raw) {
        onStatus?.('暂无本地存档');
        return false;
      }
      const loaded = deserializeMapData(raw);
      onMapReplaced(loaded);
      onStatus?.(`已读取本地地形（${loaded.core.size} 格，${loaded.pins.length} 个批注）`);
      return true;
    } catch (err) {
      onStatus?.(`读取存档失败：${err.message}`);
      return false;
    }
  }

  function exportJSON() {
    const json = serializeMapData(mapData);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    triggerDownload(blob, `campfire-world-seed${mapData.seed}.json`);
    onStatus?.('已导出地形与批注 JSON 文件');
  }

  function importJSONFile(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        pushUndoSnapshot();
        const loaded = deserializeMapData(String(reader.result));
        onMapReplaced(loaded);
        onStatus?.(`已导入地形：${file.name}`);
      } catch (err) {
        onStatus?.(`导入失败：${err.message}`);
      }
    };
    reader.readAsText(file);
  }

  function exportGLB(targetObject) {
    onStatus?.('正在导出 3D GLB 模型...');
    const exporter = new GLTFExporter();
    exporter.parse(
      targetObject,
      (result) => {
        const blob = new Blob([result], { type: 'model/gltf-binary' });
        triggerDownload(blob, `campfire-world-seed${mapData.seed}.glb`);
        onStatus?.('已导出 3D GLB 模型文件');
      },
      (err) => {
        onStatus?.(`GLB 导出失败：${err?.message || err}`);
      },
      { binary: true, onlyVisible: true }
    );
  }

  function exportPNG(renderNowFn) {
    const prevVis = overlayGroup.visible;
    overlayGroup.visible = false;
    renderNowFn();
    const dataUrl = renderer.domElement.toDataURL('image/png');
    overlayGroup.visible = prevVis;
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `campfire-world-seed${mapData.seed}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    onStatus?.('已导出 PNG 场景截图');
  }

  function setEnabled(flag) {
    enabled = !!flag;
    overlayGroup.visible = enabled;
    cursorGroup.visible = false;
    isPainting = false;
    resetStrokePreview();
    canvas.classList.toggle('editor-active', enabled);

    if (enabled) {
      controls.mouseButtons = {
        LEFT: null,
        MIDDLE: THREE.MOUSE.PAN,
        RIGHT: THREE.MOUSE.ROTATE,
      };
    } else {
      controls.mouseButtons = {
        LEFT: THREE.MOUSE.ROTATE,
        MIDDLE: THREE.MOUSE.DOLLY,
        RIGHT: THREE.MOUSE.PAN,
      };
    }
  }

  function setBrushTool(tool) {
    brushTool = tool;
    updateCursorStyle();
  }

  function setBrushRadius(r) {
    brushRadius = clamp(Number(r) || 3.0, 1.0, MAX_BRUSH_RADIUS);
    updateCursorStyle();
  }

  function setOrganicEdge(flag) {
    organicEdge = !!flag;
  }

  function setEdgeSnap(flag) {
    edgeSnapEnabled = !!flag;
  }

  return {
    setEnabled,
    isEnabled: () => enabled,
    setBrushTool,
    getBrushTool: () => brushTool,
    setBrushRadius,
    getBrushRadius: () => brushRadius,
    setOrganicEdge,
    setEdgeSnap,
    updatePan,
    pushUndoSnapshot,
    undo,
    saveToLocalStorage,
    loadFromLocalStorage,
    exportJSON,
    importJSONFile,
    exportGLB,
    exportPNG,
  };
}
