const splatVertex = `#version 300 es
precision highp float;
layout(location=0) in vec3 aPosition;
layout(location=1) in vec3 aNormal;
layout(location=2) in vec3 aScale;
layout(location=3) in vec3 aColor;
layout(location=4) in vec4 aSurface; // opacity, emissive, roughness, packedMeta
uniform vec3 uEye, uRight, uUp, uBackward;
uniform vec2 uFocal, uSize;
uniform float uTime;
uniform int uPass; // 0: hard surfaces, 1: hard emissive, 2: raw Gaussians
out vec2 vLocal;
flat out vec3 vColor;
flat out float vOpacity, vEmission;

const float TAU = 6.2831853;
const float NEAR = 0.12;
const float FAR = 80.0;
const vec3 FIRE = vec3(0.65, 0.65, -1.25);
const vec3 CANDLE_A = vec3(-0.15, 2.94, -1.24);
const vec3 CANDLE_B = vec3(1.45, 2.94, -1.24);

vec3 viewDirection(vec3 v) {
  return vec3(dot(uRight, v), dot(uUp, v), dot(uBackward, v));
}

// Jacobian of perspective division, evaluated at the splat center.
vec2 projectedAxis(vec3 axis, vec3 center, float depth) {
  return uFocal * (axis.xy + center.xy * (axis.z / depth)) / depth;
}

float lightAt(vec3 p, vec3 normal, vec3 source, float reach) {
  vec3 ray = source - p;
  float distance2 = dot(ray, ray);
  float facing = max(0.0, dot(normal, ray * inversesqrt(max(distance2, 0.0001))));
  return (0.12 + 0.88 * facing) * exp(-distance2 / reach) / (1.0 + distance2);
}

void main() {
  vec3 p = aPosition;
  vec3 scale = aScale;
  float opacity = aSurface.x;
  float emission = max(0.0, aSurface.y);
  int tag = int(mod(floor(aSurface.w / 256.0), 256.0));
  float phase = floor(aSurface.w / 65536.0) / 100.0;
  bool additive = tag == 1 || tag == 2 || tag == 5;
  gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  if ((uPass == 0 && additive) || (uPass == 1 && !additive)) return;

  if (tag == 1) {
    float height = clamp((p.y - 0.28) / 0.83, 0.0, 1.0);
    float wave = sin(7.4 * uTime - 5.0 * height + phase);
    p.x += 0.043 * height * wave;
    p.y += height * (0.044 * sin(9.0 * uTime + phase) + 0.021 * wave);
    emission *= 0.85 + 0.15 * wave;
  } else if (tag == 2) {
    float height = clamp((p.y - 2.86) / 0.28, 0.0, 1.0);
    float wave = sin(4.7 * uTime + phase);
    p.x += 0.030 * height * wave;
    p.y += 0.019 * height * sin(8.1 * uTime + phase);
    emission *= 0.88 + 0.12 * wave;
  } else if (tag == 3) {
    float breath = 0.025 * sin(2.5 * uTime);
    p.y += max(0.0, p.y - 0.09) * breath;
    scale.y *= 1.0 + breath;
  } else if (tag == 4) {
    float hanging = max(0.0, 1.96 - p.y);
    p.x += hanging * 0.058 * sin(1.8 * uTime + phase);
    p.z += hanging * 0.023 * sin(1.8 * uTime + phase + 0.7);
  } else if (tag == 5) {
    float life = fract((aPosition.y - 0.33) / 0.81 + uTime * 0.46);
    p.y = 0.33 + 0.81 * life;
    p.x += 0.03 * sin(life * TAU + phase);
    opacity *= smoothstep(0.0, 0.12, life) * (1.0 - smoothstep(0.68, 1.0, life));
  } else if (tag == 6) {
    emission *= 1.0 + 0.58 * sin(3.3 * uTime + phase);
  }

  vec3 center = viewDirection(p - uEye);
  float depth = -center.z;
  if (depth <= NEAR || depth >= FAR) return;
  vec3 n = normalize(aNormal);
  // Stable tangent frame matching the shortest rotation from +Z in the PLY exporter.
  float inv = 1.0 / max(1.0 + n.z, 0.0001);
  vec3 t1 = vec3(1.0 - n.x * n.x * inv, -n.x * n.y * inv, -n.x);
  vec3 t2 = vec3(-n.x * n.y * inv, 1.0 - n.y * n.y * inv, -n.y);
  if (n.z < -0.9999) {
    t1 = vec3(1.0, 0.0, 0.0);
    t2 = vec3(0.0, -1.0, 0.0);
  }
  vec3 xAxis = viewDirection(t1 * scale.x);
  vec3 yAxis = viewDirection(t2 * scale.y);
  vec3 zAxis = viewDirection(n * scale.z);
  vec2 a = projectedAxis(xAxis, center, depth);
  vec2 b = projectedAxis(yAxis, center, depth);
  vec2 c = projectedAxis(zAxis, center, depth);
  // Factor the projected covariance (J Σ Jᵀ) to map a unit disk to the ellipse.
  vec2 minimum = 1.0 / uSize;
  float xx = a.x*a.x + b.x*b.x + c.x*c.x + minimum.x*minimum.x;
  float xy = a.x*a.y + b.x*b.y + c.x*c.y;
  float yy = a.y*a.y + b.y*b.y + c.y*c.y + minimum.y*minimum.y;
  float l00 = sqrt(xx);
  float l10 = xy / l00;
  float l11 = sqrt(max(yy - l10*l10, 1e-12));
  vec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1)) * 2.0 - 1.0;
  vLocal = corner * (uPass == 2 ? 1.6 : 1.0);
  vec2 offset = vec2(l00 * vLocal.x, l10 * vLocal.x + l11 * vLocal.y);
  // Correlate depth with screen position so tilted hard surfels interlock.
  vec2 covarianceZ = a*xAxis.z + b*yAxis.z + c*zAxis.z;
  float depthOffset = dot(vec2(covarianceZ.x / l00,
    (covarianceZ.y - l10 * covarianceZ.x / l00) / l11), vLocal);
  float surfaceDepth = max(NEAR, depth - (uPass == 2 ? 0.0 : depthOffset));
  float clipZ = ((FAR + NEAR) * surfaceDepth - 2.0 * FAR * NEAR) / (FAR - NEAR);
  // Shift the image gate down slightly to leave room for the tree topper.
  vec2 gate = vec2(0.0, -0.10);
  gl_Position = vec4(uFocal * center.xy + (offset + gate) * depth, clipZ * depth / surfaceDepth, depth);

  float fire = 0.7 + 0.18 * sin(9.8 * uTime) + 0.12 * sin(15.7 * uTime + 0.8);
  float candles = (0.82 + 0.18 * sin(6.2 * uTime)) * lightAt(p, n, CANDLE_A, 1.65)
                + (0.83 + 0.17 * sin(8.1 * uTime + 1.8)) * lightAt(p, n, CANDLE_B, 1.65);
  float firelight = fire * lightAt(p, n, FIRE, 7.0);
  vec3 warmth = vec3(1.0, 0.49, 0.19) * (0.57 * firelight + 0.26 * candles);
  float gloss = 1.0 + 0.18 * (1.0 - aSurface.z);
  vColor = aColor + warmth * (0.26 + aColor * 0.74) * gloss;
  vColor += aColor * min(emission * 0.23, 0.53);
  vOpacity = opacity;
  vEmission = emission;
}
`;

