import * as THREE from 'three';
import { DINER_CENTER, DOOR_Z, getSnowHeight } from './terrain.js';

export const MOOD_PRESETS = {
  midnight: {
    label: '静谧雪夜 · 暗夜雪原上的暖光复古餐馆',
    bgTop: new THREE.Color(0x010510),
    bgMid: new THREE.Color(0x051128),
    bgBot: new THREE.Color(0x020816),
    sunGlowColor: new THREE.Color(0x3a64b0),
    sunGlowStrength: 0.14,
    fogColor: new THREE.Color(0x040d20),
    fogDensity: 0.0115,
    hemiSky: 0x335ca8,
    hemiGround: 0x0a1326,
    hemiIntensity: 0.36,
    keyPos: [-11, 16, 7],
    keyColor: 0x70a2f5,
    keyIntensity: 0.72,
    rimPos: [12, 8, -13],
    rimColor: 0x3b6fd4,
    rimIntensity: 0.34,
    envIntensity: 0.14,
    warmScale: 1.08,
    neonScale: 1.05,
    bulbScale: 1.0,
    snowCount: 900,
    snowSpeed: 1.0,
    snowSize: 0.17,
    snowOpacity: 0.68,
    windX: -0.35,
    windZ: 0.15,
    snowDrift: 0.45,
    blizzardIntensity: 0.0,
    smokeWindX: -1.1,
    smokeWindZ: -0.75,
    smokeRise: 2.55,
    exposure: 0.88,
    bloomStrength: 0.28,
  },
  blizzard: {
    label: '深冬暴雪 · 狂风斜雪与浓重寒雾中的暖光港湾',
    bgTop: new THREE.Color(0x0b1628),
    bgMid: new THREE.Color(0x213552),
    bgBot: new THREE.Color(0x16263d),
    sunGlowColor: new THREE.Color(0x5d7ca8),
    sunGlowStrength: 0.16,
    fogColor: new THREE.Color(0x233856),
    fogDensity: 0.028,
    hemiSky: 0x6988b8,
    hemiGround: 0x16243a,
    hemiIntensity: 0.56,
    keyPos: [-9, 14, 6],
    keyColor: 0x8eaed8,
    keyIntensity: 0.54,
    rimPos: [11, 7, -11],
    rimColor: 0x6289c2,
    rimIntensity: 0.36,
    envIntensity: 0.16,
    warmScale: 1.45,
    neonScale: 1.55,
    bulbScale: 1.25,
    snowCount: 4200,
    snowSpeed: 4.1,
    snowSize: 0.22,
    snowOpacity: 0.88,
    windX: -13.2,
    windZ: 5.8,
    snowDrift: 1.65,
    blizzardIntensity: 1.0,
    smokeWindX: -4.8,
    smokeWindZ: 2.1,
    smokeRise: 1.1,
    exposure: 0.90,
    bloomStrength: 0.38,
  },
  sunny: {
    label: '冬日晴天 · 湛蓝晴空与澄澈雪原暖阳',
    bgTop: new THREE.Color(0x1455b8),
    bgMid: new THREE.Color(0x4b92e3),
    bgBot: new THREE.Color(0xa8d4fc),
    sunGlowColor: new THREE.Color(0xfff4d4),
    sunGlowStrength: 0.55,
    fogColor: new THREE.Color(0x88bef2),
    fogDensity: 0.0012,
    hemiSky: 0x6db6ff,
    hemiGround: 0x2c4a75,
    hemiIntensity: 0.62,
    keyPos: [16, 17, 7],
    keyColor: 0xfff7e6,
    keyIntensity: 3.35,
    rimPos: [-13, 10, -12],
    rimColor: 0x6baeff,
    rimIntensity: 0.18,
    envIntensity: 0.30,
    warmScale: 0.08,
    neonScale: 0.20,
    bulbScale: 0.25,
    snowCount: 0,
    snowSpeed: 0.7,
    snowSize: 0.15,
    snowOpacity: 0.0,
    windX: -0.2,
    windZ: 0.1,
    snowDrift: 0.25,
    blizzardIntensity: 0.0,
    smokeWindX: -0.8,
    smokeWindZ: -0.5,
    smokeRise: 2.8,
    exposure: 0.98,
    bloomStrength: 0.06,
  },
  dawn: {
    label: '破晓晨光 · 低角度金橘日出与修长清晨斜影',
    bgTop: new THREE.Color(0x172756),
    bgMid: new THREE.Color(0x7c4e78),
    bgBot: new THREE.Color(0xf0925b),
    sunGlowColor: new THREE.Color(0xffa65c),
    sunGlowStrength: 0.95,
    fogColor: new THREE.Color(0x6e4e6b),
    fogDensity: 0.0055,
    hemiSky: 0x6d7bc7,
    hemiGround: 0x261d38,
    hemiIntensity: 0.44,
    keyPos: [-22, 5.2, 6.5],
    keyColor: 0xff8c42,
    keyIntensity: 3.45,
    rimPos: [14, 9, -11],
    rimColor: 0x6584d6,
    rimIntensity: 0.22,
    envIntensity: 0.22,
    warmScale: 0.48,
    neonScale: 0.65,
    bulbScale: 0.62,
    snowCount: 480,
    snowSpeed: 0.68,
    snowSize: 0.15,
    snowOpacity: 0.54,
    windX: -0.45,
    windZ: 0.2,
    snowDrift: 0.32,
    blizzardIntensity: 0.0,
    smokeWindX: -1.25,
    smokeWindZ: -0.65,
    smokeRise: 2.65,
    exposure: 0.96,
    bloomStrength: 0.22,
  },
};

