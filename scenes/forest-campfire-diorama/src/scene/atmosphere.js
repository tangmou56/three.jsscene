import * as THREE from 'three';
import { mulberry32, lerp, clamp } from '../utils/rng.js';

const TIME_PRESETS = {
  dusk: {
    hemiSky: 0x95b0c7,
    hemiGround: 0x3f3730,
    hemiInt: 1.65,
    keyCol: 0xe6cf9a,
    keyInt: 1.92,
    rimCol: 0x7d99b5,
    rimInt: 0.85,
    fillCol: 0x6d7491,
    fillInt: 0.42,
    shadowTint: [0.9, 0.95, 1.08],
    midTint: [1.03, 1.0, 0.91],
    exposure: 1.28,
    bloom: 0.9,
    fireBoost: 1.0,
    fireflies: 0.0,
  },
  night: {
    hemiSky: 0x45689e,
    hemiGround: 0x121826,
    hemiInt: 0.92,
    keyCol: 0x7aa4e0,
    keyInt: 0.84,
    rimCol: 0x527db8,
    rimInt: 0.78,
    fillCol: 0x384b75,
    fillInt: 0.34,
    shadowTint: [0.72, 0.85, 1.24],
    midTint: [0.82, 0.92, 1.15],
    exposure: 1.14,
    bloom: 1.28,
    fireBoost: 1.55,
    fireflies: 1.0,
  },
  dawn: {
    hemiSky: 0xc2cfe6,
    hemiGround: 0x54453a,
    hemiInt: 1.85,
    keyCol: 0xffc684,
    keyInt: 2.28,
    rimCol: 0xf0a68d,
    rimInt: 0.94,
    fillCol: 0x9295b5,
    fillInt: 0.48,
    shadowTint: [0.94, 0.93, 1.08],
    midTint: [1.09, 1.01, 0.9],
    exposure: 1.32,
    bloom: 0.82,
    fireBoost: 0.85,
    fireflies: 0.0,
  },
  day: {
    hemiSky: 0xd0e6fa,
    hemiGround: 0x5e5c42,
    hemiInt: 2.08,
    keyCol: 0xfff1cf,
    keyInt: 2.58,
    rimCol: 0x9ec4e3,
    rimInt: 0.74,
    fillCol: 0x96a6ba,
    fillInt: 0.54,
    shadowTint: [0.93, 0.98, 1.05],
    midTint: [1.04, 1.03, 0.97],
    exposure: 1.35,
    bloom: 0.62,
    fireBoost: 0.65,
    fireflies: 0.0,
  },
};