const splatFragment = `#version 300 es
precision highp float;
precision highp int;
uniform int uPass;
in vec2 vLocal;
flat in vec3 vColor;
flat in float vOpacity, vEmission;
layout(location=0) out vec4 oColor;
layout(location=1) out vec4 oGlow;
void main() {
  float r2 = dot(vLocal, vLocal);
  bool raw = uPass == 2;
  if (r2 >= (raw ? 2.56 : 1.0)) discard;
  float alpha = vOpacity * (raw ? exp(-2.8 * r2) : 1.0);
  if (alpha < 0.002) discard;
  vec3 color = clamp(vColor, 0.0, 1.0);
  if (uPass == 0) color *= alpha;
  // Several dense flame surfaces overlap. Keep additive contribution balanced for orange-yellow-white layers.
  if (uPass == 1) alpha *= 0.22;
  oColor = vec4(color, alpha);
  oGlow = vec4(color * clamp(vEmission * 0.42, 0.0, 1.0), alpha);
}
`;

const screenVertex = `#version 300 es
out vec2 vUV;
void main() {
  vUV = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));
  gl_Position = vec4(vUV * 2.0 - 1.0, 0.0, 1.0);
}
`;

const screenFragment = `#version 300 es
precision highp float;
uniform sampler2D uColor, uGlow, uDepth;
uniform float uDither;
uniform bool uPalette;
in vec2 vUV;
out vec4 oColor;
const int BAYER[16] = int[16](0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5);
const ivec2 CROSS[4] = ivec2[4](ivec2(1,0), ivec2(-1,0), ivec2(0,1), ivec2(0,-1));

float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
float viewDepth(float z) { return (0.12 * 80.0) / (80.0 - z * (80.0 - 0.12)); }

vec3 retroColor(vec3 c, float dither) {
  c *= vec3(1.0, 0.965, 0.90);
  float peak = max(c.r, max(c.g, c.b));
  float low = min(c.r, min(c.g, c.b));
  float chroma = (peak - low) / max(peak, 0.0001);
  // Quantize value and saturation while retaining hue, including near-neutral tabby grays.
  float value = floor(sqrt(peak) * 18.0 + 0.5 + dither) / 18.0;
  float saturation = floor(chroma * 10.0 + 0.5) / 10.0;
  vec3 hue = (c - low) / max(peak - low, 0.0001);
  return clamp(value * value * mix(vec3(1.0), hue, saturation), 0.0, 1.0);
}

void main() {
  ivec2 size = textureSize(uColor, 0);
  ivec2 p = clamp(ivec2(vUV * vec2(size)), ivec2(0), size - 1);
  vec3 color = texelFetch(uColor, p, 0).rgb;
  vec3 glow = vec3(0.0);
  float depth = viewDepth(texelFetch(uDepth, p, 0).r);
  float edge = 0.0;
  float luminance = luma(color);
  for (int i = 0; i < 4; ++i) {
    ivec2 q = clamp(p + CROSS[i], ivec2(0), size - 1);
    float nextDepth = viewDepth(texelFetch(uDepth, q, 0).r);
    float nextLuma = luma(texelFetch(uColor, q, 0).rgb);
    edge = max(edge, smoothstep(0.08, 0.48, nextDepth - depth) *
      (0.63 + 0.37 * smoothstep(0.03, 0.22, luminance - nextLuma)));
    glow += texelFetch(uGlow, q, 0).rgb * 0.065;
    q = clamp(p + 2 * CROSS[i], ivec2(0), size - 1);
    glow += texelFetch(uGlow, q, 0).rgb * 0.028;
  }
  color = clamp(color * (1.0 - 0.27 * edge) + glow * vec3(1.0, 0.77, 0.52), 0.0, 1.0);
  float pattern = (float(BAYER[(p.y & 3) * 4 + (p.x & 3)]) + 0.5) / 16.0 - 0.5;
  float dither = pattern * uDither;
  if (uPalette) {
    color = retroColor(color, dither);
  } else {
    color = clamp(color + dither * min(0.055, luma(color) * 0.7), 0.0, 1.0);
  }
  oColor = vec4(color, 1.0);
}
`;

