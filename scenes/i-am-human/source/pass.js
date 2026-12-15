import * as T from "three";
import peak from "./peak.png";
import door from "./door.png";
const load = new T.TextureLoader();
const plates = [];
export const ready = Promise.all(
  [peak, door].map((src) => load.loadAsync(src)),
).then((all) => plates.push(...all));
const world = new T.Scene(),
  cam = new T.PerspectiveCamera(36, 1920 / 804, 10, 8000);
const tm = { value: 0 },
  opacity = { value: 0 },
  exterior = { value: plates[0] },
  near = { value: 0 };
const surface = new T.Mesh(
  new T.PlaneGeometry(6200, 2596),
  new T.ShaderMaterial({
    uniforms: { tm, opacity, exterior, near },
    vertexShader: `
 varying vec2 vUv;
 void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `,
    fragmentShader: `
 uniform sampler2D exterior;
 uniform float tm,opacity,near;
 varying vec2 vUv;
 float hash(vec2 p){vec3 r=fract(vec3(p.xyx)*.1099);r+=dot(r,r.yzx+32.);return fract((r.x+r.y)*r.z);}
 float noise(vec2 p){vec2 i=floor(p),f=smoothstep(0.,1.,fract(p));return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 void main(){
  vec2 p=vUv;
  vec3 col=texture2D(exterior,p).rgb;
  float fog=noise(p*vec2(7.,21.)-tm*vec2(.55,.26))*.63+noise(p*vec2(13.,44.)-tm*vec2(.87,.21))*.37;
  col=mix(col,vec3(.67,.76,.85),.2*smoothstep(.24,.92,fog)*(1.-smoothstep(.1,.65,p.y)));
  col*=vec3(.85,.9,.95)*(1.07-.76*dot(p-.5,p-.5));
  col+=.021*(hash(gl_FragCoord.xy+floor(tm*24.))-.5);
  gl_FragColor=vec4(col*opacity,1.);
 }`,
  }),
);
world.add(surface);
// Snow is distributed through the space between the lens and the mountains.
let seeds = new Float32Array(5400 * 3),
  seed = 45;
for (let i = 0; i < seeds.length; i++) {
  seed = (seed * 16807) % 2147483647;
  seeds[i] = seed / 2147483647;
}
const geo = new T.BufferGeometry();
geo.setAttribute("position", new T.BufferAttribute(seeds, 3));
const px = { value: 1 };
const flakes = new T.Points(
  geo,
  new T.ShaderMaterial({
    uniforms: { tm, opacity, near, px },
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: `
 uniform float tm,opacity,near,px;varying float intensity;
 void main(){
 vec3 m=position;
 float speed=.016+.033*near;
 vec3 p=vec3((fract(m.x+tm*speed+.006*sin(tm*2.+m.z*130.))-.5)*6800.,(fract(m.y-tm*speed*.6+.014*sin(tm*1.5+12.*m.x))-.5)*3200.,m.z*2700.);
 vec4 v=modelViewMatrix*vec4(p,1.);
 float f=2100./max(250.,-v.z);
 gl_Position=projectionMatrix*v;
 gl_PointSize=px*(2.+3.*f)*(.52+.72*near);
 intensity=opacity*(.15+.39*near)*(.4+.6*m.x)*smoothstep(50.,600.,-v.z);
 }`,
    fragmentShader: `varying float intensity;
 void main(){vec2 a=gl_PointCoord-.5;float d=dot(a,vec2(-.31,.95));gl_FragColor=vec4(vec3(.75,.87,1.),intensity*exp(-12.*dot(a,a)-110.*d*d));}`,
  }),
);
flakes.frustumCulled = false;
world.add(flakes);
export function landscape(t, renderer) {
  let second = t >= 4,
    f = second ? (t - 4) / 3 : t / 4;
  tm.value = t;
  near.value = +second;
  exterior.value = plates[+second];
  px.value = renderer.domElement.width / 1920;
  opacity.value =
    T.MathUtils.smoothstep(t, 0, 1.175) *
    (1 - T.MathUtils.smoothstep(t, 6.8, 7));
  if (second) cam.position.set(170 + f * 305, 8 - f * 110, 3640 - 712 * f);
  else cam.position.set(45 + f * 255, -10 - f * 63, 3905 - 685 * f);
  renderer.render(world, cam);
}
