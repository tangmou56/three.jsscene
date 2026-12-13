import { mixed } from "./map.js";
import * as T from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { preset } from "./scene/terrain.js";
import { createPixelPostPipeline } from "./post/pixelPass.js";
import { createSurfelLayer } from "./surfels.js";
import {
  createAtmosphereSystem,
  TIME_PRESETS,
} from "./forest/scene/atmosphere.js";
import { storm, unlockThunder } from "./storm.js";
import { getGroundHeight } from "./forest/utils/rng.js";
const $ = (id) => document.getElementById(id),
  wrap = $("canvas-wrap"),
  renderer = new T.WebGLRenderer(),
  canvas = renderer.domElement;
wrap.append(canvas);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFShadowMap;
const scene = new T.Scene(),
  cam = new T.OrthographicCamera(-10, 10, 10, -10, 0.1, 260),
  ctl = new OrbitControls(cam, canvas);
import { woodland, defaultForest } from "./woodland.js";
const original = preset();
let presetRoot = original,
  forest,
  woods = false;
const sun = new T.DirectionalLight(0xffebd7, 1.12),
  sky = new T.HemisphereLight(0xe6e7ff, 0xb49081, 0.95);
scene.add(sun, sun.target, sky, presetRoot);
sun.position.set(-5, 20, 8);
sun.castShadow = true;
// The authored meshes still cast continuous shadows during the surfel pass.
sun.shadow.camera.layers.enable(1);
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, {
  left: -16,
  right: 16,
  top: 16,
  bottom: -16,
  far: 80,
});
sun.shadow.normalBias = 0.022;
const pp = createPixelPostPipeline(renderer, 2);
const rimLight = new T.DirectionalLight(),
  rightFill = new T.DirectionalLight();
rimLight.position.set(-8, 14, -16);
rightFill.position.set(16, 9, 6);
scene.add(rimLight, rightFill);
const rain = storm(scene, cam);
$("pixel").onchange = resize;
const valley = $("valley");
const surfels = $("surfels");
let surfelLayer;
function setSurfels(on) {
  surfels.setAttribute("aria-checked", String(on));
  surfels.classList.toggle("on", on);
  if (on) surfelLayer ??= createSurfelLayer();
  else {
    surfelLayer?.clear();
    surfelLayer = null;
    surfels.title = "将场景模型表面转换为定向微圆片，可独立开启";
  }
}
surfels.onclick = () => {
  setSurfels(!surfelLayer);
  try {
    localStorage.setItem("emberSurfels", surfelLayer ? "1" : "0");
  } catch {}
};
function renderScene() {
  if (!surfelLayer) return pp.render(scene, cam);
  const count = surfelLayer.render(scene, editing ? root : presetRoot, () => pp.render(scene,cam));
  const title = "当前场景 · " + count.toLocaleString() + " 个定向面元，点击恢复原模型";
  if (surfels.title !== title) surfels.title = title;
}
function setValley(on) {
  valley.setAttribute("aria-checked", String(on));
  valley.classList.toggle("on", on);
  pp.setValley(on);
}
valley.onclick = () => {
  setValley(!pp.valleyEnabled);
  try {
    localStorage.setItem("emberValley", pp.valleyEnabled ? "1" : "0");
  } catch {}
};
$("weather").addEventListener("change", () => {
  if ($("weather").value === "rain") unlockThunder();
});
window.addEventListener("pointerdown", () => {
  if ($("weather").value === "rain") unlockThunder();
});
window.addEventListener("keydown", () => {
  if ($("weather").value === "rain") unlockThunder();
});
ctl.target.set(-0.38, 2.28, 0);
cam.position.copy(ctl.target).add(new T.Vector3(25, 18.3, 25));
ctl.update();
function resize() {
  let w = wrap.clientWidth,
    h = wrap.clientHeight,
    fr = Math.max(7.97, (11.98 * h) / w);
  Object.assign(cam, {
    left: (-fr * w) / h,
    right: (fr * w) / h,
    top: fr,
    bottom: -fr,
  });
  cam.updateProjectionMatrix();
  renderer.setSize(w, h, false);
  pp.setPixelScale(Number($("pixel").value), w, h);
}
import { GLTFExporter } from "three/addons/exporters/GLTFExporter.js";
import { animateFire, batch, group } from "./materials/pixelTextures.js";
import { preview } from "./preview.js";
import { sconce, edgeProp } from "./scene/props.js";
import { entity } from "./entities.js";
import { world, landmark, dispose, bloodLayer } from "./chunks.js";
import { spray, applySpray, upgradeBlood, unpack } from "./blood.js";
import {
  dungeon,
  torchSites,
  edgeSites,
  decorId,
  sample,
  blank,
  key,
  pair,
  add,
  bounds,
  brushCells,
  brushCenter,
  squareLine,
  objects,
  kinds,
  surfaces,
  autoRoad,
  serializeMapData as save,
  deserializeMapData as read,
  snapAndFillSmallGaps,
} from "./map.js";
const ghost = preview(scene),
  splatterPreview = group(scene),
  root = group(scene),
  stone = group(root),
  engine = world(stone),
  env = createAtmosphereSystem({
    scene,
    hemiLight: sky,
    keyLight: sun,
    rimLight,
    rightFill,
    pipeline: pp,
  }),
  params = new URLSearchParams(location.search);
let hist = [],
  future = [],
  keys = new Set(),
  pins = [],
  movingFire = [],
  lamps = [],
  views = {},
  LABELS = {
    land: "地形",
    erase: "擦除",
    road: "石径",
    water: "水域",
    flowers: "花甸",
    graveyard: "墓园",
    ruins: "断垣",
    candles: "烛群",
    grate: "地炉",
    stain: "血迹",
    clean: "清表",
    ...objects,
    pin: "批注",
    remove: "拆除",
  };
import { playfield } from "./playfield.js";
import { loadActors, session } from "./game.js";
import { native, launch } from "./native.js";
let playing = false,
  game = null;
let d = dungeon(),
  editing,
  tool = "land",
  radius = 3,
  side = 7,
  square = false,
  cut = true,
  rot = 0,
  models,
  decorations,
  autoProps = [],
  hover,
  rightPress,
  suppressAt,
  timer,
  stroke,
  active,
  ready = false,
  showGrid = false;
let area = bounds(),
  lights = [],
  lastLight = 0;