const STRIDE = 16;
const HEADER_BYTES = 16;
const BUCKETS = 4096;
const FOCAL = 1 / Math.tan(22 * Math.PI / 360);
const PRESET = { target: [-0.12, 1.48, -0.04], azimuth: Math.PI / 4, elevation: 0.49, distance: 17.4 };
const clamp = (value, low, high) => Math.min(high, Math.max(low, value));

function parseSplats(buffer) {
  if (buffer.byteLength < HEADER_BYTES) throw new Error('Incomplete SPLT header');
  const header = new DataView(buffer);
  const count = header.getUint32(4, true);
  if (header.getUint32(0, true) !== 0x53504c54 ||
      header.getUint32(8, true) !== STRIDE || header.getUint32(12, true) !== 1) {
    throw new Error('Unsupported SPLT format');
  }
  if (buffer.byteLength !== HEADER_BYTES + count * STRIDE * 4) {
    throw new Error('SPLT size does not match the header');
  }
  // Typed arrays can read the download directly on little-endian browsers.
  if (new Uint8Array(new Uint16Array([1]).buffer)[0] === 1) {
    return new Float32Array(buffer, HEADER_BYTES);
  }
  return Float32Array.from({ length: count * STRIDE }, (_, i) => header.getFloat32(HEADER_BYTES + i * 4, true));
}

