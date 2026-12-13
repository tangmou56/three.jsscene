import assert from "node:assert/strict";
import "./test-surfels.mjs";
import { OrthographicCamera } from "three";
import { createPixelPostPipeline } from "../src/post/pixelPass.js";
import { colorTable, palette, tableSize } from "../src/post/valleyPass.js";

{
  const draws = [];
  const renderer = {
    capabilities: { maxTextureSize: 8192 },
    setRenderTarget(t) { draws.push(t ? [t.width,t.height] : null); },
    clear() {},
    render() {},
  };
  const pipeline = createPixelPostPipeline(renderer, 2);
  const cam = new OrthographicCamera(-1, 1, 1, -1, .1, 260);
  function sizes() {
    draws.length = 0;
    pipeline.render({}, cam);
    return draws;
  }
  pipeline.setSize(1200, 800);
  assert.equal(pipeline.valleyEnabled, false);
  assert.deepEqual(sizes(), [[600,400], null]);
  pipeline.setValley(true);
  pipeline.setAtmosphere("day", "clear");
  assert.deepEqual(sizes(), [[1200,800], [600,400], null]);
  pipeline.setPixelScale(3, 1200, 801);
  pipeline.setAtmosphere("night", "rain");
  assert.deepEqual(sizes(), [[800,534], [400,267], null]);
  pipeline.setPixelScale(1, 3840, 2160);
  assert.deepEqual(sizes(), [[3840,2160], [3840,2160], null]);
  pipeline.setValley(false);
  assert.deepEqual(sizes(), [[3840,2160], null]);
  pipeline.dispose();
  const lut = colorTable();
  const quant = byte => Math.round(byte * (tableSize - 1) / 255);
  assert.equal(new Set(palette).size, 36);
  for (const rgb of palette) {
    const channels = [rgb>>16, rgb>>8 & 255, rgb & 255];
    const [r,g,b] = channels.map(quant);
    const idx = 4*(r + tableSize*(g + tableSize*b));
    assert.deepEqual(Array.from(lut.slice(idx,idx+4)), [...channels,255]);
  }
  console.log("PASS valley style switching, sampling budget, resize and 36-colour lookup");
}
import { spray, applySpray, unpack, upgradeBlood } from "../src/blood.js";
import {
  dungeon,
  blank,
  solve,
  sample,
  hash,
  serializeMapData,
  deserializeMapData,
  snapAndFillSmallGaps,
  key,
  pair,
  autoRoad,
  torchSites,
  torchSpacing,
  squareLine,
  decorId,
  edgeSites,
} from "../src/map.js";
let template = dungeon();
assert(template.stain.size > 0);
assert.deepEqual(deserializeMapData(serializeMapData(template)), template);
let old = JSON.parse(serializeMapData(template));
delete old.stain;
delete old.blood;
delete old.hiddenDecor;
assert.equal(deserializeMapData(JSON.stringify(old)).hiddenDecor.size, 0);
assert.equal(deserializeMapData(JSON.stringify(old)).stain.size, 0);
const splat = blank();
for (let i = -10; i <= 10; i++)
  for (let j = -10; j <= 10; j++) splat.core.add(key(i, j));
splat.water.add("1,1");
splat.grate.add("2,1");
const mask = spray(
  splat,
  [
    [-3, 0],
    [3, 0],
  ],
  3,
  2026,
);
assert(!mask.has("1,1") && !mask.has("2,1"));
assert(mask.size > 15);
assert([...mask.values()].some((bits) => bits.some((b) => b > 0 && b < 255)));
applySpray(splat, mask);
const snap = serializeMapData(splat);
const reload = deserializeMapData(snap);
upgradeBlood(reload);
assert.deepEqual(reload, splat);
for (const [k, bits] of mask)
  assert.deepEqual(unpack(reload.blood.get(k)), bits);
