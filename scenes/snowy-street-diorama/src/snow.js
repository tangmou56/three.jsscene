import * as THREE from 'three';
import { createRadialGlowTexture } from './textures.js';

/**
 * Gentle winter night snowfall particle system.
 * Flakes drift lazily downward with subtle wind sway, and snowflakes passing near
 * the warm amber streetlamps catch a soft golden tint!
 */
export function createSnowSystem(lampPositions, { count = 900 } = {}) {
  const bounds = { xMin: -15, xMax: 15, yMin: -0.5, yMax: 18, zMin: -15, zMax: 15 };
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const velocities = new Float32Array(count * 3);
  const phases = new Float32Array(count);

  const coolSnow = new THREE.Color(0xd2e2f8);
  const warmSnow = new THREE.Color(0xffc978);
  const tmpColor = new THREE.Color();

  for (let i = 0; i < count; i++) {
    const x = bounds.xMin + Math.random() * (bounds.xMax - bounds.xMin);
    const y = bounds.yMin + Math.random() * (bounds.yMax - bounds.yMin);
    const z = bounds.zMin + Math.random() * (bounds.zMax - bounds.zMin);
    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;

    velocities[i * 3] = (Math.random() - 0.5) * 0.28;
    velocities[i * 3 + 1] = -(0.55 + Math.random() * 0.85);
    velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.28;
    phases[i] = Math.random() * Math.PI * 2;

    colors[i * 3] = coolSnow.r;
    colors[i * 3 + 1] = coolSnow.g;
    colors[i * 3 + 2] = coolSnow.b;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const flakeTex = createRadialGlowTexture(
    'rgba(255, 255, 255, 0.95)',
    'rgba(225, 238, 255, 0.55)',
    'rgba(200, 220, 255, 0)'
  );

  const mat = new THREE.PointsMaterial({
    size: 0.22,
    map: flakeTex,
    vertexColors: true,
    transparent: true,
    opacity: 0.88,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true,
  });

  const points = new THREE.Points(geo, mat);
  let elapsed = 0;

  function update(dt) {
    elapsed += dt;
    const posAttr = geo.attributes.position;
    const colAttr = geo.attributes.color;

    for (let i = 0; i < count; i++) {
      const ix = i * 3;
      let x = positions[ix] + (velocities[ix] + Math.sin(elapsed * 0.8 + phases[i]) * 0.18) * dt;
      let y = positions[ix + 1] + velocities[ix + 1] * dt;
      let z = positions[ix + 2] + (velocities[ix + 2] + Math.cos(elapsed * 0.7 + phases[i]) * 0.16) * dt;

      if (y < bounds.yMin) {
        y = bounds.yMax;
        x = bounds.xMin + Math.random() * (bounds.xMax - bounds.xMin);
        z = bounds.zMin + Math.random() * (bounds.zMax - bounds.zMin);
      }

      positions[ix] = x;
      positions[ix + 1] = y;
      positions[ix + 2] = z;

      // Subtle warm golden tint for snowflakes drifting near either glowing streetlamp!
      let warmFactor = 0;
      for (const lp of lampPositions) {
        const dx = x - lp.x;
        const dy = y - lp.y;
        const dz = z - lp.z;
        const d2 = dx * dx + dy * dy + dz * dz;
        if (d2 < 14) {
          warmFactor = Math.max(warmFactor, Math.max(0, 1 - Math.sqrt(d2) / 3.7));
        }
      }
      tmpColor.copy(coolSnow).lerp(warmSnow, warmFactor * 0.92);
      colors[ix] = tmpColor.r;
      colors[ix + 1] = tmpColor.g;
      colors[ix + 2] = tmpColor.b;
    }

    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;
  }

  return { points, update };
}