function makeProgram(gl, vertexSource, fragmentSource) {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertexSource], [gl.FRAGMENT_SHADER, fragmentSource]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
  const uniforms = {};
  for (let i = 0; i < gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS); i++) {
    const { name } = gl.getActiveUniform(program, i);
    uniforms[name] = gl.getUniformLocation(program, name);
  }
  return { program, uniforms };
}

function makeTarget(gl, width, height, pixel) {
  const framebuffer = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
  function attach(format, point) {
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texStorage2D(gl.TEXTURE_2D, 1, format, width, height);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, point, gl.TEXTURE_2D, texture, 0);
    return texture;
  }
  const color = attach(gl.RGBA8, gl.COLOR_ATTACHMENT0);
  const glow = pixel ? attach(gl.RGBA8, gl.COLOR_ATTACHMENT1) : null;
  const depth = pixel ? attach(gl.DEPTH_COMPONENT24, gl.DEPTH_ATTACHMENT) : null;
  gl.drawBuffers(pixel ? [gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1] : [gl.COLOR_ATTACHMENT0]);
  if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
    throw new Error('Could not allocate the render framebuffer');
  }
  return { framebuffer, color, glow, depth, width, height };
}

function resizeTarget(gl, target, width, height, pixel) {
  if (target?.width === width && target.height === height) return target;
  if (target) {
    gl.deleteFramebuffer(target.framebuffer);
    for (const texture of [target.color, target.glow, target.depth]) gl.deleteTexture(texture);
  }
  return makeTarget(gl, width, height, pixel);
}

function makeInstances(gl, data, usage) {
  const vao = gl.createVertexArray();
  const buffer = gl.createBuffer();
  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, data, usage);
  for (let i = 0; i < 5; i++) {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, i === 4 ? 4 : 3, gl.FLOAT, false, STRIDE * 4, i * 12);
    gl.vertexAttribDivisor(i, 1);
  }
  return { vao, buffer };
}