const legacy = deserializeMapData(JSON.stringify({ ...old, stain: [[0, 0]] }));
upgradeBlood(legacy);
assert(legacy.blood.size > 1);
console.log(
  "PASS multi-tile splashes, blocked surfaces, old maps and exact coverage after save/load",
);
let d = sample();
d.pins.push({
  kind: "npc",
  x: -998877,
  z: 12345678,
  title: "丙",
  note: "一\n二",
  id: "c",
});
for (let k of ["road", "water", "candles", "grate", "ruins"]) {
  let p = key(-991002 + d.core.size, 987654);
  d.core.add(p);
  d[k].add(p);
}
assert.deepEqual(deserializeMapData(serializeMapData(d)), d);
let s = new Set(["-1,3", "1,3", "1,5", "4,5"]);
snapAndFillSmallGaps(s, 2, 2, [-1, 3, 4, 5]);
for (let k of ["0,3", "2,5", "3,5"]) assert(s.has(k));
let cache = new Map(),
  a = blank(),
  noop = () => {};
for (let x = -22; x < 60; x++)
  for (let z = -43; z < 18; z++) if (hash(x, z) < 0.025) a.core.add(key(x, z));
solve(a, cache, [-22, -43, 60, 18], noop);
for (let x = -20; x < 50; x += 11)
  for (let z = -40; z < 10; z += 11) {
    let b = [x, z, x + 6, z + 6];
    for (let i = 0; i <= 6; i++) a.core.add(key(x + i, z + i));
    solve(a, cache, b, noop);
  }
let compare = new Map();
solve(a, compare, [-22, -43, 60, 18], noop);
assert.deepEqual(cache, compare);
autoRoad(d);
assert(d.road.size > 0);
for (let k of d.road) assert(d.core.has(k) && !d.water.has(k));
console.log(
  "PASS v3 round trip, all layers, gap snap, incremental vs global boundary, auto roads, " +
    cache.size +
    " cells",
);
import { brushCells, brushCenter, wallRuns, C, dirs } from "../src/map.js";
function footprint(x, z, side, organic = false) {
  let cells = new Set();
  brushCells(
    brushCenter(x, side || 1),
    brushCenter(z, side || 1),
    3,
    side,
    organic,
    2026,
    (u, v) => {
      assert(Number.isInteger(u) && Number.isInteger(v));
      cells.add(key(u, v));
    },
  );
  return cells;
}
for (let side = 1; side <= 33; side++) {
  const box = footprint(-12.04, 11.66, side, true);
  assert.equal(box.size, side * side);
  assert.deepEqual(box, footprint(-12.04, 11.66, side, false));
  for (let i = -6; i < 6; i++) {
    const start = i * side,
      center = start + (side - 1) / 2;
    assert.equal(brushCenter(start - 0.5, side), center);
    assert.equal(brushCenter(start + side - 0.5001, side), center);
    assert.equal(brushCenter(start - 0.5001, side), center - side);
  }
  for (const axis of [0, 1]) {
    const line = squareLine(-0.7, 1.2, side);
    const [x, z] = line.origin;
    const at = (along, off) =>
      line.end(
        x + side * (axis ? off : along),
        z + side * (axis ? along : off),
      );
    const blocks = (p) => {
      const result = [];
      line.blocks(p, (u, v) => result.push([u, v]));
      return result;
    };
    assert.deepEqual(blocks([x, z]), [[x, z]]);
    const path = blocks(at(6, -2));
    assert.equal(path.length, 7);
    for (let i = 0; i < 7; i++) {
      assert.equal(path[i][axis], line.origin[axis] + i * side);
      assert.equal(path[i][1 - axis], line.origin[1 - axis]);
    }
    assert.deepEqual(blocks(at(2, 18)), path.slice(0, 3));
    assert.equal(blocks(at(-4, -14)).length, 5);
    assert.deepEqual(blocks(at(0, 20)), [[x, z]]);
    assert.deepEqual(blocks(at(6, 9)), path);
  }
}
console.log(
  "PASS square snapping 1–33, X/Z lock, long jumps, reversal, shortening and negative block edges",
);
assert.equal(footprint(0, 0, 0).size, 29);
function verifyWalls(cache, core) {
  const expected = new Set(),
    region = new Set(),
    actual = new Set();
  for (let k of core) {
    let [x, z] = pair(k);
    for (let [i, j] of dirs) {
      let t = key(x + i, z + j);
      if (!core.has(t)) expected.add(t);
      region.add(key(C(x + i), C(z + j)));
    }
  }
  for (let r of region)
    for (let run of wallRuns(cache, ...pair(r), 2026)) {
      for (let i = 0; i < run.length; i++) {
        let x = run.x + i * run.ax,
          z = run.z + i * run.az,
          t = key(x, z);
        assert.equal(key(C(x), C(z)), r);
        assert(!actual.has(t));
        actual.add(t);
      }
    }
  assert.deepEqual(actual, expected);
  assert.equal(cache.size, core.size + expected.size);
}
verifyWalls(cache, a.core);
let example = blank(),
  map = new Map();
