import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const $ = id => document.getElementById(id);
const canvas = $('view'), film = $('film'), audio = $('audio');
const modeButtons = [...document.querySelectorAll('[data-mode]')];
const presetButtons = [...document.querySelectorAll('[data-preset]')];
const clock = new THREE.Timer();
clock.connect(document);
const tick = { value: 0 }, skyPulse = { value: 0 };
const movement = new Set();
const state = { mode: 'explore', ready: false, playing: false, sound: false, time: 0, error: false };
let renderer, composer, scene, camera, controls, sky, precipitation, tour;
let cityRoot, bridgeFill, lightFill, moon, projectionShiftX = 0, projectionShiftY = 0;
const animated = [];
const aPosition = new THREE.Vector3(), bPosition = new THREE.Vector3();
const aRotation = new THREE.Quaternion(), bRotation = new THREE.Quaternion();
const motion = new THREE.Vector3(), right = new THREE.Vector3();
const vertical = new THREE.Vector3(0, 1, 0);

function setMode(mode) {
  if (state.mode === 'film' && mode !== 'film') film.pause();
  pauseTour();
  state.mode = mode;
  $('experience').classList.toggle('film', mode === 'film');
  for (const button of modeButtons) button.setAttribute('aria-pressed', button.dataset.mode === mode);
  $('explore-tools').hidden = mode !== 'explore';
  $('tour-tools').hidden = mode !== 'tour';
  canvas.hidden = mode === 'film';
  film.hidden = mode !== 'film';
  $('loader').hidden = mode === 'film' || state.ready;
  $('subtitle').textContent = mode === 'film' ? '山城夜雨 · 原始成片' : '山城夜雨 · 实时预览';
  if (mode === 'film') {
    if (!film.getAttribute('src')) film.src = './assets/film.mp4';
    film.play().catch(() => {});
  } else if (state.ready) {
    controls.enabled = mode === 'explore';
    if (mode === 'tour') {
      setView(state.time);
    } else {
      syncOrbit();
    }
    resize();
  }
}

function updateTime() {
  $('seek').value = state.time;
  $('time').textContent = `0:${String(Math.floor(state.time)).padStart(2, '0')}`;
}

function playTour() {
  if (!state.ready) return;
  if (state.time >= tour.duration) state.time = 0;
  state.playing = true;
  $('play').textContent = '暂停';
  if (state.sound) {
    audio.currentTime = state.time;
    audio.play().catch(() => setSound(false));
  }
}

function pauseTour() {
  state.playing = false;
  $('play').textContent = '播放';
  audio.pause();
}

function setSound(on) {
  state.sound = on;
  $('sound').textContent = on ? '关闭声音' : '开启声音';
  $('sound').setAttribute('aria-pressed', on);
  if (!on) audio.pause();
}

for (const button of modeButtons) button.addEventListener('click', () => setMode(button.dataset.mode));
for (const button of presetButtons) button.addEventListener('click', () => {
  if (!state.ready) return;
  for (const preset of presetButtons) preset.setAttribute('aria-pressed', preset === button);
  setView(Number(button.dataset.preset));
  syncOrbit();
});
$('play').addEventListener('click', () => state.playing ? pauseTour() : playTour());
$('sound').addEventListener('click', () => {
  setSound(!state.sound);
  if (state.playing && state.sound) {
    audio.currentTime = state.time;
    audio.play().catch(() => setSound(false));
  }
});
$('seek').addEventListener('input', event => {
  state.time = Number(event.target.value);
  if (state.sound && audio.readyState) audio.currentTime = state.time;
  updateTime();
  if (state.ready) setView(state.time);
});
window.addEventListener('keydown', event => {
  if (state.mode !== 'explore' || /^(input|video)$/i.test(event.target.tagName)) return;
  if (/^(Key[WASDEQ]|Arrow(Up|Down|Left|Right))$/.test(event.code)) {
    event.preventDefault(); movement.add(event.code);
  }
});
window.addEventListener('keyup', event => movement.delete(event.code));
window.addEventListener('blur', () => movement.clear());

function applyProjection(lens) {
  camera.fov = Math.min(80, THREE.MathUtils.radToDeg(2 * Math.atan(18 / lens / camera.aspect)));
  camera.updateProjectionMatrix();
  camera.projectionMatrix.elements[8] = 2 * projectionShiftX;
  camera.projectionMatrix.elements[9] = 2 * projectionShiftY * camera.aspect;
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
  camera.userData.lens = lens;
}