function makeSorter(data) {
  const count = data.length / STRIDE;
  const depths = new Float32Array(count);
  const buckets = new Uint16Array(count);
  const offsets = new Uint32Array(BUCKETS);
  const order = new Uint32Array(count);
  const sorted = new Float32Array(data.length);
  const movers = [];
  for (let i = 0; i < count; i++) {
    const packed = data[i * STRIDE + 15];
    if ((Math.floor(packed / 256) & 255) === 5) movers.push([i, Math.floor(packed / 65536) / 100]);
  }

  return function sort([bx, by, bz], time) {
    // Center depth differs from dot(center, backward) by a constant shared by all splats.
    for (let i = 0, offset = 0; i < count; i++, offset += STRIDE) {
      depths[i] = data[offset] * bx + data[offset + 1] * by + data[offset + 2] * bz;
    }
    for (const [i, phase] of movers) {
      const offset = i * STRIDE;
      const age = (data[offset + 1] - 0.33) / 0.81 + time * 0.46;
      const life = age - Math.floor(age);
      depths[i] += (0.33 + 0.81 * life - data[offset + 1]) * by
        + 0.03 * Math.sin(life * 2 * Math.PI + phase) * bx;
    }
    let min = Infinity;
    let max = -Infinity;
    for (const depth of depths) {
      min = Math.min(min, depth);
      max = Math.max(max, depth);
    }
    const factor = (BUCKETS - 1) / Math.max(0.0001, max - min);
    offsets.fill(0);
    for (let i = 0; i < count; i++) {
      const bucket = Math.min(BUCKETS - 1, Math.floor((depths[i] - min) * factor));
      buckets[i] = bucket;
      offsets[bucket]++;
    }
    let offset = 0;
    for (let i = 0; i < BUCKETS; i++) {
      const population = offsets[i];
      offsets[i] = offset;
      offset += population;
    }
    for (let i = 0; i < count; i++) order[offsets[buckets[i]]++] = i;
    for (let i = 0; i < count; i++) {
      const source = order[i] * STRIDE;
      const destination = i * STRIDE;
      for (let field = 0; field < STRIDE; field++) sorted[destination + field] = data[source + field];
    }
    return sorted;
  };
}

function cameraBasis({ azimuth, elevation }) {
  const a = Math.sin(azimuth), b = Math.cos(azimuth);
  const e = Math.sin(elevation), c = Math.cos(elevation);
  return { right: [b, 0, -a], up: [-a * e, c, -b * e], backward: [a * c, e, b * c] };
}

function orbitControls(canvas, resetButton) {
  const camera = { ...PRESET, target: [...PRESET.target] };
  const goal = { ...PRESET, target: [...PRESET.target] };
  let drag = null;
  const reset = () => {
    Object.assign(camera, PRESET, { target: [...PRESET.target] });
    Object.assign(goal, PRESET, { target: [...PRESET.target] });
  };
  resetButton.addEventListener('click', reset);
  canvas.addEventListener('dblclick', reset);
  canvas.addEventListener('contextmenu', event => event.preventDefault());
  canvas.addEventListener('pointerdown', event => {
    if (drag || (event.button !== 0 && event.button !== 2)) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, pan: event.button === 2 };
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    drag.x = event.clientX;
    drag.y = event.clientY;
    if (drag.pan || event.shiftKey) {
      const { right, up } = cameraBasis(camera);
      const stageHeight = Math.min(canvas.clientHeight, canvas.clientWidth / 1.5);
      const scale = 2 * camera.distance / (FOCAL * Math.max(1, stageHeight));
      for (let i = 0; i < 3; i++) goal.target[i] += (-dx * right[i] + dy * up[i]) * scale;
    } else {
      goal.azimuth -= dx * 0.007;
      goal.elevation = clamp(goal.elevation + dy * 0.007, -1.45, 1.45);
    }
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    canvas.addEventListener(type, event => {
      if (drag?.id === event.pointerId) drag = null;
    });
  }
  canvas.addEventListener('wheel', event => {
    event.preventDefault();
    const units = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? canvas.clientHeight : 1;
    goal.distance = clamp(goal.distance * Math.exp(clamp(event.deltaY * units * 0.0015, -1, 1)), 3.5, 48);
  }, { passive: false });
  return dt => {
    const easing = 1 - Math.exp(-16 * dt);
    for (const field of ['azimuth', 'elevation', 'distance']) {
      camera[field] += (goal[field] - camera[field]) * easing;
    }
    for (let i = 0; i < 3; i++) camera.target[i] += (goal.target[i] - camera.target[i]) * easing;
    return camera;
  };
}