function notify(t) {
  $("tip").textContent = t;
  clearTimeout(timer);
  timer = setTimeout(() => ($("tip").textContent = ""), 2700);
}
const grid = new T.GridHelper(160, 320, 0x978068, 0x978068);
const blockGrid = new T.GridHelper(160, 320, 0xd9a26a, 0xd9a26a);
blockGrid.material.transparent = true;
blockGrid.material.opacity = 0.085;
blockGrid.material.depthWrite = false;
grid.add(blockGrid);
grid.material.transparent = true;
grid.material.opacity = 0.038;
grid.material.depthWrite = false;
// Project the grid on the painting plane but keep it behind terrain and water.
grid.material.onBeforeCompile = (shader) => {
  shader.vertexShader = shader.vertexShader.replace(
    "#include <project_vertex>",
    "#include <project_vertex>\ngl_Position.z = gl_Position.w * .9999;",
  );
};
grid.renderOrder = -1;
const roundRing = new T.RingGeometry(0.963, 1, 64);
const squareRings = new Map();
const ring = new T.Mesh(
  roundRing,
  new T.MeshBasicMaterial({
    color: 0xffc789,
    transparent: true,
    depthTest: false,
    opacity: 0.96,
    side: T.DoubleSide,
  }),
);
ring.rotation.x = -Math.PI / 2;
ring.renderOrder = 10;
const live = new T.InstancedMesh(
  new T.PlaneGeometry(0.49, 0.49).rotateX(-Math.PI / 2),
  new T.MeshBasicMaterial({
    color: 0xf4b769,
    transparent: true,
    opacity: 0.53,
    depthWrite: false,
    depthTest: false,
  }),
  12000,
);
live.frustumCulled = false;
live.count = 0;
live.renderOrder = 9;
live.instanceMatrix.setUsage(T.DynamicDrawUsage);
scene.add(grid, ring, live);
const icons = {
  campfire: "M3 21l18-5M3 16l18 5M12 2q7 8 4 11t-8 0q-2-4 1-6l2 3z",
  flowers:
    "M12 22V11m0 7-6-3m6 1 6-3M12 5a3 3 0 1 0-4 4 3 3 0 1 0 4 3 3 3 0 1 0 4-3 3 3 0 1 0-4-4",
  graveyard: "M3 21h18M6 21V9a6 6 0 0 1 12 0v12M12 7v9M9 10h6",
  land: "M2 8l10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5",
  erase: "M10 20l-7-7L14 2l8 8-10 10zm-3-11 8 8m-4 3h11",
  road: "M4 21L9 3m6 0 5 18m-8-17v3m0 4v3m0 4v3",
  water: "M2 7q3-4 7 0t7 0 6 0M2 13q3-4 7 0t7 0 6 0M2 19q3-4 7 0t7 0 6 0",
  ruins: "M2 20h20M4 19V6l6-2v15m4 0v-7l6-2v9M4 12l6-3",
  candles: "M3 20h18M6 20V10h4v10m4 0V14h4v6M8 3Q3 9 8 8T8 3m8 5q-3 4 0 4t0-4",
  grate: "M3 3h18v18H3zM9 3v18m6 0V3M3 9h18M3 15h18",
  stain:
    "M10 3C9 7 4 10 4 15a6 6 0 0 0 12 0c0-4-5-8-6-12ZM7 15q0 3 3 3M19 3q-5 7 0 7t0-7Z",
  clean: "M3 17l7-7 5 5-6 6-6-4zm10-5 8-9M13 21h9",
  portal: "M2 20v-9a10 10 0 0 1 20 0v9h-4v-9a6 6 0 0 0-12 0v9zM9 17h6m-7 4h8",
  arch: "M3 21V11a9 9 0 0 1 18 0v10zM8 20V6m8 0v14M4 12h16",
  wall: "M2 5h20v14H2zM2 12h20M8 5v7m8-7v7m-4 0v7",
  banner: "M5 22V2M5 4c5-5 9 4 15 0v10c-6 4-10-5-15 0",
  altar: "M2 10h20v4H2zM5 14v7m14-7v7M7 9V5m4 4V2",
  pillar: "M4 3h16v4H4zM4 17h16v4H4zM7 7v10m10 0V7m-5 1v8",
  focal: "M12 2c0 6-6 6-5 10s10 4 10-1q0-4-5-9M3 13q9 12 18 0M12 18v3M8 21h8",
  pin: "M12 22Q-3 6 12 2q15 4 0 20M9 10a3 3 0 1 0 6 0 3 3 0 1 0-6 0",
  remove: "M4 4l16 16M4 20L20 4",
};
function select(k) {
  tool = k;
  hover = null;
  suppressAt = null;
  rightPress = null;
  $("coord").textContent = "";
  ghost.select(editing && objects[k] ? k : null);
  ring.material.color.setHex(k === "stain" ? 0xff7664 : 0xffc789);
  ring.visible = false;
  if (editing && objects[k])
    showGhost(Math.round(ctl.target.x * 2), Math.round(ctl.target.z * 2));
  for (let b of document.querySelectorAll(".tools button"))
    b.classList.toggle("on", b.dataset.key === k);
  updateHint();
}
function updateHint() {
  const k = tool;
  $("hint").textContent = editing
    ? LABELS[k] +
      "  ·  " +
      (objects[k]
        ? "左键放置 · 右键单击旋转 90° · Esc 退出"
        : k === "pin"
          ? "单击添加，点击标签修改"
          : k === "remove"
            ? "点击构件底部拆除"
            : k === "stain"
              ? square
                ? "沿网格直线泼溅，清表可去除血迹"
                : "单击泼溅，拖动控制方向，清表可去除血迹"
              : square
                ? "沿网格横向或纵向拖动，松开绘制直线"
                : k === "clean"
                  ? "清除表面材质与装饰"
                  : k === "erase"
                    ? "移除地面及其构件"
                    : "左键涂绘，B 切换形状，[ ] 调整大小") +
      "　｜　右键拖动视角 · 中键平移 · 滚轮缩放"
    : "左键旋转　·　右键平移　·　滚轮缩放　·　WASD 移动";
}
for (let [k, v] of Object.entries(LABELS)) {
  let b = document.createElement("button");
  b.dataset.key = k;
  b.innerHTML =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="' +
    icons[k] +
    '"/></svg>' +
    v;
  b.onclick = () => {
    select(k);
    if (innerWidth <= 830) document.body.classList.add("collapsed");
  };
  $(objects[k] || ["remove", "pin"].includes(k) ? "props" : "tools").append(b);
}
for (let [k, v] of Object.entries(kinds)) $("kind").add(new Option(v, k));
function stats() {
  $("stats").textContent =
    d.core.size +
    " 格地面　" +
    ((forest?.count() ?? 0) + engine.chunks.size) +
    " 分块　" +
    d.pins.length +
    " 批注";
  $("undo").disabled = !hist.length;
  $("redo").disabled = !future.length;
}
function remember(s = save(d)) {
  hist.push(s);
  if (hist.length > 40) hist.shift();
  future.length = 0;
}
function rebuildModels() {
  if (models) {
    for (let p of pins) {
      p.gem.material.dispose();
    }
    dispose(models);
  }
  models = group(root);
  $("tags").replaceChildren();
  pins.length = 0;
  for (let o of d.landmarks) if (o.kind !== "campfire") landmark(models, o);
  if (d.forest.size)
    bloodLayer(
      models,
      [...d.blood]
        .filter(([k]) => d.forest.has(k))
        .map(([k, mask]) => {
          const [x, z] = pair(k);
          return { x, z, mask: unpack(mask) };
        }),
    );
  if (!playing)
    for (let o of d.pins) {
      let gem = entity(o, models),
        b = document.createElement("button");
      b.textContent = o.title;
      b.title = o.note;
      b.onclick = () => editPin(o);
      $("tags").append(b);
      pins.push({ gem, b, o });
    }
  batch(models);
}
function refreshDecorations() {
  const edge = edgeSites(d, engine.cache);
  const sites = [...edge, ...torchSites(d, engine.cache, edge)].filter(
    (o) =>
      !d.hiddenDecor.has(decorId(o)) &&
      !d.forest.has(key(o.u ?? o.x, o.v ?? o.z)),
  );
  autoProps = sites;
  const count = (kind) => sites.filter((o) => o.kind === kind).length;
  $("reroll").title =
    "重新布置墙砖与边缘装饰　当前有 " +
    count("focal") +
    " 个火盆、" +
    count("flag") +
    " 面旗帜、" +
    count("altar") +
    " 张祭桌、" +
    count(undefined) +
    " 支壁挂火把";
  const signature = JSON.stringify(sites);
  if (decorations?.userData.sites === signature) return;
  if (decorations) dispose(decorations);
  decorations = group(root);
  decorations.userData.sites = signature;
  decorations.name = "边缘装饰";
  const floor = group(decorations);
  for (const site of sites) {
    if (site.kind) {
      edgeProp(floor, site);
      continue;
    }
    const holder = group(decorations);
    if (!site.manual) holder.userData.facing = [site.nx, site.nz];
    sconce(holder, site);
    batch(holder);
  }
  batch(floor);
}
function lightBounds() {
  if (editing) refreshDecorations();

  let [x, z, u, v] = area,
    ok = editing && isFinite(x);
  let r = ok ? Math.max(16, Math.hypot(u - x, v - z) * 0.28 + 6) : 16;
  let target = sun.target.position.set(
    ok ? (x + u) / 4 : 0,
    0,
    ok ? (z + v) / 4 : 0,
  );
  sun.position
    .set(-5, 20, 8)
    .multiplyScalar(r / 16)
    .add(target);
  Object.assign(sun.shadow.camera, {
    left: -r,
    right: r,
    top: r,
    bottom: -r,
    far: r * 5,
  });
  sun.shadow.camera.updateProjectionMatrix();
  lamps.length = movingFire.length = 0;
  (editing ? root : presetRoot).traverse((o) => {
    if (o.userData.motion) movingFire.push(o);
    if (o.isPointLight || o.userData.flame) {
      if (o.isPointLight) o.visible = true;
      o.userData.base ??= o.intensity;
      lamps.push(o);
    }
  });
  lights = lamps.filter((x) => x.isPointLight);
  lastLight = -1;
  updateLightingLabel();
  stats();
}
function ensureForest() {
  if (forest) return;
  forest = woodland();
  scene.add(forest.preset);
  forest.preset.visible = false;
  root.add(forest.base);
}
function terrain(b) {
  engine.rebuildRegion(d, b, true, !b);
  if (d.forest.size || d.landmarks.some((o) => o.kind === "campfire"))
    ensureForest();
  if (forest) forest.rebuild(d, b, engine.cache);
}
function rebuild() {
  suppressAt = null;
  upgradeBlood(d);
  area = bounds();
  for (let k of d.core) add(area, ...pair(k));
  for (let o of [...d.pins, ...d.landmarks]) add(area, o.x, o.z);
  terrain();
  rebuildModels();
  lightBounds();
  ready = true;
  if (editing && objects[tool] && hover) point(hover);
}
function fit() {
  resize();
  let [x, z, u, v] = area,
    ok = editing && isFinite(x);
  ctl.target.set(
    ok ? (x + u) / 4 : -0.38,
    editing ? 1.76 : 2.28,
    ok ? (z + v) / 4 : 0,
  );
  let span = ok ? (u - x + v - z) * 0.177 + 2.46 : 12;
  cam.zoom = ok
    ? Math.min(cam.right / span, cam.top / (span * 0.525 + 3.06))
    : 1;
  if (editing ? d.forest.size : woods)
    cam.zoom = ok
      ? Math.min(cam.right / (span + 4), cam.top / (span * 0.55 + 6))
      : Math.min(cam.right / 15, cam.top / 11.3);
  cam.far = Math.max(260, span * 6);
  cam.position
    .copy(ctl.target)
    .add(
      new T.Vector3(25, editing ? 21.5 : 18.3, 25).multiplyScalar(
        Math.max(1, span / 27),
      ),
    );
  cam.updateProjectionMatrix();
  ctl.update();
}
function mode(v) {
  if (editing === v) return;
  if (editing !== undefined)
    views[editing] = [
      cam.position.clone(),
      ctl.target.clone(),
      cam.zoom,
      cam.far,
    ];
  editing = v;
  document.body.classList.toggle("preview", !v);
  $("view").classList.toggle("on", !v);
  $("edit").classList.toggle("on", v);
  ctl.mouseButtons = {
    LEFT: v ? null : T.MOUSE.ROTATE,
    MIDDLE: T.MOUSE.PAN,
    RIGHT: v ? T.MOUSE.ROTATE : T.MOUSE.PAN,
  };
  ctl.touches.ONE = v ? null : T.TOUCH.ROTATE;
  root.visible = v;
  presetRoot.visible = !v;
  $("tags").hidden = !v;
  grid.visible = v && showGrid;
  if (v && !ready) rebuild();
  lightBounds();
  resize();
  if (!views[v]) fit();
  else {
    let [p, t, z, f] = views[v];
    cam.position.copy(p);
    ctl.target.copy(t);
    cam.zoom = z;
    cam.far = f;
    cam.updateProjectionMatrix();
    ctl.update();
  }
  select(tool);
}
function editPin(p, isNew = false) {
  active = { p, isNew };
  $("delete").hidden = isNew;
  $("kind").value = p.kind;
  $("name").value = p.title;
  $("note").value = p.note;
  $("pin").showModal();
  $("name").select();
}
$("form").onsubmit = (e) => {
  e.preventDefault();
  let { p, isNew } = active;
  remember();
  Object.assign(p, {
    title: $("name").value.trim() || "批注",
    kind: $("kind").value,
    note: $("note").value,
  });
  if (p.kind === "spawn") {
    for (const other of d.pins)
      if (other !== p && other.kind === "spawn") other.kind = "signpost";
    if (p.title === "新批注") p.title = "玩家出生点";
  }
  if (isNew) d.pins.push(p);
  add(area, p.x, p.z);
  $("pin").close();
  rebuildModels();
  lightBounds();
};
$("cancel").onclick = () => $("pin").close();
$("delete").onclick = () => {
  remember();
  d.pins = d.pins.filter((p) => p !== active.p);
  $("pin").close();
  rebuildModels();
  lightBounds();
};