function setView(time) {
  const frame = THREE.MathUtils.clamp(time * tour.fps, 0, tour.frames.length - 1);
  const index = Math.floor(frame), amount = frame - index;
  const a = tour.frames[index], b = tour.frames[Math.min(index + 1, tour.frames.length - 1)];
  camera.position.fromArray(a).lerp(bPosition.fromArray(b), amount);
  camera.quaternion.fromArray(a, 3).slerp(bRotation.fromArray(b, 3), amount);
  projectionShiftX = THREE.MathUtils.lerp(a[8], b[8], amount);
  projectionShiftY = THREE.MathUtils.lerp(a[9], b[9], amount);
  applyProjection(THREE.MathUtils.lerp(a[7], b[7], amount));
}

function syncOrbit() {
  controls.target.copy(camera.position).addScaledVector(camera.getWorldDirection(motion), 10);
  controls.update();
}

function resize() {
  if (!renderer) return;
  const rect = $('stage').getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  camera.aspect = rect.width / rect.height;
  applyProjection(camera.userData.lens || 20.4);
  renderer.setSize(rect.width, rect.height, false);
  composer.setSize(rect.width, rect.height);
}

function moveCamera(dt) {
  if (!movement.size) return;
  const forward = Number(movement.has('KeyW') || movement.has('ArrowUp')) - Number(movement.has('KeyS') || movement.has('ArrowDown'));
  const sideways = Number(movement.has('KeyD') || movement.has('ArrowRight')) - Number(movement.has('KeyA') || movement.has('ArrowLeft'));
  const height = Number(movement.has('KeyE')) - Number(movement.has('KeyQ'));
  camera.getWorldDirection(motion);
  motion.y = 0; motion.normalize();
  right.crossVectors(motion, vertical).normalize();
  motion.multiplyScalar(forward).addScaledVector(right, sideways).addScaledVector(vertical, height);
  motion.normalize().multiplyScalar(dt * 9);
  if (camera.position.y + motion.y < 1) motion.y = 1 - camera.position.y;
  camera.position.add(motion);
  controls.target.add(motion);
}

const noiseGLSL = `
float rainHash(vec3 p) {
  p = fract(p * .3183099 + vec3(.11,.27,.43));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x+p.y+p.z));
}
float rainNoise(vec3 p) {
  vec3 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(mix(rainHash(i),rainHash(i+vec3(1,0,0)),f.x),mix(rainHash(i+vec3(0,1,0)),rainHash(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(rainHash(i+vec3(0,0,1)),rainHash(i+vec3(1,0,1)),f.x),mix(rainHash(i+vec3(0,1,1)),rainHash(i+vec3(1,1,1)),f.x),f.y),f.z);
}`;

function buildSky() {
  return new THREE.Mesh(new THREE.SphereGeometry(650, 28, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, uniforms: { uTime: tick, uPulse: skyPulse },
    vertexShader: `varying vec3 vSky; void main(){vSky=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `uniform float uTime,uPulse; varying vec3 vSky; ${noiseGLSL}
      void main(){
        vec3 d=normalize(vSky);
        vec3 p=d*5.3*vec3(1.,2.85,1.)+vec3(uTime*.012,0.,0.);
        float c=rainNoise(p)*.52+rainNoise(p*2.03)*.28+rainNoise(p*4.07)*.14+rainNoise(p*8.09)*.06;
        float haze=exp(-abs(d.y+.026)*4.7);
        float shaft=exp(-pow((d.x+.25)*6.,2.0))*smoothstep(-.12,.14,d.y)*(1.-smoothstep(.25,.78,d.y));
        vec3 blue=mix(vec3(.007,.018,.032),vec3(.030,.092,.156),smoothstep(.24,.76,c));
        blue+=vec3(.010,.043,.076)*haze+vec3(.020,.071,.13)*shaft;
        gl_FragColor=vec4(blue*(1.+uPulse*2.45),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  }));
}

function buildRain() {
  const count = 2700;
  const positions = new Float32Array(count * 6);
  const parameters = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    const radius = i < 1850 ? 16 : 65;
    const x = (Math.random() - .5) * radius * 2;
    const z = Math.random() * radius * 2;
    const y = Math.random() * 34;
    positions.set([x,y,z,x,y,z], i * 6);
    const seed = Math.random();
    parameters.set([0,seed,1,seed], i * 4);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions,3));
  geometry.setAttribute('rainParams', new THREE.BufferAttribute(parameters,2));
  const material = new THREE.ShaderMaterial({
    depthWrite:false, transparent:true, uniforms:{uTime:tick, uPulse:skyPulse},
    vertexShader:`uniform float uTime;attribute vec2 rainParams;varying float alpha;
      void main(){vec3 p=position;p.y=mod(p.y-uTime*(6.+rainParams.y*6.),34.)-18.;p.z=-p.z+7.;p.x+=p.y*.10;
      p+=vec3(.12,.62,.09)*rainParams.x*(.24+rainParams.y*.89);
      vec4 at=modelViewMatrix*vec4(p,1.);alpha=smoothstep(1.,6.,-at.z)*(1.-smoothstep(45.,120.,-at.z))*(.17+rainParams.y*.13);
      gl_Position=projectionMatrix*at;}`,
    fragmentShader:`uniform float uPulse; varying float alpha;void main(){gl_FragColor=vec4(vec3(.31,.53,.73)*(1.+uPulse*.45),alpha);}`
  });
  const rain = new THREE.LineSegments(geometry, material);
  rain.frustumCulled = false;
  return rain;
}

