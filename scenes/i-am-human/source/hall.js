import * as T from "three";
import plate from "./room.png";

// Calibrated projector. Positions in the 2720 x 1530 survey view, depth in display layout units.
const focal = 2025,
  d0 = 12000,
  cy = 690,
  eyeH = ((768 - cy) * d0) / focal;
const V = (x, y, d) =>
  new T.Vector3(
    ((x - 1360) * d) / focal,
    eyeH - ((y - cy) * d) / focal,
    d0 - d,
  );
const frame = new T.TextureLoader();
export const room = { value: null },
  time = { value: 0 };
export const hallReady = frame.loadAsync(plate).then((map) => {
  map.anisotropy = 8;
  room.value = map;
});
const projVS = `
varying vec3 wp;
void main(){
 wp=(modelMatrix*vec4(position,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`;
const projFS = `
uniform sampler2D plate;
uniform float time,kind;
varying vec3 wp;
float random(vec2 p){return fract(sin(dot(p,vec2(83.416,23.773)))*16934.83);}
vec3 project(vec2 pt,float bias){
 return texture2D(plate,vec2(pt.x/2720.,1.-pt.y/1530.),bias).rgb;
}
void main(){
 vec2 p=vec2(1360.,690.)+vec2(wp.x,wp.y-462.2222)*vec2(2025.,-2025.)/(12000.-wp.z);
 float push=smoothstep(17.,23.,time);
 float bias=kind<2.?push*1.95:0.;
 vec3 col=project(clamp(p,vec2(2.),vec2(2718.,1528.)),bias);
 // Unseen zones behind the console: continue the metal faces as the dolly reveals them.
 if(kind<1.5){
  float x=abs(p.x-1360.);
  if((x<181. && p.y>659. && p.y<880.)||(x<27.&&p.y>870.&&p.y<923.)||(x<385.&&p.y>921.)){
    vec2 j=vec2(mod(p.x,196.)+753.,mod(p.y,174.)+437.);
    col=project(j,bias)*.81;
  }
  if(p.x<2.||p.x>2718.||p.y<2.||p.y>1528.) col=vec3(.01,.011,.015);
  // Group related red diodes into independent, non-periodic bursts.
  vec2 key=floor(p/vec2(56.,31.));
  float n=random(key);
  float rate=1.1+3.9*n;
  float k=(time-14.)*rate+n*.42;
  float w=smoothstep(.0,.15,fract(k));
  float flash=mix(random(key+floor(k)-1.),random(key+floor(k)),w);
  float strength=mix(1.,.13+.87*smoothstep(.21,.38,flash),smoothstep(15.3,16.3,time));
  float red=smoothstep(.018,.084,col.r-col.g);
  col*=mix(1.,strength,red);
  col+=col*red*.18*push;
  col*=1.-.15*push;
 }
 if(kind==2.){
  // Uncover the work surface below the keyboard and mouse.
  vec2 mask=abs(p-vec2(1356.,946.))-vec2(142.,17.);
  float keyboard=1.-smoothstep(-1.,6.,max(mask.x,mask.y));
  float mouse=1.-smoothstep(.82,1.2,length((p-vec2(1564.,947.))/vec2(23.,17.)));
  vec3 blank=mix(project(vec2(p.x,925.),1.5),project(vec2(p.x,972.),1.5),smoothstep(927.,974.,p.y));
  col=mix(col,blank*(.74+.26*smoothstep(949.,965.,p.y)),max(keyboard,mouse));
  if(p.x>1334.&&p.x<1388.&&p.y<930.)col=vec3(.03);
  col*=1.-.6*smoothstep(21.1,21.8,time);
 }
 if(kind==3.){
  if(p.x>1196.&&p.x<1525.&&p.y>673.&&p.y<864.)col=vec3(.021,.028,.038);
  col=min(col,vec3(.18,.23,.27));
 }
 if(kind==4.)col*=1.-.57*smoothstep(21.1,21.8,time);

  if(kind==5.&&p.y<1202.)col=vec3(.006);
 if(kind==6.)col=vec3(.032,.035,.043);
 gl_FragColor=vec4(col,1.);
}`;
export function hall(scene) {
  scene.background = new T.Color(0x020204);
  const mats = Array.from(
    { length: 7 },
    (_, i) =>
      new T.ShaderMaterial({
        uniforms: { plate: room, time, kind: { value: i } },
        side: T.DoubleSide,
        vertexShader: projVS,
        fragmentShader: projFS,
      }),
  );
  const solid = new T.BoxGeometry();
  function attach(geo, m, x = 0, y = 0, z = 0) {
    let o = new T.Mesh(geo, m);
    o.position.set(x, y, z);
    scene.add(o);
    return o;
  }
  function box(x, y, z, w, h, d, material) {
    const mesh = attach(
      solid,
      typeof material === "number"
        ? new T.MeshBasicMaterial({ color: material })
        : material,
      x,
      y,
      z,
    );
    mesh.scale.set(w, h, d);
    return mesh;
  }
  function facet(pts, material) {
    let g = new T.BufferGeometry().setFromPoints(pts.map((a) => V(...a)));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    return attach(g, material);
  }
  function front(x, y, w, h, d, thick, m) {
    let p = V(x + w / 2, y + h / 2, d);
    return box(
      p.x,
      p.y,
      p.z - thick / 2,
      (w * d) / focal,
      (h * d) / focal,
      thick,
      m,
    );
  }
  // Rear row: five closed cabinets, glass and separate stiles and badges.
  front(474, 168, 1785, 1110, 16660, 80, mats[0]);
  const seams = [658, 946, 1225, 1505, 1791, 2073];
  for (let j = 0; j < 5; j++) {
    let x = seams[j],
      w = seams[j + 1] - x;
    front(x, 342, w, 851, 16000, 610, mats[0]);
    front(x + 8, 369, w - 16, 799, 15984, 16, mats[1]);
    front(x, 342, 8, 850, 15955, 45, mats[0]);
    front(x + w / 2 - 17, 350, 34, 12, 15950, 10, mats[0]);
    front(x + 17, 723, 9, 101, 15926, 62, mats[0]);
  }
  // The aisle converges at the same vanishing point as the supplied frame.
  for (const side of [-1, 1]) {
    const edge = side < 0 ? 642 : 657;
    const depth = (x) => (edge * 13700) / Math.abs(1360 - x);
    const xs =
      side < 0
        ? [718, 613, 476, 298, 9, -401]
        : [2017, 2114, 2250, 2451, 2718, 3130];
    const top = (x) => 690 - ((690 - 277) * 13700) / depth(x);
    const bot = (x) => 690 + (664 * 13700) / depth(x);
    for (let i = 0; i < xs.length - 1; i++) {
      let x = xs[i],
        x1 = xs[i + 1],
        a = depth(x),
        b = depth(x1);
      facet(
        [
          [x, top(x), a],
          [x1, top(x1), b],
          [x1, bot(x1), b],
          [x, bot(x), a],
        ],
        mats[1],
      );
      let P = V(x, top(x), a);
      box(
        P.x + side * 1120,
        P.y - 3650,
        P.z + (a - b) / 2,
        2200,
        7300,
        a - b,
        mats[0],
      );
      box(P.x, P.y - 3650, P.z, 82, 7300, 130, mats[1]);
      box(P.x - side * 45, eyeH - 515, P.z + 135, 51, 864, 94, mats[1]);
      box(P.x - side * 47, P.y - 117, P.z + 101, 23, 99, 232, mats[1]);
    }
  }
  // Suspended ceiling, wall return and floor
  facet(
    [
      [-320, 291, 16500],
      [3070, 291, 16500],
      [4960, -728, 4643],
      [-2210, -728, 4643],
    ],
    mats[0],
  );
  facet(
    [
      [58, 1191, 16000],
      [2662, 1191, 16000],
      [5660, 2485, 4466],
      [-2940, 2485, 4466],
    ],
    mats[5],
  );
  // Steel desk. Contact points measured from the photo.
  const near = 10200,
    far = 12580;
  facet(
    [
      [1047, 922, far],
      [1673, 922, far],
      [1744, 976, near],
      [976, 976, near],
    ],
    mats[2],
  );
  front(976, 976, 768, 17, near, 60, mats[2]);
  for (let x of [1036, 1684]) {
    front(x - 11, 993, 22, 475, 10421, 182, mats[4]);
    front(x + (x < 1360 ? 28 : -49), 925, 20, 417, 12470, 161, mats[4]);
  }
  front(1056, 1154, 603, 8, 12232, 42, mats[4]);
  // Keyboard tray, bevel and individual raised key caps
  facet(
    [
      [1217, 932, 11400],
      [1496, 932, 11400],
      [1502, 954, 10600],
      [1210, 954, 10600],
    ],
    mats[4],
  );
  front(1210, 954, 292, 7, 10600, 50, mats[4]);
  for (let j = 0; j < 6; j++)
    for (let i = 0; i < 22; i++) {
      let d = 11375 - j * 144,
        offset = i * 12.62 - 137;
      let p = V(1358 + (offset * 11375) / d, 933 + j * 3.44, d);
      box(p.x, p.y - 7, p.z, 63, 17, 109, mats[4]);
    }
  const mouse = attach(
    new T.SphereGeometry(1, 36, 22),
    mats[4],
    ...V(1563, 949, 10870).toArray(),
  );
  mouse.scale.set(105, 66, 169);
  const lead = new T.CatmullRomCurve3(
    [
      [1572, 941, 11120],
      [1602, 931, 11680],
      [1588, 926, 12200],
      [1535, 920, 12600],
      [1524, 955, 12700],
    ].map((a) => V(...a)),
  );
  attach(
    new T.TubeGeometry(lead, 25, 5, 6),
    new T.MeshBasicMaterial({ color: 0x070709 }),
  );
  // Physical 16:9 shell and recessed screen, post, foot, power LED
  front(1187, 665, 346, 207, 12018, 184, mats[3]);
  front(1340, 871, 39, 55, 12120, 143, mats[4]);
  box(0, -944, 8, 919, 39, 618, 0x08090d);
  const dot = attach(
    new T.SphereGeometry(10, 14, 10),
    new T.MeshBasicMaterial({ color: 0xd6eaff }),
    ...V(1528, 866, 11990).toArray(),
  );
  // Lens bloom on the monitor, softening as exposure adapts during the push.
  const flare = attach(
    new T.PlaneGeometry(3370, 2490),
    new T.ShaderMaterial({
      uniforms: { time },
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      vertexShader: projVS,
      fragmentShader: `uniform float time;varying vec3 wp;
 void main(){vec2 q=max(vec2(0.),abs(wp.xy)-vec2(936.,520.));float d=length(q);
 float energy=.39*smoothstep(8.,75.,d)*(1.-smoothstep(17.,21.8,time));
 gl_FragColor=vec4(vec3(.126,.28,.43)*(.56*exp(-d*.005)+.39*exp(-d*.022)),energy);}`,
    }),
    0,
    0,
    25,
  );
  flare.renderOrder = 4;
  const fade = attach(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      depthTest: false,
      uniforms: { time },
      vertexShader: "void main(){gl_Position=vec4(position.xy,0.,1.);}",
      fragmentShader: `uniform float time;void main(){
 float alpha=1.-smoothstep(14.,15.,time)+smoothstep(321.97,322.,time);
 gl_FragColor=vec4(0.,0.,0.,alpha);}`,
    }),
  );
  fade.frustumCulled = false;
  fade.renderOrder = 999;
  return (total) => {
    time.value = total;
    dot.visible = total < 322;
  };
}