let ray = new T.Raycaster(),
  plane = new T.Plane(new T.Vector3(0, 1, 0), 0),
  hit = new T.Vector3(),
  matrix = new T.Matrix4();
const single = () => !!objects[tool] || tool === "remove" || tool === "pin";
function showGhost(x, z) {
  const valid = d.core.has(key(x, z)) && !d.water.has(key(x, z));
  const item = d.landmarks.find((o) => o.x === x && o.z === z);
  const state = !valid ? "invalid" : item ? "replace" : "ok";
  if (suppressAt === key(x, z)) {
    ghost.base.visible = false;
    return;
  }
  suppressAt = null;
  ghost.show(x, z, rot, state);
  ring.material.color.copy(ghost.marker.color);
  const label = !valid
    ? "需干燥地面"
    : item?.kind === tool
      ? rot === item.rot
        ? "再次点击移除"
        : "调整朝向"
      : item
        ? "替换"
        : "放置";
  $("coord").textContent = label + " · " + rot * 90 + "°　X " + x + "  Z " + z;
}
function point(e) {
  let a = canvas.getBoundingClientRect();
  ray.setFromCamera(
    {
      x: (2 * (e.clientX - a.left)) / a.width - 1,
      y: 1 - (2 * (e.clientY - a.top)) / a.height,
    },
    cam,
  );
  if (!ray.ray.intersectPlane(plane, hit)) return;
  const width = square && !single() ? side : 1;
  const [x, z] = stroke?.line
    ? stroke.line.end(hit.x * 2, hit.z * 2)
    : [brushCenter(hit.x * 2, width), brushCenter(hit.z * 2, width)];
  $("coord").textContent = "X " + x + "   Z " + z;
  if (objects[tool]) showGhost(x, z);
  ring.visible = editing && (!objects[tool] || suppressAt !== key(x, z));
  ring.position.set(x * 0.5, 0.04, z * 0.5);
  updateCursor();
  return [x, z];
}
function place(x, z) {
  if (tool === "pin")
    return editPin(
      {
        x,
        z,
        id: crypto.randomUUID(),
        kind: "signpost",
        title: "新批注",
        note: "",
      },
      true,
    );
  let idx = -1,
    best = tool === "remove" ? 4 : 0.85;
  d.landmarks.forEach((o, i) => {
    let s = Math.hypot(x - o.x, z - o.z);
    if (s < best) {
      idx = i;
      best = s;
    }
  });
  if (tool === "remove") {
    let target;
    for (const o of autoProps) {
      const distance = Math.hypot(x - (o.u ?? o.x), z - (o.v ?? o.z));
      if (distance < best && distance < 2.5) {
        target = o;
        best = distance;
      }
    }
    if (target) {
      remember();
      d.hiddenDecor.add(decorId(target));
      lightBounds();
      notify("已拆除边缘装饰");
      return;
    }
    if (idx < 0) return notify("请靠近构件底部点击");
  }
  if (tool !== "remove" && (!d.core.has(key(x, z)) || d.water.has(key(x, z))))
    return notify("请在干燥的地面上放置");
  remember();
  let match =
    idx >= 0 && d.landmarks[idx].kind === tool && d.landmarks[idx].rot === rot;
  suppressAt = objects[tool] ? key(x, z) : null;
  $("coord").textContent = "X " + x + "   Z " + z;
  ghost.base.visible = false;
  ring.visible = false;
  if (idx >= 0) d.landmarks.splice(idx, 1);
  if (tool !== "remove" && !match) d.landmarks.push({ x, z, kind: tool, rot });
  if (forest) forest.rebuild(d, null, engine.cache);
  rebuildModels();
  lightBounds();
}
function clearSprayPreview() {
  for (const mesh of [...splatterPreview.children]) dispose(mesh);
}
function previewSpray(p) {
  const { points, line, seed } = stroke;
  const last = points.at(-1);
  if (last && last[0] === p[0] && last[1] === p[1]) return;
  if (line && points.length) points.length = 1;
  if (!line || !points.length || points[0][0] !== p[0] || points[0][1] !== p[1])
    points.push(p);
  stroke.last = p;
  stroke.masks = spray(d, points, line ? side / 2 : radius, seed);
  clearSprayPreview();
  const patches = [];
  for (const [k, mask] of stroke.masks) {
    const [x, z] = pair(k);
    patches.push({ x, z, mask });
  }
  bloodLayer(splatterPreview, patches, true);
}
function stamp(x, z, previewOnly = false) {
  let { seen, b } = stroke;
  brushCells(
    x,
    z,
    radius,
    square ? side : 0,
    $("organic").checked,
    d.seed,
    (u, v) => {
      let k = key(u, v);
      if (seen.has(k)) return;
      if (
        tool === "land"
          ? d.core.has(k) && d.forest.has(k) === woods
          : !d.core.has(k)
      )
        return;
      if (d[tool]?.has(k)) return;
      if (!previewOnly) {
        if (tool === "land") {
          d.core.add(k);
          if (woods) {
            d.forest.add(k);
            d.candles.delete(k);
            d.grate.delete(k);
          } else {
            d.forest.delete(k);
            d.flowers.delete(k);
            d.graveyard.delete(k);
          }
        } else if (tool === "clean" && d.stain.has(k)) {
          d.stain.delete(k);
          d.blood.delete(k);
        } else {
          if (tool === "erase") {
            d.core.delete(k);
            d.forest.delete(k);
          }
          if (tool === "flowers" || tool === "graveyard") d.forest.add(k);
          if (tool === "candles" || tool === "grate") d.forest.delete(k);
          d.blood.delete(k);
          for (let s of surfaces) d[s].delete(k);
          if (tool !== "clean" && tool !== "erase") d[tool].add(k);
        }
        seen.add(k);
        add(b, u, v);
        if (stroke.line) return;
      }
      if (live.count < 12000)
        live.setMatrixAt(
          live.count++,
          matrix.makeTranslation(u * 0.5, 0.03, v * 0.5),
        );
    },
  );
  live.instanceMatrix.needsUpdate = true;
}
function previewLine(end) {
  const { line, last } = stroke;
  if (last && last[0] === end[0] && last[1] === end[1]) return;
  live.count = 0;
  line.blocks(end, (x, z) => stamp(x, z, true));
  stroke.last = end;
}
// OrbitControls handles right drags. Rotate the construction only on a click.
canvas.addEventListener("contextmenu", (e) => e.preventDefault());
canvas.addEventListener(
  "pointerdown",
  (e) => {
    if (!playing && editing && objects[tool] && e.button === 2 && !stroke) {
      rightPress = { id: e.pointerId, x: e.clientX, y: e.clientY, drag: false };
    }
  },
  true,
);
canvas.addEventListener(
  "pointermove",
  (e) => {
    if (rightPress?.id !== e.pointerId) return;
    if (Math.hypot(rightPress.x - e.clientX, rightPress.y - e.clientY) > 4)
      rightPress.drag = true;
    if (!rightPress.drag) e.stopImmediatePropagation();
  },
  true,
);
canvas.addEventListener(
  "pointerup",
  (e) => {
    if (rightPress?.id !== e.pointerId) return;
    const click =
      !rightPress.drag &&
      Math.hypot(rightPress.x - e.clientX, rightPress.y - e.clientY) <= 4;
    rightPress = null;
    if (editing && objects[tool] && click) {
      hover = { clientX: e.clientX, clientY: e.clientY };
      $("turn").click();
    }
  },
  true,
);
canvas.addEventListener("pointercancel", () => (rightPress = null));
canvas.addEventListener(
  "pointerdown",
  (e) => {
    if (playing || !editing || e.button !== 0 || stroke) return;
    e.stopImmediatePropagation();
    let p = point(e);
    if (!p) return;
    if (single()) {
      place(...p);
      return;
    }
    canvas.setPointerCapture(e.pointerId);
    stroke = {
      id: e.pointerId,
      start: save(d),
      b: bounds(),
      seen: new Set(),
      line: square ? squareLine(hit.x * 2, hit.z * 2, side) : null,
      last: square ? null : p,
    };
    if (tool === "stain") {
      stroke.points = [];
      stroke.seed = Math.floor(Math.random() * 4294967296);
      return previewSpray(p);
    }
    live.material.color.set(
      tool === "water" ? 0x6ed5ee : tool === "erase" ? 0xff6657 : 0xf0b872,
    );
    if (stroke.line) previewLine(p);
    else stamp(...p);
  },
  true,
);
canvas.addEventListener("pointermove", (e) => {
  if (playing || !editing) return;
  if (stroke && stroke.id !== e.pointerId) return;
  hover = { clientX: e.clientX, clientY: e.clientY };
  let p = point(e);
  if (!p || stroke?.id !== e.pointerId) return;
  if (tool === "stain") return previewSpray(p);
  if (stroke.line) return previewLine(p);
  let [a, b] = stroke.last,
    dx = p[0] - a,
    dz = p[1] - b,
    n = Math.ceil(Math.hypot(dx, dz) / Math.max(0.55, radius * 0.25));
  for (let i = 1; i <= n; i++)
    stamp(a + Math.round((dx * i) / n), b + Math.round((dz * i) / n));
  stroke.last = p;
});
canvas.onpointerleave = () => {
  hover = null;
  suppressAt = null;
  ghost.base.visible = false;
  ring.visible = false;
  $("coord").textContent = "";
};
function finish(e) {
  if (!stroke || e.pointerId !== stroke.id) return;
  let { seen, b, start, line } = stroke;
  if (tool === "stain") {
    if (e.type === "pointerup") {
      previewSpray(point(e) || stroke.last);
      applySpray(d, stroke.masks, (k) => {
        seen.add(k);
        add(b, ...pair(k));
      });
    }
    clearSprayPreview();
  } else if (line && e.type === "pointerup")
    line.blocks(point(e) || stroke.last, stamp);
  stroke = null;
  live.count = 0;
  if (line) {
    if (e.type !== "pointerup") {
      ring.visible = false;
      return;
    }
    point(e);
  }
  if (!seen.size)
    return notify(
      tool === "land"
        ? "此处已有相同地形，可切换场景改绘"
        : "未修改地块，请检查落笔位置",
    );
  remember(start);
  if (
    !square &&
    $("snap").checked &&
    ["land", "water", "road"].includes(tool)
  ) {
    let name = tool === "land" ? "core" : tool;
    let filled = snapAndFillSmallGaps(
      d[name],
      2,
      2,
      b,
      (x, z) =>
        name === "core" ||
        (d.core.has(key(x, z)) && !surfaces.some((s) => d[s].has(key(x, z)))),
    );
    for (let k of filled) {
      if (name === "core" && woods) d.forest.add(k);
      add(b, ...pair(k));
    }
  }
  if (tool === "erase" || tool === "water") {
    let n = d.landmarks.length;
    d.landmarks = d.landmarks.filter((o) => !seen.has(key(o.x, o.z)));
    if (n !== d.landmarks.length) rebuildModels();
  }
  if (tool === "land") {
    add(area, b[0], b[1]);
    add(area, b[2], b[3]);
  }
  if (tool === "erase") {
    area = bounds();
    for (let k of d.core) add(area, ...pair(k));
    for (let p of d.pins) add(area, p.x, p.z);
  }
  terrain(b);
  rebuildModels();
  lightBounds();
}
for (let k of ["pointerup", "pointercancel", "lostpointercapture"])
  canvas.addEventListener(k, finish);
