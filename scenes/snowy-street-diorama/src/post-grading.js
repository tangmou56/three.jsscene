import * as THREE from 'three';

/**
 * Clean Clarity Post-Processing Pass:
 * - Preserves crisp micro-detail sharpness (gentle edge-aware Unsharp Mask)
 * - No contrast curve manipulation and no warm/cool split toning
 */
export const ClarityAndGradingShader = {
  uniforms: {
    tDiffuse: { value: null },
    uResolution: { value: new THREE.Vector2(1024, 1024) },
    uSharpen: { value: 0.26 },
    uSaturation: { value: 0.96 },
    uVignette: { value: 0.08 },
  },

  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,

  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform vec2 uResolution;
    uniform float uSharpen;
    uniform float uSaturation;
    uniform float uVignette;

    varying vec2 vUv;

    float luma(vec3 c) {
      return dot(c, vec3(0.2126, 0.7152, 0.0722));
    }

    void main() {
      vec2 texel = 1.0 / max(uResolution, vec2(1.0));

      vec3 center = texture2D(tDiffuse, vUv).rgb;
      vec3 n = texture2D(tDiffuse, vUv + vec2(0.0, texel.y)).rgb;
      vec3 s = texture2D(tDiffuse, vUv - vec2(0.0, texel.y)).rgb;
      vec3 e = texture2D(tDiffuse, vUv + vec2(texel.x, 0.0)).rgb;
      vec3 w = texture2D(tDiffuse, vUv - vec2(texel.x, 0.0)).rgb;

      // 1. Gentle clarity sharpen (keeps brick mortar, cornices & snow crisp without halos)
      vec3 blur = (n + s + e + w) * 0.25;
      vec3 highPass = center - blur;
      float hpClamp = clamp(length(highPass) * 3.0, 0.0, 1.0);
      vec3 col = max(center + highPass * uSharpen * (1.0 - 0.35 * hpClamp), vec3(0.0));

      // 2. Natural saturation (no contrast curve or shadow-lift override)
      float lum = luma(col);
      col = mix(vec3(lum), col, uSaturation);

      // 3. Very subtle border vignette
      vec2 centered = vUv - 0.5;
      float vig = 1.0 - dot(centered, centered) * uVignette * 1.8;
      col *= clamp(vig, 0.85, 1.0);

      gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
    }
  `,
};