function weatheredMaterial(material) {
  const kind = material.userData.kind;
  const textured = kind !== 'emissive' && kind !== 'ridge';
  if (kind === 'emissive') material.emissiveIntensity *= .69;
  const ground = kind === 'road' || kind === 'water';
  material.customProgramCacheKey = () => `rain-${kind}`;
  material.onBeforeCompile = shader => {
    shader.uniforms.rainTime = tick;
    shader.vertexShader = `uniform float rainTime; varying vec3 rainWorld;\n${shader.vertexShader}`;
    shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      ${kind === 'foliage' ? 'transformed.x += sin(rainTime*3.7+position.z*.61+position.y*.8)*.07*smoothstep(.7,5.5,position.y);' : ''}
      rainWorld = (modelMatrix * vec4(transformed, 1.)).xyz;`);
    shader.fragmentShader = `uniform float rainTime; varying vec3 rainWorld;\n${textured ? noiseGLSL : ''}\n${shader.fragmentShader}`;
    const scale = kind === 'wood' ? 'vec3(8.,.41,5.)' : kind === 'tile' ? 'vec3(6.,4.,6.)' : 'vec3(4.4,4.1,4.4)';
    if (textured) shader.fragmentShader = shader.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      float blotch = rainNoise(rainWorld*${scale});
      float grain = rainNoise(rainWorld*${scale}*7.8);
      diffuseColor.rgb *= .56+.54*blotch+.20*grain;`);
    if (ground) {
      shader.fragmentShader = shader.fragmentShader.replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        roughnessFactor *= .43+blotch*.97;`);
      shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', `
        float alley=(1.-smoothstep(3.0,4.8,abs(rainWorld.x)))*(1.-smoothstep(5.,16.,-rainWorld.z));
        float wave=rainNoise(vec3(rainWorld.x*3.9,rainWorld.z*8.7,rainTime*1.8));
        float trickle=pow(max(0.,wave*.78+grain*.22),3.);
        float lx=1.74+.24*sin(rainWorld.z*.42)+.46*sin(rainWorld.z*2.2+wave*5.);
        float warm=exp(-2.3*abs(rainWorld.x-lx))*(.69+.31*sin(rainWorld.z*.42));
        float cool=exp(-.64*abs(rainWorld.x+.8));
        outgoingLight+=alley*trickle*(vec3(.75,.28,.061)*warm+vec3(.093,.22,.39)*cool)*${kind === 'water' ? '1.55' : '.66'};
        #include <opaque_fragment>`);
    }
    shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', `
      #ifdef USE_FOG
        float overRiver=smoothstep(18.,42.,-rainWorld.z);
        float lowMist=exp(-pow((rainWorld.y-3.8)*.16,2.0));
        float bridgeMist=exp(-pow((rainWorld.y-24.5)*.19,2.0))*smoothstep(66.,85.,-rainWorld.z);
        float sceneMist=overRiver*smoothstep(12.,55.,vFogDepth)*(.42*lowMist+.25*bridgeMist);
        outgoingLight=mix(outgoingLight,vec3(.048,.112,.196),sceneMist);
      #endif
      #include <opaque_fragment>`);
  };
}

