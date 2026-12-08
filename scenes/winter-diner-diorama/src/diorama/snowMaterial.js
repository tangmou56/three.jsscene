import * as THREE from 'three';

// Shared physically-based snow material with tangent-space normals, soft icy sheen,
// cool subsurface shadow scatter, and subtle view-dependent snow crystal micro-sparkles.
export function createRealisticSnowMaterial(
  snowTex,
  {
    color = 0xedf4ff,
    normalScale = 0.68,
    roughness = 0.88,
    sparkleStrength = 0.42,
    sparkleDensity = 34.0,
    subsurfaceTint = 0.10,
    vertexColors = false,
  } = {}
) {
  const mat = new THREE.MeshPhysicalMaterial({
    color,
    map: snowTex.map,
    normalMap: snowTex.normalMap,
    normalScale: new THREE.Vector2(normalScale, normalScale),
    roughnessMap: snowTex.roughnessMap,
    roughness,
    metalness: 0.0,
    sheen: 0.45,
    sheenColor: new THREE.Color(0xc2deff),
    sheenRoughness: 0.62,
    clearcoat: 0.06,
    clearcoatRoughness: 0.68,
    vertexColors,
  });

  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uSparkleStrength = { value: sparkleStrength };
    shader.uniforms.uSparkleDensity = { value: sparkleDensity };
    shader.uniforms.uSubsurfaceTint = { value: subsurfaceTint };

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vSnowWorldPos;
        varying vec3 vSnowWorldNormal;`
      )
      .replace(
        '#include <worldpos_vertex>',
        `#include <worldpos_vertex>
        vec4 snowWp = vec4( transformed, 1.0 );
        #ifdef USE_INSTANCING
          snowWp = instanceMatrix * snowWp;
        #endif
        snowWp = modelMatrix * snowWp;
        vSnowWorldPos = snowWp.xyz;

        vec3 snowWn = objectNormal;
        #ifdef USE_INSTANCING
          snowWn = mat3( instanceMatrix ) * snowWn;
        #endif
        vSnowWorldNormal = normalize( mat3( modelMatrix ) * snowWn );`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uSparkleStrength;
        uniform float uSparkleDensity;
        uniform float uSubsurfaceTint;
        varying vec3 vSnowWorldPos;
        varying vec3 vSnowWorldNormal;

        vec3 snowHash33( vec3 p ) {
          p = fract( p * vec3( 0.1031, 0.1030, 0.0973 ) );
          p += dot( p, p.yxz + 33.33 );
          return fract( ( p.xxy + p.yxx ) * p.zyx );
        }`
      )
      .replace(
        '#include <dithering_fragment>',
        `{
          vec3 V = normalize( cameraPosition - vSnowWorldPos );
          vec3 N = normalize( vSnowWorldNormal );

          // View-dependent ice crystal micro-glints (two scales for natural glittering powder)
          vec3 cellA = floor( vSnowWorldPos * uSparkleDensity );
          vec3 rndA = snowHash33( cellA );
          vec3 facetA = normalize( N + ( rndA - 0.5 ) * 1.45 );
          vec3 lightDirMoon = normalize( vec3( -0.48, 0.80, 0.35 ) );
          vec3 halfMoon = normalize( lightDirMoon + V );
          float specA = pow( max( dot( facetA, halfMoon ), 0.0 ), 180.0 ) * step( 0.72, rndA.z );

          vec3 cellB = floor( vSnowWorldPos * ( uSparkleDensity * 1.65 ) + 17.3 );
          vec3 rndB = snowHash33( cellB );
          vec3 facetB = normalize( N + ( rndB - 0.5 ) * 1.55 );
          vec3 dinerLightDir = normalize( vec3( -0.35, 1.7, 1.4 ) - vSnowWorldPos );
          vec3 halfWarm = normalize( dinerLightDir + V );
          float dinerAtten = clamp( 1.0 - length( vec3( -0.35, 1.2, 1.4 ) - vSnowWorldPos ) / 9.0, 0.0, 1.0 );
          float specB = pow( max( dot( facetB, halfWarm ), 0.0 ), 150.0 ) * step( 0.68, rndB.x ) * dinerAtten;

          float lum = dot( gl_FragColor.rgb, vec3( 0.299, 0.587, 0.114 ) );
          float litMask = smoothstep( 0.08, 0.45, lum );

          vec3 glintColor = vec3( 0.88, 0.95, 1.0 ) * specA * 0.95 + vec3( 1.0, 0.86, 0.62 ) * specB * 1.15;
          gl_FragColor.rgb += glintColor * uSparkleStrength * litMask;

          // Subtle subsurface powder rim scatter (icy blue in shadows, soft velvety edge)
          float fresnel = pow( 1.0 - max( dot( N, V ), 0.0 ), 3.2 );
          float upward = smoothstep( -0.1, 0.85, N.y );
          gl_FragColor.rgb += vec3( 0.24, 0.42, 0.78 ) * fresnel * upward * uSubsurfaceTint * ( 0.35 + 0.65 * litMask );
        }
        #include <dithering_fragment>`
      );
  };

  mat.customProgramCacheKey = () =>
    `realistic-snow-${sparkleStrength}-${sparkleDensity}-${subsurfaceTint}-${vertexColors ? 1 : 0}`;

  return mat;
}

// Organic 3D vertex displacement so sculpted snow drifts, pillows & bough caps look hand-piled, never geometric
export function displaceSnowGeometry(geo, { amount = 0.06, freq = 3.2, seed = 1.0, onlyUpper = false } = {}) {
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    if (onlyUpper && y <= 0) continue;

    const n =
      Math.sin(x * freq + seed * 1.7) * Math.cos(z * freq * 0.9 - seed * 1.3) * 0.55 +
      Math.sin((x + y) * freq * 1.75 + seed * 2.9) * Math.cos((z - y) * freq * 1.65) * 0.30 +
      Math.cos((x - z) * freq * 2.8 + seed * 4.1) * 0.15;

    const len = Math.hypot(x, y, z) || 1;
    pos.setXYZ(
      i,
      x + (x / len) * n * amount,
      y + (y / len) * n * amount * 0.85 + n * amount * 0.35,
      z + (z / len) * n * amount
    );
  }
  geo.computeVertexNormals();
  return geo;
}
