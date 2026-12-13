import * as THREE from "three";

// Display-space ramps for slate, timber, fire, foliage, water and fabrics.
export const palette = [
  0x141629, 0x252941, 0x383f57, 0x505b73, 0x6e8191, 0x94a4ad, 0xc2caca, 0xfff6da,
  0x281e29, 0x453035, 0x674340, 0x895e49, 0xad825c, 0xd4aa78, 0xebd3a3,
  0x591e2b, 0x922f32, 0xc44b30, 0xe97835, 0xf5ab4c, 0xffdf82,
  0x122d32, 0x1c443a, 0x296044, 0x418049, 0x68a547, 0x9bc954, 0xcbe67e,
  0x1c4059, 0x266881, 0x44999e, 0x78c7c1, 0xabe2dc,
  0x564e53, 0x776865, 0xf6a4ac,
];

export const skies = {
  primary: [0x527ca8, 0xc7dfdb, 0x516e83],
  dawn: [0x668fb5, 0xffdfb3, 0x76748a],
  day: [0x4384bc, 0xd1eddf, 0x528291],
  dusk: [0x536fa1, 0xffcc92, 0x695c80],
  night: [0x10162f, 0x495880, 0x212640],
};

const rgb = (hex) => [hex >> 16, (hex >> 8) & 255, hex & 255];

// One 3D lookup per vote instead of searching all 36 colours per subsample.
export const tableSize = 48;
const N = tableSize;
let table;
export function colorTable() {
  if (table) return table;
  const colors = palette.map(rgb);
  table = new Uint8Array(N ** 3 * 4);
  let offset = 0;
  for (let z = 0; z < N; z++)
    for (let y = 0; y < N; y++)
      for (let x = 0; x < N; x++) {
        const r = (255 * x) / (N - 1), g = (255 * y) / (N - 1), b = (255 * z) / (N - 1);
        let best = 0, score = Infinity;
        for (let i = 0; i < colors.length; i++) {
          const c = colors[i];
          const d = 0.32 * (r - c[0]) ** 2 + 0.48 * (g - c[1]) ** 2 + 0.20 * (b - c[2]) ** 2;
          if (d < score) { best = i; score = d; }
        }
        table.set(colors[best], offset);
        table[offset + 3] = 255;
        offset += 4;
      }
  return table;
}