function collectAssets(gltf) {
  cityRoot = gltf.scene;
  const changed = new Set();
  cityRoot.traverse(obj => {
    if (tour.rigs[obj.name]) animated.push({obj, poses:tour.rigs[obj.name]});
    if (!obj.isMesh || changed.has(obj.material)) return;
    changed.add(obj.material);
    weatheredMaterial(obj.material);
  });
  scene.add(cityRoot);
  for (const lamp of tour.lamps) {
    const light = new THREE.PointLight(0xffad73, 11, 13, 1.68);
    light.position.fromArray(lamp.position);
    const holder = lamp.rig && cityRoot.getObjectByName(lamp.rig);
    if (holder) {
      holder.updateWorldMatrix(true,false);
      holder.worldToLocal(light.position);
      holder.add(light);
    } else scene.add(light);
  }
}

function weather(dt) {
  if (state.mode === 'tour') tick.value = state.time;
  else tick.value += dt;
  const weatherTime = state.mode === 'tour' ? state.time : tick.value % tour.duration;
  const frame = weatherTime * tour.fps;
  const index = Math.min(Math.floor(frame), tour.frames.length - 1);
  const blend = frame - index;
  for (const {obj,poses} of animated) {
    const a=poses[index], b=poses[Math.min(index+1,poses.length-1)];
    obj.position.copy(aPosition.fromArray(a).lerp(bPosition.fromArray(b), blend));
    obj.quaternion.copy(aRotation.fromArray(a,3).slerp(bRotation.fromArray(b,3),blend));
  }
  const since = state.mode === 'tour' ? state.time - 22 : -1;
  skyPulse.value = since >= 0 ? Math.exp(-since * 12) : 0;
  moon.intensity = 1.45 + skyPulse.value * 1.30;
  lightFill.intensity = .83 + skyPulse.value * .61;
  sky.position.copy(camera.position);
  precipitation.position.copy(camera.position);
}

function draw() {
  clock.update();
  const dt = Math.min(clock.getDelta(), .075);
  if (!state.ready || state.mode === 'film') return;
  if (state.mode === 'explore') {
    moveCamera(dt);
    controls.update();
  } else if (state.playing) {
    const synced = state.sound && !audio.paused && audio.readyState >= 2;
    state.time = Math.min(tour.duration, synced ? audio.currentTime : state.time + dt);
    if (state.time >= tour.duration) pauseTour();
    setView(state.time);
    updateTime();
  }
  weather(dt);
  composer.render();
}

async function init() {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.35));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.03;
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x091624);
  scene.fog = new THREE.FogExp2(0x1e364c, .0050);
  camera = new THREE.PerspectiveCamera(52, 1, .11, 990);
  controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = .12;
  controls.minDistance = 1.25; controls.maxDistance = 160;
  controls.maxPolarAngle = Math.PI * .91;
  controls.zoomSpeed = 1.05;
  const frameBuffer = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 2 });
  composer = new EffectComposer(renderer, frameBuffer);
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(new UnrealBloomPass(new THREE.Vector2(1,1), .28, .36, .84));
  composer.addPass(new OutputPass());
  lightFill = new THREE.HemisphereLight(0x9ac6f7, 0x2d2831, .78);
  moon = new THREE.DirectionalLight(0x9cc5ff, 1.36);
  moon.position.set(-12, 23, -24);
  const facade = new THREE.DirectionalLight(0xffb984,.16);
  facade.position.set(-4, 5, 23);
  bridgeFill = new THREE.PointLight(0xffb45e, 210, 58, 1.43);
  bridgeFill.position.set(15, 22, -93);
  sky = buildSky(); sky.renderOrder = -1;
  precipitation = buildRain();
  scene.add(sky,precipitation,lightFill,moon,facade,bridgeFill);
  resize(); window.addEventListener('resize', resize);
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const [metadata, gltf] = await Promise.all([
    fetch('./assets/tour.json').then(result => {
      if (!result.ok) throw new Error('Camera track unavailable');
      return result.json();
    }),
    loader.loadAsync('./assets/alley.glb', event => {
      if (event.lengthComputable) $('loading-text').textContent = `正在载入三维雨巷 ${Math.round(event.loaded / event.total * 100)}%`;
    })
  ]);
  tour = metadata;
  collectAssets(gltf);
  state.ready = true;
  setView(0);
  if (state.mode === 'explore') syncOrbit();
  controls.enabled = state.mode === 'explore';
  if (state.mode !== 'film') $('loader').hidden = true;
  $('ready').hidden = false;
  canvas.classList.add('live');
  $('poster').hidden = true;
  Object.assign(window, { renderer, scene, rainPreview: { state, camera, tour, cityRoot } });
  renderer.setAnimationLoop(draw);
}

init().catch(error => {
  console.error(error);
  state.error = true;
  $('loader').classList.add('failed');
  $('loading-text').textContent = '三维场景载入失败。可以切换到「原渲染」播放视频。';
});