function createSkyDome() {
  const geo = new THREE.SphereGeometry(78, 36, 26);
  const m = MOOD_PRESETS.midnight;
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTop: { value: m.bgTop.clone() },
      uMid: { value: m.bgMid.clone() },
      uBot: { value: m.bgBot.clone() },
      uSunDir: { value: new THREE.Vector3(...m.keyPos).normalize() },
      uSunGlowColor: { value: m.sunGlowColor.clone() },
      uSunGlowStrength: { value: m.sunGlowStrength },
    },
    vertexShader: `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 uTop;
      uniform vec3 uMid;
      uniform vec3 uBot;
      uniform vec3 uSunDir;
      uniform vec3 uSunGlowColor;
      uniform float uSunGlowStrength;
      varying vec3 vWorldPos;
      void main() {
        vec3 dir = normalize(vWorldPos);
        float h = dir.y;
        vec3 col = mix(uMid, uTop, smoothstep(-0.02, 0.62, h));
        col = mix(uBot, col, smoothstep(-0.42, 0.06, h));

        // Directional sunrise / sun / moonlight atmospheric horizon glow
        float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
        float broadGlow = pow(sunDot, 4.0) * 0.55;
        float tightGlow = pow(sunDot, 28.0) * 0.75;
        float horizonBand = exp(-abs(h - 0.05) * 4.5) * pow(sunDot, 2.0) * 0.45;
        col += uSunGlowColor * (broadGlow + tightGlow + horizonBand) * uSunGlowStrength;

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const dome = new THREE.Mesh(geo, mat);
  dome.name = 'SkyDome';
  return dome;
}

function createSnowParticles(particleTex) {
  const maxCount = 4200;
  const positions = new Float32Array(maxCount * 3);
  const speeds = new Float32Array(maxCount);
  const phases = new Float32Array(maxCount);
  const span = 34;
  const halfSpan = span / 2;

  for (let i = 0; i < maxCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * span;
    positions[i * 3 + 1] = Math.random() * 20 - 1.5;
    positions[i * 3 + 2] = (Math.random() - 0.5) * span;
    speeds[i] = 0.65 + Math.random() * 1.05;
    phases[i] = Math.random() * Math.PI * 2;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setDrawRange(0, MOOD_PRESETS.midnight.snowCount);

  const mat = new THREE.PointsMaterial({
    color: 0xe6f1ff,
    map: particleTex,
    size: MOOD_PRESETS.midnight.snowSize,
    transparent: true,
    opacity: MOOD_PRESETS.midnight.snowOpacity,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true,
  });

  const points = new THREE.Points(geo, mat);
  points.name = 'FallingSnow';
  let activeCount = MOOD_PRESETS.midnight.snowCount;

  return {
    points,
    setPreset(m) {
      activeCount = m.snowCount;
      geo.setDrawRange(0, activeCount);
      mat.size = m.snowSize;
      mat.opacity = m.snowOpacity;
    },
    update(dt, elapsed, m) {
      if (!points.visible || activeCount === 0) return;
      const arr = geo.attributes.position.array;
      const gust = 1.0 + Math.sin(elapsed * 1.65) * 0.30 + Math.sin(elapsed * 3.8) * 0.12;
      const wx = m.windX * gust;
      const wz = m.windZ * gust;

      for (let i = 0; i < activeCount; i++) {
        const ix = i * 3;
        const sp = speeds[i];
        arr[ix + 1] -= dt * sp * 1.15 * m.snowSpeed;
        arr[ix] += dt * (wx * (0.72 + sp * 0.35) + Math.sin(elapsed * 1.1 + phases[i]) * 0.45 * m.snowDrift);
        arr[ix + 2] += dt * (wz * (0.72 + sp * 0.35) + Math.cos(elapsed * 0.9 + phases[i]) * 0.35 * m.snowDrift);

        // Seamless wrap-around volume so furious angled blizzard snow never leaves empty edges
        if (arr[ix + 1] < -1.8) arr[ix + 1] += 20.5;
        if (arr[ix] < -halfSpan) arr[ix] += span;
        else if (arr[ix] > halfSpan) arr[ix] -= span;
        if (arr[ix + 2] < -halfSpan) arr[ix + 2] += span;
        else if (arr[ix + 2] > halfSpan) arr[ix + 2] -= span;
      }
      geo.attributes.position.needsUpdate = true;
    },
  };
}

// High-speed slanted wind-driven snow streaks & rolling ground-hugging blizzard mist
function createBlizzardEffects(particleTex) {
  const group = new THREE.Group();
  group.name = 'BlizzardEffects';
  group.visible = false;

  // 1. Slanted fast-flying snow wind streaks (LineSegments)
  const streakCount = 850;
  const streakPos = new Float32Array(streakCount * 6);
  const origins = new Float32Array(streakCount * 3);
  const speeds = new Float32Array(streakCount);
  const lengths = new Float32Array(streakCount);
  const span = 30;
  const half = span / 2;

  for (let i = 0; i < streakCount; i++) {
    origins[i * 3] = (Math.random() - 0.5) * span;
    origins[i * 3 + 1] = Math.random() * 15 - 0.5;
    origins[i * 3 + 2] = (Math.random() - 0.5) * span;
    speeds[i] = 0.8 + Math.random() * 0.8;
    lengths[i] = 0.42 + Math.random() * 0.52;
  }

  const streakGeo = new THREE.BufferGeometry();
  streakGeo.setAttribute('position', new THREE.BufferAttribute(streakPos, 3));
  const streakMat = new THREE.LineBasicMaterial({
    color: 0xe2f0ff,
    transparent: true,
    opacity: 0.46,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const streaks = new THREE.LineSegments(streakGeo, streakMat);
  group.add(streaks);

  // 2. Dense swirling low blowing-snow fog billows sweeping across yard & rooftop
  const mistGroup = new THREE.Group();
  group.add(mistGroup);
  const mistCount = 42;
  const mists = [];
  for (let i = 0; i < mistCount; i++) {
    const mMat = new THREE.SpriteMaterial({
      map: particleTex,
      color: 0xcbe0f8,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
    });
    const sp = new THREE.Sprite(mMat);
    const scale = 4.6 + Math.random() * 5.2;
    sp.scale.set(scale * 1.55, scale * 0.72, 1);
    mistGroup.add(sp);
    mists.push({
      sprite: sp,
      x: (Math.random() - 0.5) * 24,
      y: 0.7 + Math.random() * 5.6,
      z: (Math.random() - 0.5) * 24,
      speed: 0.65 + Math.random() * 0.65,
      phase: Math.random() * Math.PI * 2,
      baseOpacity: 0.14 + Math.random() * 0.14,
    });
  }

  return {
    group,
    update(dt, elapsed, m, snowVisible) {
      const active = m.blizzardIntensity > 0.01 && snowVisible;
      group.visible = active;
      if (!active) return;

      const gust = 1.0 + Math.sin(elapsed * 1.85) * 0.32 + Math.sin(elapsed * 4.3) * 0.14;
      const vx = m.windX * gust * 1.18;
      const vy = -4.8 * gust;
      const vz = m.windZ * gust * 1.18;
      const invLen = 1 / Math.hypot(vx, vy, vz);
      const dx = vx * invLen;
      const dy = vy * invLen;
      const dz = vz * invLen;

      const posArr = streakGeo.attributes.position.array;
      for (let i = 0; i < streakCount; i++) {
        const oi = i * 3;
        const sp = speeds[i];
        origins[oi] += vx * dt * sp;
        origins[oi + 1] += vy * dt * sp;
        origins[oi + 2] += vz * dt * sp;

        if (origins[oi + 1] < -1.0) origins[oi + 1] += 16.0;
        if (origins[oi] < -half) origins[oi] += span;
        else if (origins[oi] > half) origins[oi] -= span;
        if (origins[oi + 2] < -half) origins[oi + 2] += span;
        else if (origins[oi + 2] > half) origins[oi + 2] -= span;

        const si = i * 6;
        const l = lengths[i] * (0.85 + 0.3 * gust);
        posArr[si] = origins[oi];
        posArr[si + 1] = origins[oi + 1];
        posArr[si + 2] = origins[oi + 2];
        posArr[si + 3] = origins[oi] - dx * l;
        posArr[si + 4] = origins[oi + 1] - dy * l;
        posArr[si + 5] = origins[oi + 2] - dz * l;
      }
      streakGeo.attributes.position.needsUpdate = true;

      for (const ms of mists) {
        ms.x += m.windX * 0.42 * gust * dt * ms.speed;
        ms.z += m.windZ * 0.42 * gust * dt * ms.speed;
        if (ms.x < -13) ms.x += 26;
        else if (ms.x > 13) ms.x -= 26;
        if (ms.z < -13) ms.z += 26;
        else if (ms.z > 13) ms.z -= 26;

        ms.sprite.position.set(
          ms.x,
          ms.y + Math.sin(elapsed * 0.9 + ms.phase) * 0.35,
          ms.z
        );
        const edgeFade = Math.max(0, 1 - Math.hypot(ms.x, ms.z) / 14.5);
        ms.sprite.material.opacity = ms.baseOpacity * edgeFade * m.blizzardIntensity;
      }
    },
  };
}

function createChimneySmoke(chimneyPos, particleTex) {
  const group = new THREE.Group();
  group.name = 'ChimneySmoke';

  const puffCount = 18;
  const puffs = [];
  for (let i = 0; i < puffCount; i++) {
    const mat = new THREE.SpriteMaterial({
      map: particleTex,
      color: 0xaec4e6,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
    });
    const sprite = new THREE.Sprite(mat);
    group.add(sprite);
    puffs.push({
      sprite,
      age: (i / puffCount) * 5.2,
      life: 5.2,
      seed: i * 1.91,
    });
  }

  return {
    group,
    update(dt, elapsed, m) {
      if (!group.visible) return;
      for (const p of puffs) {
        p.age += dt * (1.0 + m.blizzardIntensity * 0.85);
        if (p.age >= p.life) p.age -= p.life;
        const t = p.age / p.life;

        p.sprite.position.set(
          chimneyPos.x + t * m.smokeWindX + Math.sin(elapsed * 1.1 + p.seed) * 0.22 * t,
          chimneyPos.y + Math.pow(t, 0.82) * m.smokeRise,
          chimneyPos.z + t * m.smokeWindZ + Math.cos(elapsed * 0.85 + p.seed) * 0.18 * t
        );

        const s = 0.26 + t * (1.25 + m.blizzardIntensity * 0.55);
        p.sprite.scale.set(s, s, 1);
        const fadeIn = Math.min(1, t * 4.0);
        const fadeOut = Math.pow(1 - t, 1.65);
        p.sprite.material.opacity = fadeIn * fadeOut * (0.13 + m.blizzardIntensity * 0.05);
      }
    },
  };
}

export function createAtmosphere(scene, chimneyWorldPos, textures) {
  const skyDome = createSkyDome();
  scene.add(skyDome);

  scene.fog = new THREE.FogExp2(
    MOOD_PRESETS.midnight.fogColor.getHex(),
    MOOD_PRESETS.midnight.fogDensity
  );

  // Cool sky/ground hemisphere fill
  const hemiLight = new THREE.HemisphereLight(
    MOOD_PRESETS.midnight.hemiSky,
    MOOD_PRESETS.midnight.hemiGround,
    MOOD_PRESETS.midnight.hemiIntensity
  );
  scene.add(hemiLight);

  // Primary directional light (moon / winter sun / low-angle golden dawn sun)
  const keyLight = new THREE.DirectionalLight(
    MOOD_PRESETS.midnight.keyColor,
    MOOD_PRESETS.midnight.keyIntensity
  );
  keyLight.position.set(...MOOD_PRESETS.midnight.keyPos);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.bias = -0.00045;
  keyLight.shadow.normalBias = 0.036;
  const sc = keyLight.shadow.camera;
  sc.near = 2;
  sc.far = 52;
  sc.left = -15.5;
  sc.right = 15.5;
  sc.top = 15.5;
  sc.bottom = -15.5;
  scene.add(keyLight);

  // Secondary rim fill light
  const rimLight = new THREE.DirectionalLight(
    MOOD_PRESETS.midnight.rimColor,
    MOOD_PRESETS.midnight.rimIntensity
  );
  rimLight.position.set(...MOOD_PRESETS.midnight.rimPos);
  scene.add(rimLight);

  // Signature Warm Amber Diner Light Pool
  const baseY = getSnowHeight(DINER_CENTER.x, DINER_CENTER.z);
  const warmLights = [];
  const addWarmLight = (x, y, z, color, intensity, distance, decay = 1.85) => {
    const l = new THREE.PointLight(color, intensity, distance, decay);
    l.position.set(x, y, z);
    scene.add(l);
    warmLights.push({ light: l, baseIntensity: intensity });
    return l;
  };

  addWarmLight(DINER_CENTER.x, baseY + 1.48, DOOR_Z + 1.25, 0xff9f2e, 5.6, 8.8, 1.65);
  addWarmLight(DINER_CENTER.x + 0.35, baseY + 0.92, DOOR_Z + 2.55, 0xff9224, 3.0, 6.8, 1.7);

  addWarmLight(DINER_CENTER.x - 2.35, baseY + 1.42, DINER_CENTER.z + 1.15, 0xffa030, 4.2, 7.6, 1.65);
  addWarmLight(DINER_CENTER.x + 2.35, baseY + 1.42, DINER_CENTER.z + 1.15, 0xffa030, 4.2, 7.6, 1.65);
  addWarmLight(DINER_CENTER.x - 2.45, baseY + 0.95, DOOR_Z + 1.25, 0xff9526, 2.0, 5.4, 1.75);
  addWarmLight(DINER_CENTER.x + 2.45, baseY + 0.95, DOOR_Z + 1.25, 0xff9526, 2.0, 5.4, 1.75);

  addWarmLight(DINER_CENTER.x + 4.45, baseY + 1.25, DINER_CENTER.z - 0.1, 0xff9628, 3.6, 6.8, 1.75);
  addWarmLight(DINER_CENTER.x, baseY + 1.55, DINER_CENTER.z - 0.55, 0xffa83c, 3.6, 7.2, 1.55);
  addWarmLight(DINER_CENTER.x, baseY + 3.05, DOOR_Z + 0.72, 0xff8030, 1.35, 3.6, 1.9);

  const snowSystem = createSnowParticles(textures.particle);
  scene.add(snowSystem.points);

  const blizzardSystem = createBlizzardEffects(textures.particle);
  scene.add(blizzardSystem.group);

  const smokeSystem = createChimneySmoke(chimneyWorldPos, textures.particle);
  scene.add(smokeSystem.group);

  let currentMood = MOOD_PRESETS.midnight;

  function applyMood(moodKey, renderer, bloomPass) {
    const m = MOOD_PRESETS[moodKey] || MOOD_PRESETS.midnight;
    currentMood = m;

    skyDome.material.uniforms.uTop.value.copy(m.bgTop);
    skyDome.material.uniforms.uMid.value.copy(m.bgMid);
    skyDome.material.uniforms.uBot.value.copy(m.bgBot);
    skyDome.material.uniforms.uSunDir.value.set(...m.keyPos).normalize();
    skyDome.material.uniforms.uSunGlowColor.value.copy(m.sunGlowColor);
    skyDome.material.uniforms.uSunGlowStrength.value = m.sunGlowStrength;

    scene.fog.color.copy(m.fogColor);
    scene.fog.density = m.fogDensity;
    scene.environmentIntensity = m.envIntensity;

    hemiLight.color.setHex(m.hemiSky);
    hemiLight.groundColor.setHex(m.hemiGround);
    hemiLight.intensity = m.hemiIntensity;

    keyLight.position.set(...m.keyPos);
    keyLight.color.setHex(m.keyColor);
    keyLight.intensity = m.keyIntensity;
    keyLight.shadow.camera.updateProjectionMatrix();

    rimLight.position.set(...m.rimPos);
    rimLight.color.setHex(m.rimColor);
    rimLight.intensity = m.rimIntensity;

    for (const w of warmLights) {
      w.light.intensity = w.baseIntensity * m.warmScale;
    }

    snowSystem.setPreset(m);

    if (renderer) renderer.toneMappingExposure = m.exposure;
    if (bloomPass) bloomPass.strength = m.bloomStrength;
    return m;
  }

  return {
    snowSystem,
    blizzardSystem,
    smokeSystem,
    warmLights,
    getCurrentMood: () => currentMood,
    applyMood,
    update(dt, elapsed) {
      snowSystem.update(dt, elapsed, currentMood);
      blizzardSystem.update(dt, elapsed, currentMood, snowSystem.points.visible);
      smokeSystem.update(dt, elapsed, currentMood);

      const pulse = 1.0 + Math.sin(elapsed * 2.4) * 0.02 + Math.sin(elapsed * 5.7) * 0.01;
      for (const w of warmLights) {
        w.light.intensity = w.baseIntensity * currentMood.warmScale * pulse;
      }
    },
  };
}
