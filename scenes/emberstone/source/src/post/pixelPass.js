import * as THREE from 'three';
import { createValleyPass } from './valleyPass.js';

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D tColor;
  uniform sampler2D tDepth;
  uniform vec2 uResolution;
  uniform float uDitherStrength;
  uniform float uBloomStrength;
  uniform float uExposure;
  uniform vec3 uShadowTint;
  uniform vec3 uMidTint;

  varying vec2 vUv;

  // ACES Filmic tone mapping
  vec3 acesToneMapping(vec3 x) {
    const float a = 2.51;
    const float b = 0.03;
    const float c = 2.43;
    const float d = 0.59;
    const float e = 0.14;
    return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
  }

  vec3 linearToSrgb(vec3 c) {
    vec3 lo = c * 12.92;
    vec3 hi = 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055;
    return mix(lo, hi, step(vec3(0.0031308), c));
  }

  // 4x4 Bayer matrix normalized to [-0.5, 0.5]
  float bayer4(vec2 p) {
    vec2 cell = mod(floor(p), 4.0);
    int x = int(cell.x);
    int y = int(cell.y);
    int idx = y * 4 + x;
    float m = 0.0;
    if (idx == 0) m = 0.0;
    else if (idx == 1) m = 8.0;
    else if (idx == 2) m = 2.0;
    else if (idx == 3) m = 10.0;
    else if (idx == 4) m = 12.0;
    else if (idx == 5) m = 4.0;
    else if (idx == 6) m = 14.0;
    else if (idx == 7) m = 6.0;
    else if (idx == 8) m = 3.0;
    else if (idx == 9) m = 11.0;
    else if (idx == 10) m = 1.0;
    else if (idx == 11) m = 9.0;
    else if (idx == 12) m = 15.0;
    else if (idx == 13) m = 7.0;
    else if (idx == 14) m = 13.0;
    else m = 5.0;
    return (m / 16.0) - 0.5;
  }

  vec3 sampleBright(vec2 uv) {
    vec3 c = texture2D(tColor, uv).rgb;
    float lum = dot(c, vec3(0.299, 0.587, 0.114));
    float mask = smoothstep(0.92, 1.75, lum);
    return c * mask;
  }

  void main() {
    vec2 texel = 1.0 / uResolution;
    // Snap UV to logical pixel center for razor-sharp pixel-art look
    vec2 snappedUv = (floor(vUv * uResolution) + 0.5) * texel;

    float depth = texture2D(tDepth, snappedUv).r;
    vec3 col = texture2D(tColor, snappedUv).rgb;

    // 1. Subtle warm bloom around high-intensity campfire flame & embers
    vec3 bloom = vec3(0.0);
    float wSum = 0.0;
    for (int oy = -2; oy <= 2; oy++) {
      for (int ox = -2; ox <= 2; ox++) {
        vec2 off = vec2(float(ox), float(oy));
        float dist2 = dot(off, off);
        float w = exp(-dist2 * 0.24);
        bloom += sampleBright(snappedUv + off * texel * 2.2) * w;
        wSum += w;
      }
    }
    bloom /= wSum;
    // Warm amber tint on campfire bloom halo
    bloom *= vec3(1.15, 0.88, 0.58) * uBloomStrength;

    // Background pure black void — preserve transparent weather particles (rain/snow/fireflies) + campfire bloom!
    if (depth >= 0.9996) {
      vec3 bg = acesToneMapping((col + bloom) * uExposure);
      gl_FragColor = vec4(linearToSrgb(bg), 1.0);
      return;
    }

    // 2. Subtle pixel-art depth edge & silhouette definition
    float dL = texture2D(tDepth, snappedUv + vec2(-texel.x, 0.0)).r;
    float dR = texture2D(tDepth, snappedUv + vec2(texel.x, 0.0)).r;
    float dU = texture2D(tDepth, snappedUv + vec2(0.0, texel.y)).r;
    float dD = texture2D(tDepth, snappedUv + vec2(0.0, -texel.y)).r;

    // Darken only where an object stands in front of a farther surface (classic isometric pixel crispness)
    float edgeDiff = max(
      max(dL - depth, dR - depth),
      max(dU - depth, dD - depth)
    );
    float outline = smoothstep(0.014, 0.05, edgeDiff);
    col *= (1.0 - outline * 0.16);

    // Combine base lit color + campfire bloom
    col += bloom;

    // 3. Dynamic Time-of-Day & Weather Split-Tone Color Grading
    col *= uExposure;
    col = acesToneMapping(col);

    float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
    vec3 hiTint = vec3(1.08, 0.99, 0.88);
    vec3 grade = mix(uShadowTint, uMidTint, smoothstep(0.04, 0.36, lum));
    grade = mix(grade, hiTint, smoothstep(0.45, 0.88, lum));
    col *= grade;

    // Gentle desaturation in deep shadows so dark foliage reads moody slate-teal
    float sat = mix(0.84, 0.97, smoothstep(0.05, 0.55, lum));
    col = mix(vec3(lum), col, sat);

    // Convert to sRGB display space
    col = linearToSrgb(clamp(col, 0.0, 1.0));

    // 4. Painterly Pixel-Art Bayer Ordered Dithering & Gentle Palette Step Quantization
    if (uDitherStrength > 0.001) {
      vec2 pixCoord = floor(vUv * uResolution);
      float dither = bayer4(pixCoord);
      float steps = mix(96.0, 30.0, uDitherStrength);
      vec3 quantized = floor(col * steps + dither * 0.72 + 0.5) / steps;
      col = mix(col, quantized, uDitherStrength * 0.78);
    }

    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;

export function createPixelPostPipeline(renderer, initialPixelScale = 2.0) {
  let pixelScale = initialPixelScale;
  let valley = null;

  const rtOptions = {
    minFilter: THREE.NearestFilter,
    magFilter: THREE.NearestFilter,
    format: THREE.RGBAFormat,
    type: THREE.HalfFloatType,
    depthBuffer: true,
    stencilBuffer: false,
  };

  let renderTarget = new THREE.WebGLRenderTarget(1, 1, rtOptions);
  renderTarget.depthTexture = new THREE.DepthTexture(1, 1);
  renderTarget.depthTexture.type = THREE.UnsignedIntType;
  renderTarget.depthTexture.minFilter = THREE.NearestFilter;
  renderTarget.depthTexture.magFilter = THREE.NearestFilter;

  const postScene = new THREE.Scene();
  const postCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const uniforms = {
    tColor: { value: renderTarget.texture },
    tDepth: { value: renderTarget.depthTexture },
    uResolution: { value: new THREE.Vector2(640, 420) },
    uDitherStrength: { value: 0.30 },
    uBloomStrength: { value: 0.90 },
    uExposure: { value: 1.28 },
    uShadowTint: { value: new THREE.Vector3(0.9, 0.95, 1.08) },
    uMidTint: { value: new THREE.Vector3(1.03, 1.0, 0.91) },
  };

  const quadMat = new THREE.ShaderMaterial({
    vertexShader: VERTEX_SHADER,
    fragmentShader: FRAGMENT_SHADER,
    uniforms,
    depthTest: false,
    depthWrite: false,
  });

  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), quadMat);
  postScene.add(quad);

  function setSize(cssWidth, cssHeight) {
    const rw = Math.max(160, Math.round(cssWidth / pixelScale));
    const rh = Math.max(120, Math.round(cssHeight / pixelScale));
    uniforms.uResolution.value.set(rw, rh);
    resizeTargets();
  }

  function resizeTargets() {
    const { x, y } = uniforms.uResolution.value;
    // The scene supplies four samples per art pixel. Resolve once before upscaling.
    // Avoid a 7680×4320 HDR + depth allocation on a 4K "fine" canvas.
    const limit = renderer.capabilities.maxTextureSize;
    const factor = valley && x * y <= 2304000 && Math.max(x,y) * 2 <= limit ? 2 : 1;
    renderTarget.setSize(x * factor, y * factor);
    valley?.target.setSize(x, y);
  }

  function setValley(enabled) {
    if (enabled === Boolean(valley)) return;
    if (enabled) {
      valley = createValleyPass(uniforms, VERTEX_SHADER);
    } else {
      quad.material = quadMat;
      valley.dispose();
      valley = null;
    }
    resizeTargets();
  }

  function setPixelScale(newScale, cssWidth, cssHeight) {
    pixelScale = newScale;
    setSize(cssWidth, cssHeight);
  }

  function render(scene, camera) {
    renderer.setRenderTarget(renderTarget);
    renderer.clear();
    renderer.render(scene, camera);

    if (valley) {
      valley.updateCamera(camera);
      quad.material = valley.resolve;
      renderer.setRenderTarget(valley.target);
      renderer.render(postScene, postCamera);
      quad.material = valley.copy;
    }
    renderer.setRenderTarget(null);
    renderer.render(postScene, postCamera);
  }

  return {
    uniforms,
    get valleyEnabled() { return !!valley; },
    setValley,
    setAtmosphere(time, weather) { valley?.setAtmosphere(time, weather); },
    setSize,
    setPixelScale,
    render,
    dispose() {
      valley?.dispose();
      renderTarget.dispose();
      quad.geometry.dispose();
      quadMat.dispose();
    },
  };
}