for (let [x, z, side, erase] of [
  [0, 0, 7],
  [10, 0, 15],
  [-14, 0, 24],
  [0, 0, 4, true],
  [12, 12, 12],
  [-12, -12, 6, true],
  [1, 2, 2],
]) {
  for (let k of footprint(x, z, side))
    if (erase) example.core.delete(k);
    else example.core.add(k);
  solve(example, map, [x - side, z - side, x + side, z + side], noop);
  verifyWalls(map, example.core);
}
console.log(
  "PASS square sizes 1–33, negative coordinates, cross-chunk wall coverage, corners, holes, expansion, erasure",
);
for (const level of [dungeon(), sample()]) {
  const cells = new Map();
  solve(level, cells, [-30, -30, 30, 30], noop);
  const sites = torchSites(level, cells);
  assert.equal(sites.length, 1);
  const props = edgeSites(level, cells);
  assert(props.length + sites.length <= 4);
  assert.deepEqual(
    torchSites(deserializeMapData(serializeMapData(level)), cells),
    sites,
  );
  for (const [i, site] of sites.entries()) {
    let { x, z, nx, nz } = site;
    assert(site.manual || cells.get(key(x, z)) === 1);
    assert(
      level.core.has(key(x - nx, z - nz)) &&
        !level.water.has(key(x - nx, z - nz)),
    );
    for (const item of level.landmarks)
      if (item.kind === "focal")
        assert(Math.hypot(item.x - x + nx, item.z - z + nz) >= 8);
    for (const other of sites.slice(0, i))
      assert(Math.hypot(other.x - x, other.z - z) >= torchSpacing);
  }
  console.log("PASS", sites.length, "sparse wall torches, spacing and reload");
}
for (let width of [8, 16, 32, 48]) {
  const level = blank(),
    cells = new Map();
  level.core = footprint(-1, 0, width);
  solve(level, cells, [-55, -55, 55, 55], noop);
  const sites = edgeSites(level, cells);
  const lamps = torchSites(level, cells, sites);
  assert(sites.some((o) => o.kind === "focal"));
  assert(sites.length + lamps.length <= { 8: 1, 16: 2, 32: 4, 48: 6 }[width]);
  if (width >= 32)
    assert.deepEqual(
      new Set(sites.map((o) => o.kind)),
      new Set(["flag", "altar", "focal"]),
    );
  assert.deepEqual(edgeSites(level, new Map([...cells].reverse())), sites);
  for (const [i, o] of sites.entries()) {
    assert.equal(cells.get(key(o.x, o.z)), 1);
    assert.equal(cells.get(key(o.u, o.v)), 0);
    for (const other of sites.slice(0, i)) {
      const min =
        other.kind === o.kind ? { flag: 23, altar: 40, focal: 24 }[o.kind] : 9;
      assert(Math.hypot(o.u - other.u, o.v - other.v) >= min);
    }
    if (o.kind === "focal")
      for (const t of lamps)
        assert(Math.hypot(o.u - t.x + t.nx, o.v - t.z + t.nz) >= 11);
  }
  const first = sites[0];
  level.hiddenDecor.add(decorId(first));
  assert.deepEqual(deserializeMapData(serializeMapData(level)), level);
  level.landmarks.push({ kind: "arch", x: first.u, z: first.v, rot: 0 });
  assert(
    edgeSites(level, cells).every(
      (o) => Math.abs(o.u - first.u) > 6 || Math.abs(o.v - first.v) > 3,
    ),
  );
  level.water = new Set(level.core);
  assert.equal(edgeSites(level, cells).length, 0);
}
console.log(
  "PASS sparse edge braziers, flags, altars, gates, saved removals, water avoidance",
);