function history(from, to) {
  if (!from.length || stroke) return;
  to.push(save(d));
  d = read(from.pop());
  if (woods) d.theme = "forest";
  else delete d.theme;
  rebuild();
}
const previews = new Map();
function themeTools() {
  LABELS.land = woods ? "草地" : "石砖";
  $("theme").value = woods ? "forest" : "dungeon";
  document.body.classList.toggle("woods", woods);
  for (const [k, txt] of Object.entries({
    land: woods ? "草地" : "石砖",
    road: woods ? "泥路" : "石径",
    ruins: woods ? "遗迹" : "断垣",
  }))
    document.querySelector('[data-key="' + k + '"]').lastChild.textContent =
      txt;
  $("reset").textContent = woods ? "默认营地" : "水池示例";
  $("reroll").textContent = woods ? "重生林木" : "重排墙砖";
  updateLightingLabel();
}
function updateLightingLabel() {
  $("time").options[0].textContent = (
    editing ? d.forest.size > d.core.size / 2 : woods
  )
    ? "林间暮色"
    : "原图火光";
}
function switchTheme(next) {
  if (next === woods || stroke || playing) {
    themeTools();
    return;
  }
  if (next) ensureForest();
  previews.set(
    woods,
    editing
      ? views[false]
      : [cam.position.clone(), ctl.target.clone(), cam.zoom, cam.far],
  );
  views[false] = previews.get(next);
  presetRoot.visible = false;
  woods = next;
  if (!ready && !editing) d = woods ? defaultForest() : dungeon();
  if (woods) d.theme = "forest";
  else delete d.theme;
  presetRoot = woods ? forest.preset : original;
  presetRoot.visible = !editing;
  themeTools();
  select("land");
  if (editing) {
    notify(
      woods
        ? "草地 · 在空白处扩建，或覆盖石砖"
        : "石砖 · 在空白处扩建，或覆盖草地",
    );
    return;
  }
  lightBounds();
  if (views[editing]) {
    const [p, t, z, f] = views[editing];
    cam.position.copy(p);
    ctl.target.copy(t);
    cam.zoom = z;
    cam.far = f;
    cam.updateProjectionMatrix();
    ctl.update();
  } else fit();
}
$("theme").onchange = () => switchTheme($("theme").value === "forest");
function replace(data) {
  remember();
  switchTheme(data.theme === "forest");
  d = data;
  rebuild();
  fit();
}
$("undo").onclick = () => history(hist, future);
$("redo").onclick = () => history(future, hist);
$("reset").onclick = () => replace(woods ? defaultForest() : sample());
$("clear").onclick = () =>
  replace(woods ? { ...blank(), theme: "forest" } : blank());