export function createAtmosphereSystem({ scene, hemiLight, keyLight, rimLight, rightFill, pipeline }) {
  const rng = mulberry32(4049);
  let timeMode = 'dusk';
  let weatherMode = 'clear';

  // Smooth transition state
  const curHemiSky = new THREE.Color(TIME_PRESETS.dusk.hemiSky);
  const curHemiGround = new THREE.Color(TIME_PRESETS.dusk.hemiGround);
  const curKeyCol = new THREE.Color(TIME_PRESETS.dusk.keyCol);
  const curRimCol = new THREE.Color(TIME_PRESETS.dusk.rimCol);
  const curFillCol = new THREE.Color(TIME_PRESETS.dusk.fillCol);
  const tgtColor = new THREE.Color();

  let curHemiInt = TIME_PRESETS.dusk.hemiInt;
  let curKeyInt = TIME_PRESETS.dusk.keyInt;
  let curRimInt = TIME_PRESETS.dusk.rimInt;
  let curFillInt = TIME_PRESETS.dusk.fillInt;
  let curExposure = TIME_PRESETS.dusk.exposure;
  let curBloom = TIME_PRESETS.dusk.bloom;
  let curFireBoost = 1.0;
  let curWindMult = 1.0;
  let curWetness = 0.0;
  let curFireflyAlpha = 0.0;

  let lightningFlash = 0.0;
  let nextLightningIn = 6.5;

  const weatherGroup = new THREE.Group();
  weatherGroup.name = 'WeatherAtmosphere';
  scene.add(weatherGroup);

  // =========================================================
  // 1. FALLING RAIN STREAKS (Slanted crisp pixel rain following camera target)
  // =========================================================
  const RAIN_COUNT = 440;
  const RAIN_SPAN = 34;
  const RAIN_HEIGHT = 20;
  const rainPositions = new Float32Array(RAIN_COUNT * 2 * 3);
  const rainSeeds = [];

  for (let i = 0; i < RAIN_COUNT; i++) {
    rainSeeds.push({
      x: (rng() - 0.5) * RAIN_SPAN,
      y: rng() * RAIN_HEIGHT,
      z: (rng() - 0.5) * RAIN_SPAN,
      speed: 14.5 + rng() * 6.5,
      len: 0.72 + rng() * 0.52,
    });
  }

  const rainGeo = new THREE.BufferGeometry();
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPositions, 3));
  const rainMat = new THREE.LineBasicMaterial({
    color: 0x7ba0c4,
    transparent: true,
    opacity: 0.24,
    depthWrite: false,
  });
  const rainLines = new THREE.LineSegments(rainGeo, rainMat);
  rainLines.frustumCulled = false;
  rainLines.visible = false;
  weatherGroup.add(rainLines);

  // Rain ground splash droplets
  const SPLASH_COUNT = 75;
  const splashPos = new Float32Array(SPLASH_COUNT * 3);
  const splashData = [];
  for (let i = 0; i < SPLASH_COUNT; i++) {
    splashData.push({
      x: (rng() - 0.5) * 20,
      z: (rng() - 0.5) * 20,
      age: rng(),
      speed: 2.2 + rng() * 1.8,
    });
  }
  const splashGeo = new THREE.BufferGeometry();
  splashGeo.setAttribute('position', new THREE.BufferAttribute(splashPos, 3));
  const splashMat = new THREE.PointsMaterial({
    color: 0x8fb4d6,
    size: 1.35,
    sizeAttenuation: false,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
  });
  const splashPoints = new THREE.Points(splashGeo, splashMat);
  splashPoints.frustumCulled = false;
  splashPoints.visible = false;
  weatherGroup.add(splashPoints);

  // =========================================================
  // 2. GENTLE DRIFTING PIXEL SNOWFLAKES
  // =========================================================
  const SNOW_COUNT = 280;
  const snowPos = new Float32Array(SNOW_COUNT * 3);
  const snowData = [];
  for (let i = 0; i < SNOW_COUNT; i++) {
    snowData.push({
      x: (rng() - 0.5) * RAIN_SPAN,
      y: rng() * RAIN_HEIGHT,
      z: (rng() - 0.5) * RAIN_SPAN,
      speed: 1.65 + rng() * 1.4,
      phase: rng() * Math.PI * 2,
      sway: 0.45 + rng() * 0.65,
    });
  }
  const snowGeo = new THREE.BufferGeometry();
  snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPos, 3));
  const snowMat = new THREE.PointsMaterial({
    color: 0xc2d4e8,
    size: 1.5,
    sizeAttenuation: false,
    transparent: true,
    opacity: 0.62,
    depthWrite: false,
  });
  const snowPoints = new THREE.Points(snowGeo, snowMat);
  snowPoints.frustumCulled = false;
  snowPoints.visible = false;
  weatherGroup.add(snowPoints);

  // =========================================================
  // 3. MAGICAL MIDNIGHT FIREFLIES (Glowing warm-gold dots in Night mode)
  // =========================================================
  const FLY_COUNT = 46;
  const flyPos = new Float32Array(FLY_COUNT * 3);
  const flyCol = new Float32Array(FLY_COUNT * 3);
  const flyData = [];
  for (let i = 0; i < FLY_COUNT; i++) {
    flyData.push({
      x: (rng() - 0.5) * 24,
      y: 0.6 + rng() * 4.4,
      z: (rng() - 0.5) * 24,
      phase: rng() * Math.PI * 2,
      speed: 0.6 + rng() * 0.9,
      blinkSpeed: 1.5 + rng() * 2.1,
    });
  }
  const flyGeo = new THREE.BufferGeometry();
  flyGeo.setAttribute('position', new THREE.BufferAttribute(flyPos, 3));
  flyGeo.setAttribute('color', new THREE.BufferAttribute(flyCol, 3));
  const flyMat = new THREE.PointsMaterial({
    size: 2.4,
    sizeAttenuation: false,
    vertexColors: true,
    transparent: true,
    opacity: 0.95,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const flyPoints = new THREE.Points(flyGeo, flyMat);
  flyPoints.frustumCulled = false;
  flyPoints.visible = false;
  weatherGroup.add(flyPoints);

  function setTime(mode) {
    if (TIME_PRESETS[mode]) timeMode = mode;
  }

  function setWeather(mode) {
    if (['clear', 'rain', 'snow'].includes(mode)) weatherMode = mode;
  }

  function update(elapsed, dt, focusTarget, onWetnessChange) {
    const preset = TIME_PRESETS[timeMode] || TIME_PRESETS.dusk;
    const isRain = weatherMode === 'rain';
    const isSnow = weatherMode === 'snow';

    // Weather modifies ambient light & tone subtly
    const weatherDim = isRain ? 0.74 : isSnow ? 0.92 : 1.0;
    const targetWet = isRain ? 0.85 : 0.0;
    const targetWind = isRain ? 2.45 : isSnow ? 1.45 : 1.0;

    // Occasional soft distant lightning flash during rain
    if (isRain) {
      nextLightningIn -= dt;
      if (nextLightningIn <= 0) {
        lightningFlash = 0.85 + rng() * 0.55;
        nextLightningIn = 7.0 + rng() * 8.0;
      }
      lightningFlash = Math.max(0, lightningFlash - dt * 4.8);
    } else {
      lightningFlash = 0;
    }

    const k = clamp(dt * 4.2, 0.04, 1.0);

    // Lerp light colors & intensities smoothly
    curHemiSky.lerp(tgtColor.setHex(preset.hemiSky), k);
    curHemiGround.lerp(tgtColor.setHex(preset.hemiGround), k);
    curKeyCol.lerp(tgtColor.setHex(preset.keyCol), k);
    curRimCol.lerp(tgtColor.setHex(preset.rimCol), k);
    curFillCol.lerp(tgtColor.setHex(preset.fillCol), k);

    curHemiInt = lerp(curHemiInt, preset.hemiInt * weatherDim, k);
    curKeyInt = lerp(curKeyInt, preset.keyInt * (isRain ? 0.62 : weatherDim), k);
    curRimInt = lerp(curRimInt, preset.rimInt * (isRain ? 1.15 : 1.0), k);
    curFillInt = lerp(curFillInt, preset.fillInt, k);

    hemiLight.color.copy(curHemiSky);
    hemiLight.groundColor.copy(curHemiGround);
    hemiLight.intensity = curHemiInt + lightningFlash * 1.1;

    keyLight.color.copy(curKeyCol);
    keyLight.intensity = curKeyInt + lightningFlash * 1.8;

    rimLight.color.copy(curRimCol);
    rimLight.intensity = curRimInt + lightningFlash * 0.9;

    rightFill.color.copy(curFillCol);
    rightFill.intensity = curFillInt;

    // Lerp post-processing color grading uniforms
    const tgtShadow = [
      preset.shadowTint[0] * (isRain ? 0.92 : isSnow ? 0.95 : 1.0),
      preset.shadowTint[1] * (isRain ? 0.97 : isSnow ? 0.99 : 1.0),
      preset.shadowTint[2] * (isRain ? 1.12 : isSnow ? 1.08 : 1.0),
    ];
    const tgtMid = [
      preset.midTint[0] * (isRain ? 0.93 : 1.0),
      preset.midTint[1] * (isRain ? 0.97 : 1.0),
      preset.midTint[2] * (isRain ? 1.08 : isSnow ? 1.05 : 1.0),
    ];

    pipeline.uniforms.uShadowTint.value.lerp(new THREE.Vector3(...tgtShadow), k);
    pipeline.uniforms.uMidTint.value.lerp(new THREE.Vector3(...tgtMid), k);

    curExposure = lerp(curExposure, preset.exposure * (isRain ? 0.94 : 1.0), k);
    curBloom = lerp(curBloom, preset.bloom * (isSnow ? 1.12 : 1.0), k);
    pipeline.uniforms.uExposure.value = curExposure;
    pipeline.uniforms.uBloomStrength.value = curBloom;

    curFireBoost = lerp(curFireBoost, preset.fireBoost * (isRain ? 1.12 : 1.0), k);
    curWindMult = lerp(curWindMult, targetWind, k);

    if (Math.abs(curWetness - targetWet) > 0.005) {
      curWetness = lerp(curWetness, targetWet, k);
      onWetnessChange?.(curWetness);
    }

    // Center weather volumes dynamically around focusTarget (works on infinite extended maps!)
    const cx = focusTarget ? focusTarget.x : 0;
    const cz = focusTarget ? focusTarget.z : 0;

    // Update Rain streaks & splashes
    rainLines.visible = isRain;
    splashPoints.visible = isRain;
    if (isRain) {
      const rArr = rainGeo.attributes.position.array;
      const windX = -2.2;
      const windZ = 1.1;
      for (let i = 0; i < RAIN_COUNT; i++) {
        const rs = rainSeeds[i];
        rs.y -= rs.speed * dt;
        rs.x += windX * dt;
        rs.z += windZ * dt;

        if (rs.y < -1.5) {
          rs.y = RAIN_HEIGHT - rng() * 2.0;
          rs.x = (rng() - 0.5) * RAIN_SPAN;
          rs.z = (rng() - 0.5) * RAIN_SPAN;
        }
        const bx = cx + rs.x;
        const by = rs.y;
        const bz = cz + rs.z;
        const idx = i * 6;
        rArr[idx] = bx;
        rArr[idx + 1] = by;
        rArr[idx + 2] = bz;
        rArr[idx + 3] = bx - windX * 0.045 * rs.len;
        rArr[idx + 4] = by + rs.len;
        rArr[idx + 5] = bz - windZ * 0.045 * rs.len;
      }
      rainGeo.attributes.position.needsUpdate = true;

      const sArr = splashGeo.attributes.position.array;
      for (let i = 0; i < SPLASH_COUNT; i++) {
        const sp = splashData[i];
        sp.age += dt * sp.speed;
        if (sp.age > 1.0) {
          sp.age = 0;
          sp.x = (rng() - 0.5) * 20;
          sp.z = (rng() - 0.5) * 20;
        }
        const hop = Math.sin(sp.age * Math.PI) * 0.36;
        sArr[i * 3] = cx + sp.x;
        sArr[i * 3 + 1] = 0.08 + hop;
        sArr[i * 3 + 2] = cz + sp.z;
      }
      splashGeo.attributes.position.needsUpdate = true;
    }

    // Update Snowflakes
    snowPoints.visible = isSnow;
    if (isSnow) {
      const snArr = snowGeo.attributes.position.array;
      for (let i = 0; i < SNOW_COUNT; i++) {
        const sn = snowData[i];
        sn.y -= sn.speed * dt;
        const driftX = Math.sin(elapsed * 0.9 + sn.phase) * sn.sway * dt;
        const driftZ = Math.cos(elapsed * 0.75 + sn.phase) * sn.sway * dt;
        sn.x += driftX - 0.35 * dt;
        sn.z += driftZ + 0.15 * dt;
        if (sn.y < -1.5) {
          sn.y = RAIN_HEIGHT - rng() * 1.5;
          sn.x = (rng() - 0.5) * RAIN_SPAN;
          sn.z = (rng() - 0.5) * RAIN_SPAN;
        }
        snArr[i * 3] = cx + sn.x;
        snArr[i * 3 + 1] = sn.y;
        snArr[i * 3 + 2] = cz + sn.z;
      }
      snowGeo.attributes.position.needsUpdate = true;
    }

    // Update Night Fireflies (hide during heavy rain)
    const targetFlies = isRain ? 0.0 : preset.fireflies;
    curFireflyAlpha = lerp(curFireflyAlpha, targetFlies, k);
    flyPoints.visible = curFireflyAlpha > 0.03;
    if (flyPoints.visible) {
      const fpArr = flyGeo.attributes.position.array;
      const fcArr = flyGeo.attributes.color.array;
      for (let i = 0; i < FLY_COUNT; i++) {
        const fl = flyData[i];
        const pulse = (Math.sin(elapsed * fl.blinkSpeed + fl.phase) * 0.5 + 0.5) * curFireflyAlpha;
        fpArr[i * 3] = cx + fl.x + Math.sin(elapsed * fl.speed + fl.phase) * 0.85;
        fpArr[i * 3 + 1] = fl.y + Math.sin(elapsed * fl.speed * 1.3 + fl.phase) * 0.42;
        fpArr[i * 3 + 2] = cz + fl.z + Math.cos(elapsed * fl.speed * 0.9 + fl.phase) * 0.85;

        // Warm golden-lime firefly glow
        fcArr[i * 3] = pulse * 1.15;
        fcArr[i * 3 + 1] = pulse * 1.02;
        fcArr[i * 3 + 2] = pulse * 0.42;
      }
      flyGeo.attributes.position.needsUpdate = true;
      flyGeo.attributes.color.needsUpdate = true;
    }

    return {
      fireBoost: curFireBoost,
      windMult: curWindMult,
    };
  }

  return {
    setTime,
    setWeather,
    getTime: () => timeMode,
    getWeather: () => weatherMode,
    update,
  };
}
