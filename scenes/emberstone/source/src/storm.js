import * as T from "three";

// Sound is created only after a browser gesture. No external audio files.
let audio, voice;
export function unlockThunder() {
  if (!window.AudioContext) return;
  audio ??= new AudioContext();
  audio.resume().catch(() => {});
}
export function silence() {
  if (voice) {
    voice.gain.cancelScheduledValues(audio.currentTime);
    voice.gain.setTargetAtTime(0, audio.currentTime, 0.035);
    voice = null;
  }
}
export function thunder() {
  if (audio?.state !== "running") return;
  const start = audio.currentTime + 0.48 + Math.random() * 0.7;
  const noise = audio.createBuffer(
    1,
    Math.floor(audio.sampleRate * 3.7),
    audio.sampleRate,
  );
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  const source = audio.createBufferSource(),
    filter = audio.createBiquadFilter(),
    gain = audio.createGain();
  source.buffer = noise;
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(820, start);
  filter.frequency.exponentialRampToValueAtTime(95, start + 1.8);
  gain.gain.setValueAtTime(0, start);
  for (const [t, n] of [
    [0.03, 0.54],
    [0.23, 0.17],
    [0.42, 0.49],
    [1, 0.16],
    [1.25, 0.33],
    [2.3, 0.1],
    [3.6, 0],
  ])
    gain.gain.linearRampToValueAtTime(n, start + t);
  source.connect(filter).connect(gain).connect(audio.destination);
  voice = gain;
  source.start(start);
}
export function storm(scene, camera) {
  const group = new T.Group();
  scene.add(group);
  const drops = Array.from({ length: 460 }, () => ({})),
    hits = [];
  const geo = new T.BufferGeometry(),
    p = new T.BufferAttribute(new Float32Array(drops.length * 6), 3),
    c = new T.BufferAttribute(new Float32Array(drops.length * 6), 3);
  geo.setAttribute("position", p);
  geo.setAttribute("color", c);
  const lines = new T.LineSegments(
    geo,
    new T.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.51,
      depthWrite: false,
      blending: T.AdditiveBlending,
    }),
  );
  lines.frustumCulled = false;
  group.add(lines);
  function pool(shape, n, opacity) {
    const mesh = new T.InstancedMesh(
      shape,
      new T.MeshBasicMaterial({
        color: 0xa3dfff,
        transparent: true,
        opacity,
        side: T.DoubleSide,
        depthWrite: false,
        blending: T.AdditiveBlending,
      }),
      n,
    );
    mesh.frustumCulled = false;
    mesh.renderOrder = 3;
    mesh.count = 0;
    group.add(mesh);
    return mesh;
  }
  const rings = pool(
    new T.RingGeometry(0.905, 1, 28).rotateX(-Math.PI / 2),
    640,
    0.55,
  );
  const spray = pool(new T.BoxGeometry(), 1280, 0.76),
    matrix = new T.Matrix4();
  function put(mesh, x, y, z, w, h, d, fade) {
    if (mesh.count >= mesh.instanceMatrix.count) return;
    matrix.makeScale(w, h, d).setPosition(x, y, z);
    mesh.setMatrixAt(mesh.count, matrix);
    mesh.setColorAt(mesh.count++, new T.Color(fade, fade, fade));
  }
  let reset = true;
  const direction = new T.Vector3();
  return (on, dt, target, ground, wind, flash, sheltered) => {
    group.visible = on;
    if (!on) {
      if (!reset) silence();
      reset = true;
      hits.length = 0;
      return;
    }
    // Clip the world-space streak and its orthographic footprint on the floor.
    camera.getWorldDirection(direction);
    const dx = direction.x / Math.min(-0.05, direction.y);
    const dz = direction.z / Math.min(-0.05, direction.y);
    let vertices = 0;
    const wx = (-2.3 * wind) / 2.45;
    for (let i = 0; i < drops.length; i++) {
      const a = drops[i];
      if (
        reset ||
        a.y < -3 ||
        Math.abs(a.x - target.x) > 21 ||
        Math.abs(a.z - target.z) > 21
      ) {
        a.x = target.x + (Math.random() - 0.5) * 34 + 1;
        a.z = target.z + (Math.random() - 0.5) * 34;
        a.y = reset ? Math.random() * 7 : 6 + Math.random() * 2;
        a.v = 12 + Math.random() * 12;
        a.len = 0.22 + Math.random() * 0.68;
        a.b = 0.22 + Math.random() * 0.69;
      }
      a.x += wx * dt;
      a.z += 1.08 * dt;
      a.y -= dt * a.v;
      if (a.y < 3) {
        const y = ground(a.x, a.z);
        if (y === null && a.y <= 0) a.y = -10;
        if (y !== null && a.y <= y) {
          if (hits.length < 320)
            hits.push({
              x: a.x,
              y: y + 0.035,
              z: a.z,
              water: y < -0.3,
              t: 0,
              phase: Math.random() * 6.28,
            });
          a.y = -10;
        }
      }
      if (a.y < -0.36) continue;
      const vx = -wx / a.v,
        vz = -1.08 / a.v;
      const steps = Math.ceil((a.len * (1 + Math.hypot(dx, dz))) / 0.24);
      let visible = true;
      for (let n = 0; n <= steps; n++) {
        const h = (n * a.len) / steps,
          y = a.y + h;
        const x = a.x + vx * h,
          z = a.z + vz * h;
        if (sheltered(x, z) || sheltered(x - dx * y, z - dz * y)) {
          visible = false;
          break;
        }
      }
      if (!visible) continue;
      const j = vertices,
        b = a.b;
      vertices += 2;
      p.setXYZ(j, a.x, a.y, a.z);
      p.setXYZ(j + 1, a.x + vx * a.len, a.y + a.len, a.z + vz * a.len);
      c.setXYZ(j, 0.47 * b, 0.71 * b, b);
      c.setXYZ(j + 1, 0.035 * b, 0.08 * b, 0.15 * b);
    }
    geo.setDrawRange(0, vertices);
    reset = false;
    p.needsUpdate = c.needsUpdate = true;
    lines.material.opacity = 0.37 + flash * 0.27;
    rings.count = spray.count = 0;
    for (let i = hits.length - 1; i >= 0; i--) {
      const a = hits[i],
        u = a.t / (a.water ? 0.89 : 0.32);
      a.t += dt;
      if (u >= 1 || ground(a.x, a.z) === null) {
        hits.splice(i, 1);
        continue;
      }
      if (a.water) {
        for (const lag of [0, 0.22])
          if (u > lag) {
            const r = 0.05 + (u - lag) * 0.52;
            put(rings, a.x, a.y, a.z, r, 1, r, (1 - u) * (lag ? 0.58 : 1));
          }
      }
      const q = a.t / (a.water ? 0.28 : 0.32);
      if (q < 1)
        for (let j = 0; j < 4; j++) {
          const r = q * (0.13 + 0.043 * j),
            theta = a.phase + j * 1.57;
          put(
            spray,
            a.x + r * Math.cos(theta),
            a.y + 4 * q * (1 - q) * (0.09 + 0.046 * j),
            a.z + r * Math.sin(theta),
            0.036,
            0.064,
            0.036,
            1 - q,
          );
        }
    }
    for (const m of [spray, rings]) {
      m.instanceMatrix.needsUpdate = true;
      if (m.instanceColor) m.instanceColor.needsUpdate = true;
    }
  };
}