$("road").onclick = () => {
  remember();
  autoRoad(d);
  rebuild();
};
$("reroll").onclick = () => {
  remember();
  d.seed = Math.floor(Math.random() * 1e8);
  d.hiddenDecor.clear();
  rebuild();
};
$("panel").onclick = () => document.body.classList.toggle("collapsed");
$("view").onclick = () => mode(false);
$("edit").onclick = () => mode(true);
$("fit").onclick = fit;
$("grid").onclick = () => {
  grid.visible = showGrid = !showGrid;
  $("grid").classList.toggle("on", showGrid);
};
$("grid").classList.toggle("on", showGrid);
$("turn").onclick = () => {
  rot = (rot + 1) % 4;
  $("turn").textContent = "↻ " + 90 * rot + "°";
  suppressAt = null;
  if (editing && objects[tool]) {
    if (hover) point(hover);
    else showGhost(Math.round(ctl.target.x * 2), Math.round(ctl.target.z * 2));
  }
};
function updateCursor() {
  const box = square && !single();
  if (box && !squareRings.has(side))
    squareRings.set(
      side,
      new T.RingGeometry(1 - 0.22 / side, 1, 4, 1, Math.PI / 4).scale(
        Math.SQRT2,
        Math.SQRT2,
        1,
      ),
    );
  ring.geometry = box ? squareRings.get(side) : roundRing;
  ring.scale.setScalar(single() ? 0.34 : box ? side * 0.25 : radius * 0.5);
}
function setShape(isSquare) {
  if (stroke) return;
  square = isSquare;
  for (const id of ["square", "circle"]) {
    const active = (id === "square") === square;
    $(id).classList.toggle("on", active);
    $(id).setAttribute("aria-pressed", String(active));
  }
  $("roundOptions").hidden = square;
  $("squareInfo").hidden = !square;
  $("dimension").textContent = square ? "边长" : "半径";
  $("radius").max = square ? 33 : 16;
  $("radius").value = square ? side : radius;
  $("radius").oninput();
  updateHint();
}
$("circle").onclick = () => setShape(false);
$("square").onclick = () => setShape(true);
$("radius").oninput = () => {
  if (stroke) {
    $("radius").value = square ? side : radius;
    return;
  }
  if (square) side = +$("radius").value;
  else radius = +$("radius").value;
  $("size").textContent = square ? side + " × " + side + " 格" : radius + " 格";
  $("squareInfo").textContent = "横纵直线 · 每 " + side + " 格吸附";
  if (hover && !single()) return point(hover);
  if (ring.visible && !single()) {
    const width = square ? side : 1;
    ring.position.set(
      brushCenter(hit.x * 2, width) / 2,
      0.04,
      brushCenter(hit.z * 2, width) / 2,
    );
  }
  updateCursor();
};
$("cut").onclick = () => {
  cut = !cut;
  $("cut").classList.toggle("on", cut);
  $("cut").setAttribute("aria-pressed", String(cut));
};
const menu = (title, choices) => {
  $("title").textContent = title;
  $("choices").replaceChildren();
  for (let [text, fn] of Object.entries(choices)) {
    let b = document.createElement("button");
    b.textContent = text;
    b.onclick = async () => {
      $("menu").close();
      try {
        await fn();
      } catch (e) {
        notify("操作失败 · " + e.message);
      }
    };
    $("choices").append(b);
  }
  $("menu").showModal();
};
$("file").onclick = () =>
  menu("地图文件", {
    保存到此浏览器: () => {
      localStorage.setItem("emberWorld3", save(d));
      notify("已在此浏览器保存地图");
    },
    载入本地存档: () => {
      let raw =
        localStorage.getItem("emberWorld3") ??
        localStorage.getItem(woods ? "emberForest3" : "emberDungeon3");
      if (!raw) return notify("尚未在此浏览器保存地图");
      replace(read(raw));
      notify("已载入地图");
    },
    "林间遗址 · 混合示例": () => replace(mixed()),
    ...Object.fromEntries(
      ["emberDungeon3", "emberForest3"]
        .filter((k) => localStorage.getItem(k))
        .map((k) => [
          k === "emberForest3" ? "载入旧森林存档" : "载入旧地牢存档",
          () => replace(read(localStorage.getItem(k))),
        ]),
    ),
    [woods ? "恢复森林营地 · 可撤销" : "恢复地牢模板 · 可撤销"]: () =>
      replace(woods ? defaultForest() : dungeon()),
    "导入 JSON 地图": () => $("open").click(),
  });