import {playfield} from "../src/playfield.js";
{
 const d=blank();
 assert.equal(playfield(d),null);
 for(let x=-8;x<=8;x++)for(let z=-7;z<=7;z++)d.core.add(key(x,z));
 d.landmarks=[{kind:'wall',x:1,z:1,rot:1}];
 d.water.add(key(-2,2));
 d.pins=[{kind:'spawn',x:-5,z:0},{kind:'enemy',x:6,z:0},{kind:'chest',x:3,z:4}];
 const before=serializeMapData(d), a=playfield(deserializeMapData(before));
 assert.deepEqual(a.start,[-2.5,0]);
 assert.deepEqual(a.enemies,[[3,0]]);
 assert.deepEqual(a.chests,[[1.5,2]]);
 assert(!a.contains(.5,.5)&&!a.contains(.5,1.5)&&!a.contains(-1,1)&&!a.contains(-4.2,0));
 assert(a.contains(-2.5,0)&&a.flow(...a.start).has('6,0'));
 for(let z=-7;z<=7;z++)d.water.add(key(0,z));
 const b=playfield(d);
 assert(!b.contains(3,0)&&!b.enemies.length&&!b.chests.length);
 const orig=serializeMapData(template), main=playfield(template);
 assert.equal(orig,serializeMapData(template));
 for(const p of [main.start,...main.enemies,...main.chests])assert(main.contains(...p));
 console.log("PASS player start, reachable enemies, loot, wall rotation, water, isolated rooms and immutable map");
}

{
 const map=deserializeMapData(JSON.stringify({version:3,seed:77,core:[[0,0],[-1,0],[1,0]],flowers:[[-1,0]],graveyard:[[1,0]],campfires:[{x:0,z:.2}],pins:[{x:-.2,z:.1,id:"x",kind:"chest",title:"箱子",note:""}]}));
 assert.equal(map.theme,"forest");
 assert.deepEqual(map.landmarks,[{x:0,z:0,kind:"campfire",rot:0}]);
 assert.equal(map.pins[0].x,-1);
 assert(map.flowers.has("-1,0")&&map.graveyard.has("1,0"));
 assert.deepEqual(deserializeMapData(serializeMapData(map)),map);
 console.log("PASS forest v3 import, campfire, world coordinates, layers and round trip");
}

import {mixed,fringe} from "../src/map.js";
{
 const d=mixed(), cache=new Map();
 assert.deepEqual(deserializeMapData(serializeMapData(d)), d);
 const old={version:3,theme:"forest",core:[[-1,0],[0,0]]};
 assert.deepEqual(deserializeMapData(JSON.stringify(old)).forest,new Set(["-1,0","0,0"]));
 solve(d,cache,[-25,-20,45,20],()=>{});
 for (const k of d.forest) assert(!cache.has(k));
 assert.equal(cache.get("13,0"),0);
 assert.equal(cache.get("14,0"),undefined);
 const pf=playfield(d);
 const connected=pf.flow(...pf.start);
 assert(connected.has("10,0") && connected.has("22,0"));
 assert(fringe(13,0,k=>d.forest.has(k))>0);
 for(const x of [-13,-12,-1,0,11,12]) {
   const k=key(x,0);
   d.forest.add(k);
   solve(d,cache,[x,0,x,0],()=>{});
   assert(!cache.has(k));
   d.forest.delete(k);
   solve(d,cache,[x,0,x,0],()=>{});
   assert.equal(cache.get(k),0);
 }
 console.log("PASS mixed terrain, legacy saves, route from stone to grass, chunk boundaries");
}

