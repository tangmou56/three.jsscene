import * as THREE from 'three';
import { PAD_Y } from './baseSlice.js';

/**
 * Rainy Night atmosphere system:
 * 1. Fast slanted 3D falling rain streaks (LineSegments)
 * 2. Expanding concentric rain ripples across wet road & sidewalk puddles
 * 3. Glossy puddle reflection decals catching warm 7-Eleven, vending machine,
 *    streetlight, and car headlight/taillight glows on the wet asphalt!
 */
export function buildRainSystem() {
  const group = new THREE.Group();
  group.name = 'RainyNightSystem';

  // --- 1. 3D Falling Rain Streaks ---
  const dropCount = 460;
  const positions = new Float32Array(dropCount * 2 * 3);
  const drops = [];

  const rand = (n) => {
    const s = Math.sin(n * 91.3 + 47.9) * 43758.5453;
    return s - Math.floor(s);
  };

  for (let i = 0; i < dropCount; i++) {
    const x = (rand(i * 4 + 1) - 0.5) * 12.2;
    const y = rand(i * 4 + 2) * 8.2;
    const z = (rand(i * 4 + 3) - 0.5) * 12.2;
    const speed = 7.8 + rand(i * 4 + 4) * 3.8;
    const len = 0.42 + rand(i * 4 + 5) * 0.32;
    drops.push({ x, y, z, speed, len });

    const idx = i * 6;
    positions[idx + 0] = x;
    positions[idx + 1] = y;
    positions[idx + 2] = z;
    positions[idx + 3] = x + 0.08 * len;
    positions[idx + 4] = y + len;
    positions[idx + 5] = z - 0.04 * len;
  }

  const rainGeo = new THREE.BufferGeometry();
  rainGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const rainMat = new THREE.LineBasicMaterial({
    color: 0xcbe4ff,
    transparent: true,
    opacity: 0.44,
    depthWrite: false,
  });
  const rainLines = new THREE.LineSegments(rainGeo, rainMat);
  rainLines.frustumCulled = false;
  group.add(rainLines);

  // --- 2. Expanding Rain Ripple Rings on Wet Road & Sidewalk ---
  const rippleCount = 30;
  const rippleGeo = new THREE.RingGeometry(0.06, 0.09, 20);
  rippleGeo.rotateX(-Math.PI / 2);

  const ripples = [];
  const rippleGroup = new THREE.Group();
  group.add(rippleGroup);

  for (let i = 0; i < rippleCount; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: 0xd9ecff,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(rippleGeo, mat);
    const onRoad = i < 20;
    const rx = (rand(i * 7 + 1) - 0.5) * 10.6;
    const rz = onRoad
      ? 2.45 + rand(i * 7 + 2) * 3.25
      : 0.65 + rand(i * 7 + 2) * 1.25;
    const ry = onRoad ? 0.015 : PAD_Y + 0.016;
    mesh.position.set(rx, ry, rz);
    rippleGroup.add(mesh);

    ripples.push({
      mesh,
      mat,
      onRoad,
      phase: rand(i * 7 + 3),
      rate: 0.85 + rand(i * 7 + 4) * 0.65,
      maxScale: 2.2 + rand(i * 7 + 5) * 1.8,
      seed: i * 13 + 7,
    });
  }

  // --- 3. Wet Asphalt Colored Light-Reflection Sheen Pools ---
  const reflectionGroup = new THREE.Group();
  reflectionGroup.name = 'WetPuddleReflections';
  group.add(reflectionGroup);

  const glowSpecs = [
    // Warm 7-Eleven storefront + orange/green fascia reflection stretching onto wet sidewalk & road
    { x: -1.0, y: PAD_Y + 0.014, z: 0.65, w: 4.8, h: 1.9, color: '#ffe5b0', opacity: 0.34 },
    { x: -0.9, y: 0.012, z: 3.15, w: 4.4, h: 2.2, color: '#ffcb8a', opacity: 0.24 },
    { x: -1.1, y: 0.013, z: 3.45, w: 2.6, h: 1.2, color: '#38d39f', opacity: 0.16 },
    // Cool cyan-blue Japanese vending machine reflection on wet right apron & sidewalk
    { x: 2.55, y: PAD_Y + 0.014, z: -0.25, w: 1.85, h: 2.0, color: '#78d2ff', opacity: 0.34 },
    { x: 2.95, y: 0.012, z: 2.95, w: 2.0, h: 1.6, color: '#7ccfff', opacity: 0.22 },
    // Tall 7-Eleven pole sign warm reflection near crosswalk
    { x: 3.35, y: 0.012, z: 3.85, w: 2.3, h: 2.4, color: '#ffe0a8', opacity: 0.24 },
    // Warm amber streetlamp pools on wet asphalt
    { x: -4.2, y: 0.012, z: 3.35, w: 2.8, h: 2.4, color: '#ffd68a', opacity: 0.26 },
    { x: 5.1, y: 0.012, z: 3.6, w: 2.2, h: 2.2, color: '#ffd68a', opacity: 0.24 },
    // Kei car warm headlight reflection forward & soft red taillight reflection behind
    { x: 0.55, y: 0.013, z: 4.78, w: 2.6, h: 1.35, color: '#fff0b8', opacity: 0.36 },
    { x: -3.25, y: 0.013, z: 4.78, w: 1.55, h: 1.1, color: '#ff5252', opacity: 0.28 },
  ];

  const reflectionMats = [];
  for (const s of glowSpecs) {
    const tex = createSoftGlowTexture(s.color);
    const mat = new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      opacity: s.opacity,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(s.w, s.h), mat);
    plane.rotation.x = -Math.PI / 2;
    plane.position.set(s.x, s.y, s.z);
    reflectionGroup.add(plane);
    reflectionMats.push({ mat, baseOpacity: s.opacity });
  }

  let enabled = true;
  let reflectionStrength = 1.0;

  function setRainEnabled(on) {
    enabled = on;
    rainLines.visible = on;
    rippleGroup.visible = on;
  }

  function setReflectionStrength(strength) {
    reflectionStrength = strength;
    reflectionGroup.visible = strength > 0.02;
    for (const r of reflectionMats) {
      r.mat.opacity = r.baseOpacity * strength;
    }
  }

  function update(dt, elapsed) {
    if (!enabled) return;

    // Animate falling slanted raindrops
    const posAttr = rainGeo.attributes.position;
    const arr = posAttr.array;
    for (let i = 0; i < dropCount; i++) {
      const d = drops[i];
      d.y -= d.speed * dt;
      d.x -= 0.72 * dt; // subtle wind slant
      d.z += 0.32 * dt;

      if (d.y < 0.05 || d.x < -6.2 || d.z > 6.2) {
        d.y = 6.2 + ((i * 0.37) % 2.4);
        d.x = -5.6 + (((i * 2.13 + elapsed * 3.1) % 11.8) + 11.8) % 11.8;
        d.z = -5.8 + (((i * 1.71 + elapsed * 1.9) % 11.6) + 11.6) % 11.6;
      }

      const idx = i * 6;
      arr[idx + 0] = d.x;
      arr[idx + 1] = d.y;
      arr[idx + 2] = d.z;
      arr[idx + 3] = d.x + 0.09 * d.len;
      arr[idx + 4] = d.y + d.len;
      arr[idx + 5] = d.z - 0.04 * d.len;
    }
    posAttr.needsUpdate = true;

    // Animate concentric ripple rings on puddles
    for (const r of ripples) {
      r.phase += r.rate * dt;
      if (r.phase >= 1) {
        r.phase -= 1;
        r.seed += 19;
        const rx = (rand(r.seed) - 0.5) * 10.6;
        const rz = r.onRoad
          ? 2.45 + rand(r.seed + 1) * 3.25
          : 0.65 + rand(r.seed + 1) * 1.25;
        r.mesh.position.x = rx;
        r.mesh.position.z = rz;
      }
      const scale = 0.25 + r.phase * r.maxScale;
      r.mesh.scale.setScalar(scale);
      r.mat.opacity = Math.sin(r.phase * Math.PI) * 0.42;
    }

    // Subtle shimmer on wet neon puddle reflections
    if (reflectionStrength > 0.02) {
      for (let i = 0; i < reflectionMats.length; i++) {
        const r = reflectionMats[i];
        const shimmer = 0.92 + Math.sin(elapsed * 4.2 + i * 1.7) * 0.08;
        r.mat.opacity = r.baseOpacity * reflectionStrength * shimmer;
      }
    }
  }

  return {
    group,
    update,
    setRainEnabled,
    setReflectionStrength,
  };
}

function createSoftGlowTexture(hexColor) {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  grad.addColorStop(0, hexColor);
  grad.addColorStop(0.45, hexColor);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