const fragmentShader = /* glsl */ `
  varying vec2 vUv;
  uniform sampler2D tColor, tDepth;
  uniform highp sampler3D uSwatches;
  uniform vec2 uResolution;
  uniform float uBloomStrength, uExposure, uSpan, uNight, uStorm, uStone;
  uniform vec3 uShadowTint, uMidTint, uTop, uHorizon, uRidge;
  uniform mat4 uToWorld;

  float hash(vec3 p) {
    p = fract(p * vec3(.1271,.1137,.1531));
    p += dot(p, p.zyx + 19.19);
    return fract((p.x + p.y) * p.z);
  }

  vec3 sky(vec2 uv) {
    vec2 p = floor(gl_FragCoord.xy);
    float grain = fract(dot(p,vec2(.5,.75)) + dot(floor(p * .5),vec2(.125,.0625)));
    float h = floor(clamp(.99 - uv.y + (grain - .5)*.065,0.,1.)*16.) / 16.;
    vec3 c = mix(uTop, uHorizon, smoothstep(.0,.85,h));
    float x = uv.x * uResolution.x / uResolution.y;
    for (int i=0; i<3; ++i) {
      float layer = float(i);
      float a = x * (5.5 + layer * 1.5) + layer * 3.;
      float height = .356 - .089*layer + .047*sin(a) + .026*cos(a*2.13) + .009*sin(a*4.42);
      if (uv.y < height) c = mix(c, uRidge, .30 + layer*.14);
    }
    if (uv.y > .45 && hash(vec3(p,1.)) > .997) c += vec3(.52,.55,.54)*uNight;
    return mix(c, vec3(dot(c,vec3(.25,.55,.20)))*vec3(.60,.71,.85), uStorm);
  }

  vec3 snap(vec3 c) {
    float size = float(textureSize(uSwatches,0).x);
    return texture(uSwatches,(clamp(c,0.,1.)*(size-1.)+.5)/size).rgb;
  }

  // The sphere cross-sections are anchored to the existing surface in world
  // space. They give flat colours small broken patches when zooming in.
  float fleck(vec3 world) {
    vec3 q = world * 14.;
    vec3 v = fract(q) - .5;
    float h = hash(floor(q));
    return (h - .5) * (1. - smoothstep(.13,.39,dot(v,v)));
  }

  vec3 paint(vec3 hdr, vec3 bloom, float grain) {
    vec3 c = max(hdr + bloom,0.) * uExposure;
    // Lift shadow detail on the dark dungeon and pine materials.
    c = pow(c / (c + .36), vec3(.55));
    float l = dot(c, vec3(.25,.60,.15));
    vec3 tint = mix(uShadowTint, uMidTint, smoothstep(.08,.54,l));
    float leaf = smoothstep(.0,.04,c.g - c.r) * smoothstep(-.02,.045,c.g - c.b);
    float warm = smoothstep(.06,.36,c.r - c.g);
    c = mix(vec3(l),c,1.32) * tint;
    c += vec3(.065,.09,.127) * (1. - l) * (1. - warm) * (1. - .68*uNight);
    c += leaf * vec3(-.05,.105,-.046) * (1. - .7*uNight);
    // Keep dim limestone cool, reserving warm tones for torchlight.
    c = mix(c, vec3(.76,.90,1.13) * (l + .065),
      uStone * (1.-smoothstep(.045,.23,c.r-c.g)) * (1.-leaf) * .87);
    c += grain * (.038 + leaf*.065);
    return snap(c);
  }

  void main() {
    vec2 px = 1. / uResolution;
    vec2 delta = textureSize(tColor,0).x > int(uResolution.x) ? px * .25 : vec2(0.);
    vec2 offsets[4] = vec2[4](-delta, vec2(delta.x,-delta.y),vec2(-delta.x,delta.y),delta);
    vec3 raw[4];
    float depths[4];
    int count = 0;
    vec3 sum = vec3(0.);
    float z = 1.;
    for (int i=0;i<4;i++) {
      vec2 uv = vUv + offsets[i];
      depths[i] = texture2D(tDepth,uv).r;
      raw[i] = texture2D(tColor,uv).rgb;
      sum += raw[i];
      if (depths[i] < .99999) {
        count++;
        z = min(z,depths[i]);
      }
    }
    if (count < 2) {
      // Transparent weather and embers may have colour without writing depth.
      vec3 glow = count == 0 ? 1.-exp(-sum*.42) : vec3(0.);
      gl_FragColor = vec4(sky(vUv) + glow,1.);
      return;
    }
    vec2 steps[4] = vec2[4](vec2(px.x,0.),vec2(-px.x,0.),vec2(0.,px.y),vec2(0.,-px.y));
    vec3 bloom = vec3(0.);
    vec3 local = vec3(0.);
    float weight = 0.;
    float jump = 0.;
    for(int i=0;i<4;i++) {
      vec2 p = vUv + steps[i];
      float neighbor = texture2D(tDepth,p).r;
      jump = max(jump,neighbor-z);
      float w = 1. - smoothstep(.09,.37,abs(neighbor-z)*uSpan);
      local += texture2D(tColor,p).rgb*w;
      weight += w;
      vec3 bright = texture2D(tColor,vUv + steps[i]*2.).rgb;
      bloom += max(bright-vec3(.95),vec3(0.));
    }
    bloom = min(bloom,vec3(6.)) * uBloomStrength * vec3(.048,.028,.015);
    // Orthographic camera: depth is linear. Ignore tiny gaps between bricks.
    vec3 world = (uToWorld * vec4(vec3(vUv,z)*2.-1.,1.)).xyz;
    float grain = fleck(world);
    vec3 votes[4];
    vec3 mean = (sum + local) / (float(count) + weight);
    for(int i=0;i<4;i++) {
      vec3 sampleColor = mix(raw[i],mean,.48);
      votes[i] = depths[i] < .99999 ? paint(sampleColor, bloom, grain) : vec3(-1.);
    }
    int best = 0;
    vec3 body = vec3(0.);
    for(int i=0;i<4;i++) {
      if (votes[i].r < 0.) continue;
      int n = 0;
      for(int j=0;j<4;j++) if(all(equal(votes[i],votes[j]))) n++;
      if(n>best) {best=n; body=votes[i];}
    }
    if (jump*uSpan > .48 || count == 2) body = snap(body * vec3(.57,.60,.71));
    gl_FragColor = vec4(body,1.);
  }
`;

export function createValleyPass(shared, vertexShader) {
  const swatches = new THREE.Data3DTexture(colorTable(), N, N, N);
  swatches.needsUpdate = true;
  const target = new THREE.WebGLRenderTarget(1, 1, {
    minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: false,
  });
  const uniforms = {
    ...shared, uSwatches: { value: swatches },
    uToWorld: { value: new THREE.Matrix4() }, uSpan: { value: 1 }, uStone: { value: 0 },
    uTop: { value: new THREE.Vector3() }, uHorizon: { value: new THREE.Vector3() },
    uRidge: { value: new THREE.Vector3() }, uNight: { value: 0 }, uStorm: { value: 0 },
  };
  const common = { vertexShader, depthTest: false, depthWrite: false, toneMapped: false };
  const resolve = new THREE.ShaderMaterial({ ...common, uniforms, fragmentShader });
  const copy = new THREE.ShaderMaterial({
    ...common, uniforms: { tResult: { value: target.texture } },
    fragmentShader: "varying vec2 vUv; uniform sampler2D tResult; void main(){gl_FragColor=texture2D(tResult,vUv);}",
  });
  let current;
  return {
    resolve, copy, target,
    updateCamera(camera) {
      uniforms.uSpan.value = camera.far - camera.near;
      uniforms.uToWorld.value.multiplyMatrices(camera.matrixWorld, camera.projectionMatrixInverse);
    },
    setAtmosphere(time, weather) {
      uniforms.uStorm.value = weather === "rain" ? .82 : weather === "snow" ? .38 : 0;
      if (current === time) return;
      current = time;
      uniforms.uNight.value = time === "night" ? 1 : 0;
      uniforms.uStone.value = time === "primary" ? 1 : 0;
      [uniforms.uTop, uniforms.uHorizon, uniforms.uRidge].forEach((u,i) =>
        u.value.fromArray(rgb(skies[time][i])).divideScalar(255));
    },
    dispose() {
      target.dispose();
      resolve.dispose();
      copy.dispose();
      swatches.dispose();
    },
  };
}