$("open").onchange = async (e) => {
  let f = e.target.files[0];
  if (!f) return;
  try {
    replace(read(await f.text()));
    notify("已导入地图");
  } catch {
    notify("导入失败，请检查 JSON 地图格式");
  }
  e.target.value = "";
};
function download(ext, data) {
  let a = document.createElement("a");
  a.download =
    (woods ? "森林营地" : editing ? "烬石地图" : "烬石地牢") + "." + ext;
  if (ext === "png") {
    let raw = atob(data.split(",")[1]),
      bytes = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
    data = bytes;
  }
  a.href = URL.createObjectURL(
    new Blob([data], {
      type:
        ext === "png"
          ? "image/png"
          : ext === "json"
            ? "application/json"
            : "model/gltf-binary",
    }),
  );
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
$("export").onclick = () =>
  menu("导出" + (editing ? "地图" : "场景"), {
    ...(editing
      ? { "JSON　可编辑地图 · v3": () => download("json", save(d)) }
      : {}),
    "PNG　当前视角 · 无界面": () => {
      let a = grid.visible,
        b = ring.visible,
        previewVisible = ghost.base.visible;
      grid.visible = ring.visible = ghost.base.visible = false;
      try {
        renderScene();
        download("png", canvas.toDataURL("image/png"));
      } finally {
        grid.visible = a;
        ring.visible = b;
        ghost.base.visible = previewVisible;
      }
    },
    "GLB　三维模型": async () => {
      notify("正在打包模型…");
      let model = (editing ? root : presetRoot).clone();
      let skip = [];
      model.traverse((o) => {
        if (o.userData.facing) o.visible = true;
        if (o.isSprite || o.isLight) skip.push(o);
      });
      skip.forEach((o) => o.removeFromParent());
      let buf = await new GLTFExporter().parseAsync(model, { binary: true });
      download("glb", buf);
      notify("已生成 GLB 模型");
    },
  });
$("help").onclick = () => {
  menu("操作说明", {});
  $("choices").innerText =
    "「开始游戏」进入当前编辑地图。用批注指定玩家出生点、敌军旗帜与宝箱。网页中 WASD 移动，左键连击，空格翻滚，靠近宝箱取得盾牌和法术，Esc 返回。要使用原项目的装备、背包与技能系统，请用同目录的「启动原版游戏.cmd」打开编辑器。\n\n原图场景可旋转查看。切换顶部场景后，用草地或石砖扩建地图，也可以覆盖原地面。两种地形共用一张地图。水池示例包含批注和多种地面。\n\n左键涂绘，右键旋转，中键或 WASD 平移。滚轮缩放，F 适配，B 切换圆形和方形，方括号调整大小。方形按边长吸附网格，单击画一块。拖动时自动锁定地图横轴或纵轴，回拖缩短直线，松开提交。换方向时重新落笔。Ctrl + Z 撤销，Ctrl + Y 重做。\n\n外墙随地形轮廓自动更新。关闭「剖视」可查看完整墙高，GLB 始终导出整圈墙壁。水域建议使用 2 格以上半径。清表保留地面。选择构件后，绿色可放置，红色为无效位置，琥珀色表示替换或移除。右键单击或 R 旋转，右键拖动视角。左键放置。再次点击同朝向的同类构件底部可移除。Esc 退出预览。外墙会稀疏生成火把、火盆、旗帜和祭桌。可用拆除移除单个装饰，重排墙砖会重新布置。血迹笔刷可在干燥石砖和石径上涂画，清表会优先去掉血迹。批注可点击修改。\n\n文件菜单可保存和载入。请导出 JSON 备份，GLB 仅保存静态模型。";
};
const scaleSelect = $("actorScale");
try {
  const savedScale = localStorage.getItem("emberActorScale");
  if (Array.from(scaleSelect.options).some((o) => o.value === savedScale))
    scaleSelect.value = savedScale;
} catch {}
scaleSelect.onchange = () => {
  try {
    localStorage.setItem("emberActorScale", scaleSelect.value);
  } catch {}
};
if (native) $("play").textContent = "▶ 开始游戏 · Godot";
$("play").onclick = async () => {
  if (stroke || playing || $("play").disabled) return;
  const previous = editing;
  const view = editing ? views[false] : [cam.position, ctl.target, cam.zoom];
  const offset = view
    ? view[0].clone().sub(view[1])
    : new T.Vector3(25, 18.3, 25);
  const previewHeight = previous
    ? Math.max(7.97, (11.98 * wrap.clientHeight) / innerWidth)
    : cam.top;
  const previewZoom =
    view?.[2] ??
    (woods
      ? Math.min(
          (previewHeight * innerWidth) / wrap.clientHeight / 15,
          previewHeight / 11.3,
        )
      : 1);
  mode(true);
  const field = playfield(d, [...autoProps, ...(forest?.obstacles() ?? [])]);
  if (!field) return notify("请先绘制一片可通行的地面");
  field.actorScale = Number(scaleSelect.value);
  field.forest = d.forest.size > d.core.size / 2;
  field.visual = {
    offset: offset.toArray(),
    span: (2 * previewHeight) / previewZoom,
    weather: $("weather").value,
    pixel: Number($("pixel").value),
    valley: pp.valleyEnabled,
    surfels: !!surfelLayer,
    time: timeMode(),
    light: TIME_PRESETS[timeMode()],
    water: Array.from(d.water, pair),
    outdoor: Array.from(d.forest, pair),
    indoor: Array.from(engine.cache.keys(), pair),
  };
  const button = $("play");
  button.disabled = true;
  button.textContent = "正在载入…";
  const saved = [
    cam.position.clone(),
    ctl.target.clone(),
    cam.zoom,
    cam.far,
    cut,
  ];
  function restore() {
    game?.dispose();
    game = null;
    playing = false;
    keys.clear();
    document.body.classList.remove("playing");
    cut = saved[4];
    grid.visible = showGrid;
    ctl.enabled = true;
    rebuildModels();
    lightBounds();
    resize();
    cam.position.copy(saved[0]);
    ctl.target.copy(saved[1]);
    cam.zoom = saved[2];
    cam.far = saved[3];
    cam.updateProjectionMatrix();
    ctl.update();
  }
  try {
    playing = true;
    rightPress = null;
    hover = null;
    keys.clear();
    grid.visible = ring.visible = ghost.base.visible = false;
    ctl.enabled = false;
    cut = true;
    rebuildModels();
    lightBounds();
    document.querySelector("section").inert = true;
    document.querySelector("header").inert = true;
    if (native) {
      try {
        notify("正在将当前地图载入 Godot…");
        await launch(root, field, surfelLayer);
        notify("已启动 Godot 游戏窗口");
      } catch (err) {
        notify(err.message);
      } finally {
        restore();
      }
      return;
    }
    const assets = await loadActors();
    document.body.classList.add("playing");
    resize();
    const start = () =>
      session({
        scene,
        cam,
        target: ctl.target,
        canvas,
        field,
        assets,
        exit(restart) {
          if (restart) {
            game.dispose();
            game = start();
          } else restore();
        },
      });
    game = start();
    $("leave").onclick = restore;
  } catch (e) {
    console.error(e);
    restore();
    if (!previous) mode(false);
    notify("无法启动游戏，请检查角色资源");
  } finally {
    document.querySelector("section").inert = false;
    document.querySelector("header").inert = false;
    button.disabled = false;
    button.textContent = native ? "▶ 开始游戏 · Godot" : "▶ 开始游戏";
  }
};
window.onkeydown = (e) => {
  if (playing) return;
  if (document.querySelector("dialog[open]") || stroke) return;
  let k = e.key.toLowerCase();
  if (["+", "=", "-"].includes(k) && !e.ctrlKey && !e.metaKey && !e.altKey) {
    e.preventDefault();
    scaleSelect.selectedIndex = T.MathUtils.clamp(
      scaleSelect.selectedIndex + (k === "-" ? -1 : 1),
      0,
      scaleSelect.options.length - 1,
    );
    scaleSelect.onchange();
    notify(scaleSelect.selectedOptions[0].textContent + " · 下次开始游戏生效");
    return;
  }
  if ((e.ctrlKey || e.metaKey) && editing && ["z", "y"].includes(k)) {
    e.preventDefault();
    $(k === "y" || e.shiftKey ? "redo" : "undo").click();
    return;
  }
  if (
    e.ctrlKey ||
    e.metaKey ||
    e.altKey ||
    (e.target.tagName === "SELECT" && k.startsWith("arrow"))
  )
    return;
  if (k.startsWith("arrow")) e.preventDefault();
  if (k === "escape" && editing && objects[tool]) select("land");
  if (k === "b" && editing && !e.repeat) setShape(!square);
  if (k === "f") fit();
  if (k === "r" && editing) $("turn").click();
  if (k === "[" || k === "]") {
    $("radius").value = (square ? side : radius) + (k === "[" ? -1 : 1);
    $("radius").oninput();
  }
  keys.add(k);
};
window.onkeyup = (e) => keys.delete(e.key.toLowerCase());
window.onblur = () => keys.clear();
function move(dt) {
  let x =
      +!!(keys.has("d") || keys.has("arrowright")) -
      !!(keys.has("a") || keys.has("arrowleft")),
    y =
      +!!(keys.has("w") || keys.has("arrowup")) -
      !!(keys.has("s") || keys.has("arrowdown"));
  if (!x && !y) return;
  let f = cam.getWorldDirection(new T.Vector3());
  f.y = 0;
  f.normalize();
  let v = new T.Vector3(-f.z, 0, f.x)
    .multiplyScalar(x)
    .addScaledVector(f, y)
    .normalize()
    .multiplyScalar((dt * 8) / cam.zoom);
  ctl.target.add(v);
  cam.position.add(v);
}
ctl.maxPolarAngle = Math.PI * 0.47;
ctl.minPolarAngle = 0.08;
ctl.screenSpacePanning = false;
ctl.maxZoom = 12;
try {
  setValley(localStorage.getItem("emberValley") === "1");
  setSurfels(localStorage.getItem("emberSurfels") === "1");
} catch {}
for (let id of ["time", "weather", "pixel"])
  if (Array.from($(id).options).some((o) => o.value === params.get(id)))
    $(id).value = params.get(id);
if (params.get("demo") === "biomes") d = sample();
if (params.get("demo") === "mixed") d = mixed();
if (params.get("demo") === "forest") switchTheme(true);
themeTools();
mode(
  native ||
    ["biomes", "dungeon", "forest", "mixed"].includes(params.get("demo")),
);

new ResizeObserver(resize).observe(wrap);
const towardsEye = new T.Vector3();
ctl.addEventListener("change", () => {
  if (editing && objects[tool] && hover) point(hover);
});
let last = 0;
function timeMode() {
  return (editing ? d.forest.size > d.core.size / 2 : woods) &&
    $("time").value === "primary"
    ? "dusk"
    : $("time").value;
}
function outdoor(x, z) {
  return editing
    ? d.forest.has(key(Math.round(x * 2), Math.round(z * 2)))
    : woods && Math.max(Math.abs(x), Math.abs(z)) < 10;
}
function sheltered(x, z) {
  return editing && engine.cache.has(key(Math.round(x * 2), Math.round(z * 2)));
}
function surface(x, z) {
  if (!outdoor(x, z)) return null;
  if (!editing) return getGroundHeight(x, z);
  return d.water.has(key(Math.round(x * 2), Math.round(z * 2))) ? -0.36 : 0;
}
function draw(ms) {
  // Keep the last frame while Godot loads the map and allocates its own renderer.
  if (native && playing) {
    requestAnimationFrame(draw);
    return;
  }
  let t = ms / 1000,
    dt = Math.min(t - last, 0.1);
  last = t;
  if (playing) game?.update(dt);
  else {
    move(dt);
    ctl.update();
  }
  if (editing) {
    engine.cutaway(
      towardsEye.subVectors(cam.position, ctl.target).normalize(),
      cut,
    );
    for (const part of decorations.children) {
      const normal = part.userData.facing;
      if (normal)
        part.visible =
          !cut || normal[0] * towardsEye.x + normal[1] * towardsEye.z <= 0.001;
    }
  }

  const blockMode = square && !single();
  grid.scale.setScalar(
    blockMode
      ? side
      : 2 ** Math.max(0, Math.ceil(Math.log2(cam.right / cam.zoom / 24))),
  );
  const step = grid.scale.x * 0.5;
  const offset = blockMode ? -0.25 : 0.25;
  grid.position.x = step * Math.round(ctl.target.x / step) + offset;
  grid.position.z = step * Math.round(ctl.target.z / step) + offset;
  grid.visible = editing && !playing && (showGrid || blockMode);
  blockGrid.visible = blockMode;
  blockGrid.position.y = 0.023 / grid.scale.x;
  grid.material.visible = !blockMode;
  const weather = $("weather").value;
  const time = timeMode();
  env.setTime(time);
  if (pp.valleyEnabled) pp.setAtmosphere(time, weather);
  env.setWeather(weather);
  const { windMult, fireBoost, flash } = env.update(
    t,
    dt,
    ctl.target,
    () => {},
  );
  rain(
    weather === "rain" && (editing ? d.forest.size > 0 : woods),
    dt,
    ctl.target,
    surface,
    windMult,
    flash,
    sheltered,
  );
  if (forest && (woods || editing))
    forest.update(editing, t, dt, weather === "rain", windMult, fireBoost);
  if (lights.length > 15 && (lastLight === -1 || t - lastLight > 0.4)) {
    let v = new T.Vector3(),
      rank = lights
        .map((l) => [
          l.getWorldPosition(v).distanceToSquared(ctl.target) /
            Math.sqrt(l.userData.base),
          l,
        ])
        .sort((a, b) => a[0] - b[0]);
    rank.forEach(([, l], i) => (l.visible = i < 15));
    lastLight = t;
  }
  for (const mesh of movingFire) animateFire(mesh, t);
  for (let [i, l] of lamps.entries()) {
    let a = 1 + 0.066 * Math.sin(t * 9 + i) + 0.045 * Math.cos(t * 13 + i * 6);
    if (l.isSprite) l.material.opacity = 0.155 * a;
    else l.intensity = l.userData.base * a * fireBoost;
  }
  if (editing)
    for (let { gem, o, b } of pins) {
      gem.position.y = 1.94 + 0.068 * Math.sin(t * 2);
      let v = new T.Vector3(o.x / 2, 2.23, o.z / 2).project(cam),
        x = (v.x * 0.5 + 0.5) * wrap.clientWidth,
        y = (0.5 - v.y * 0.5) * wrap.clientHeight;
      b.hidden =
        Math.abs(v.x) > 1 || y < 44 || Math.abs(v.y) > 1 || Math.abs(v.z) > 1;
      b.style.left = Math.max(80, Math.min(wrap.clientWidth - 80, x)) + "px";
      b.style.top = y + "px";
    }
  renderScene();
  requestAnimationFrame(draw);
}
draw(0);