function runViewer(canvas, gl, data) {
  const count = data.length / STRIDE;
  const splats = makeProgram(gl, splatVertex, splatFragment);
  const screen = makeProgram(gl, screenVertex, screenFragment);
  const solid = makeInstances(gl, data, gl.STATIC_DRAW);
  const ordered = makeInstances(gl, data.byteLength, gl.DYNAMIC_DRAW);
  const screenVao = gl.createVertexArray();
  const sort = makeSorter(data);
  const control = id => document.getElementById(id);
  const moveCamera = orbitControls(canvas, control('reset'));
  const resolution = control('resolution');
  const dither = control('dither');
  const palette = control('palette');
  const animate = control('animate');
  const fps = control('fps');
  const modes = document.querySelectorAll('[data-mode]');
  let mode = 'pixel';
  let pixel, raw, sortBasis;
  let lastSort = -Infinity, sortedTime = -Infinity;
  let previous = performance.now(), frameStart = previous, frameCount = 0, time = 0;

  control('count').textContent = `${count.toLocaleString()} 点 · Splats`;
  for (const button of modes) {
    button.addEventListener('click', () => {
      mode = button.dataset.mode;
      for (const item of modes) item.setAttribute('aria-pressed', String(item === button));
      control('split').hidden = mode !== 'split';
    });
  }
  dither.addEventListener('input', () => { control('dither-value').value = `${dither.value}%`; });
  if (matchMedia('(max-width: 560px)').matches) document.querySelector('.hud').open = false;

  function renderSplats(target, camera, basis, pixelMode) {
    const { width, height } = target;
    gl.bindFramebuffer(gl.FRAMEBUFFER, target.framebuffer);
    gl.viewport(0, 0, width, height);
    gl.useProgram(splats.program);
    const u = splats.uniforms;
    gl.uniform3fv(u.uEye, camera.target.map((v, i) => v + basis.backward[i] * camera.distance));
    gl.uniform3fv(u.uRight, basis.right);
    gl.uniform3fv(u.uUp, basis.up);
    gl.uniform3fv(u.uBackward, basis.backward);
    gl.uniform2f(u.uFocal, FOCAL * height / width, FOCAL);
    gl.uniform2f(u.uSize, width, height);
    gl.uniform1f(u.uTime, time);
    gl.depthMask(true);
    gl.disable(gl.BLEND);
    gl.clear(gl.COLOR_BUFFER_BIT | (pixelMode ? gl.DEPTH_BUFFER_BIT : 0));

    if (pixelMode) {
      gl.bindVertexArray(solid.vao);
      gl.enable(gl.DEPTH_TEST);
      gl.uniform1i(u.uPass, 0);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, count);
      gl.depthMask(false);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
      gl.uniform1i(u.uPass, 1);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, count);
    } else {
      gl.bindVertexArray(ordered.vao);
      gl.disable(gl.DEPTH_TEST);
      gl.depthMask(false);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.uniform1i(u.uPass, 2);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, count);
    }
  }

  function frame(now) {
    if (gl.isContextLost()) return;
    const dt = Math.min((now - previous) / 1000, 0.05);
    previous = now;
    if (animate.checked) time += dt;
    const camera = moveCamera(dt);
    const basis = cameraBasis(camera);
    const [pixelWidth, pixelHeight] = resolution.value.split('x').map(Number);
    const maxSize = maxTargetSize;
    const density = Math.min(devicePixelRatio, maxSize / Math.max(1, canvas.clientWidth, canvas.clientHeight));
    const width = Math.max(1, Math.round(canvas.clientWidth * density));
    const height = Math.max(1, Math.round(canvas.clientHeight * density));
    if (canvas.width !== width) canvas.width = width;
    if (canvas.height !== height) canvas.height = height;

    // Use the same aspect and image bounds for the side-by-side wipe.
    const aspect = pixelWidth / pixelHeight;
    const stageWidth = Math.max(1, Math.min(width, Math.round(height * aspect)));
    const stageHeight = Math.max(1, Math.min(height, Math.round(stageWidth / aspect)));
    const left = Math.floor((width - stageWidth) / 2);
    const bottom = Math.floor((height - stageHeight) / 2);
    const center = Math.floor(width / 2);

    if (mode !== 'raw') {
      pixel = resizeTarget(gl, pixel, pixelWidth, pixelHeight, true);
      renderSplats(pixel, camera, basis, true);
    }
    if (mode !== 'pixel') {
      const changed = !sortBasis || basis.backward.some((v, i) => Math.abs(v - sortBasis[i]) > 0.001);
      if (!sortBasis || (now - lastSort >= 50 && (changed || time - sortedTime >= 0.1))) {
        gl.bindBuffer(gl.ARRAY_BUFFER, ordered.buffer);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, sort(basis.backward, time));
        sortBasis = basis.backward;
        lastSort = now;
        sortedTime = time;
      }
      raw = resizeTarget(gl, raw, stageWidth, stageHeight, false);
      renderSplats(raw, camera, basis, false);
    }

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.disable(gl.BLEND);
    gl.disable(gl.DEPTH_TEST);
    if (mode === 'split') gl.enable(gl.SCISSOR_TEST);
    if (mode !== 'raw') {
      if (mode === 'split') gl.scissor(0, 0, center, height);
      gl.viewport(left, bottom, stageWidth, stageHeight);
      gl.useProgram(screen.program);
      gl.bindVertexArray(screenVao);
      const u = screen.uniforms;
      for (const [i, [name, texture]] of [['uColor', pixel.color], ['uGlow', pixel.glow], ['uDepth', pixel.depth]].entries()) {
        gl.activeTexture(gl.TEXTURE0 + i);
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.uniform1i(u[name], i);
      }
      gl.uniform1f(u.uDither, dither.valueAsNumber / 100);
      gl.uniform1i(u.uPalette, Number(palette.checked));
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    if (mode !== 'pixel') {
      if (mode === 'split') gl.scissor(center, 0, width - center, height);
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, raw.framebuffer);
      gl.blitFramebuffer(0, 0, stageWidth, stageHeight, left, bottom, left + stageWidth, bottom + stageHeight,
        gl.COLOR_BUFFER_BIT, gl.NEAREST);
    }
    gl.disable(gl.SCISSOR_TEST);
    frameCount++;
    if (now - frameStart >= 500) {
      fps.textContent = `${Math.round(frameCount * 1000 / (now - frameStart))} FPS`;
      frameStart = now;
      frameCount = 0;
    }
    requestAnimationFrame(draw);
  }

  function draw(now) {
    try {
      frame(now);
    } catch (error) {
      showError(error);
    }
  }

  const maxTargetSize = Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE), ...gl.getParameter(gl.MAX_VIEWPORT_DIMS));
  gl.clearColor(0, 0, 0, 0);
  requestAnimationFrame(draw);
}

function showError(error) {
  const message = document.getElementById('message');
  message.textContent = `无法显示场景 · Unable to display scene. ${error.message}`;
  message.hidden = false;
  console.error(error);
}

async function main() {
  const canvas = document.getElementById('scene');
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false });
  if (!gl) throw new Error('需要 WebGL 2 · WebGL 2 is required.');
  canvas.addEventListener('webglcontextlost', () => showError(new Error('WebGL context lost. Reload to reconnect.')));
  const response = await fetch('./scene.splats');
  if (!response.ok) throw new Error(`./scene.splats returned HTTP ${response.status}.`);
  const data = parseSplats(await response.arrayBuffer());
  runViewer(canvas, gl, data);
  document.getElementById('message').hidden = true;
}

main().catch(showError);