import {storm} from "../src/storm.js";
import * as Three from "three";
{
 const scene=new Three.Scene(), cam=new Three.OrthographicCamera();
 cam.position.set(25,18,25);cam.lookAt(0,0,0);
 const rain=storm(scene,cam),target=new Three.Vector3();
 const line=scene.children[0].children[0].geometry;
 const dir=cam.getWorldDirection(new Three.Vector3());
 let air=0, rings=0;
 const sheltered=(x,z)=>x<0 && x>-8 && Math.abs(z)<8;
 let ground=(x,z)=>x>0 && x<8 && Math.abs(z)<8 ? -.36 : null;
 for(let i=0;i<40;i++){
   rain(true,.05,target,ground,2.45,0,sheltered);
   for(let j=0;j<line.drawRange.count;j++){
     const p=new Three.Vector3().fromBufferAttribute(line.attributes.position,j);
     assert(!sheltered(p.x,p.z));
     if(Math.abs(p.x)>9)air++;
     p.addScaledVector(dir,-p.y/dir.y);
     assert(!sheltered(p.x,p.z));
   }
   const ripple=scene.children[0].children[1];
   for(let j=0;j<ripple.count;j++){
     const m=new Three.Matrix4();
     ripple.getMatrixAt(j,m);
     assert.equal(ground(m.elements[12],m.elements[14]),-.36);
     rings++;
   }
 }
 assert(air>0 && rings>0);
 rain(true,.05,target,()=>null,2.45,0,sheltered);
 assert(scene.children[0].children.slice(1).every(mesh=>mesh.count===0));
 console.log("PASS off-map streaks, indoor shelter, outdoor impacts and erased terrain");
}

{
 // Exercise actual instancing and pit geometry without a GPU.
 const ctx=new Proxy({},{get:()=>()=>ctx});
 globalThis.document={createElement:()=>({getContext:()=>ctx})};
 const {world}=await import("../src/chunks.js");
 const {M,animateFire,batch}=await import("../src/materials/pixelTextures.js");
 const {candles,brazier,sconce}=await import("../src/scene/props.js");
 const scene=new Three.Group(), w=world(scene), d=blank();
 for(let x=-5;x<=5;x++)for(let z=-5;z<=5;z++){
   d.core.add(key(x,z));if(Math.max(Math.abs(x),Math.abs(z))<=2)d.grate.add(key(x,z));
 }
 w.rebuildRegion(d,null,true,true);
 const countTiles=()=>{
   let count=0;
   scene.traverse(o=>{if(o.material===M.tile)count+=o.count});
   return count;
 };
 assert.equal(countTiles(),96);
 const ray=new Three.Raycaster(new Three.Vector3(.26,1,.26),new Three.Vector3(0,-1,0));
 scene.updateMatrixWorld(true);
 const hits=ray.intersectObject(scene,true);
 assert(hits.length>0 && hits[0].point.y<-.1);
 d.grate.clear();w.rebuildRegion(d,[-2,-2,2,2]);
 assert.equal(countTiles(),121);
 const props=new Three.Group();
 candles(props,0,0);brazier(props,2,0);sconce(props,{x:2,z:2,nx:1,nz:0});
 batch(props);
 const types=new Set();
 props.traverse(o=>{
   if(!o.userData.motion)return;
   types.add(o.userData.motion);
   animateFire(o,1);const first=o.instanceMatrix.array.slice();
   animateFire(o,1.2);assert.notDeepEqual(first,o.instanceMatrix.array);
   animateFire(o,1);assert.deepEqual(first,o.instanceMatrix.array);
 });
 assert.equal(types.size,3);
 delete globalThis.document;
 console.log("PASS four-chunk hearth cavity, restored floor, candle, flame and spark movement");
}
