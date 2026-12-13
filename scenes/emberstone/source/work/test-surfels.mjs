import assert from "node:assert/strict";
import * as T from "three";
import {
  convertible,
  createSurfelLayer,
  projectedArea,
  registerPaving,
  sampleMesh,
  stride,
} from "../src/surfels.js";

// Each slab is sampled independently, as it would be across a chunk boundary.
for (const origin of [0, 0.25]) {
  const tile = new T.MeshStandardMaterial();
  const slab = new T.Mesh(new T.BoxGeometry(0.5, 0.2, 0.5), tile);
  const baseline = sampleMesh(slab, 0.04)[0].data;
  registerPaving(tile, { pitch: 0.5, span: 1 });
  assert.deepEqual(sampleMesh(slab, 0.04)[0].data, baseline);
  for (const span of [0, 2]) {
    registerPaving(tile, { pitch: 0.5, span });
    for (let cell = -3; cell <= 3; cell++) {
      slab.position.set(origin + cell * 0.5, 0, origin + cell * 0.5);
      slab.updateMatrixWorld();
      const points = sampleMesh(slab, 0.04)[0].data;
      for (const axis of [0, 2])
        for (const sign of [-1, 1]) {
          let highest = -Infinity;
          for (let i = 0; i < points.length; i += stride) {
            if (points[i + 4 + axis] === sign)
              highest = Math.max(highest, points[i + 1] + points[i + 3]);
          }
          assert.ok(Number.isFinite(highest));
          assert.equal(
            highest > 0.1,
            span > 0 && (cell + Number(sign > 0)) % span === 0,
          );
        }
    }
  }
}

const geo = new T.PlaneGeometry(1, 1);
const mat = new T.MeshStandardMaterial();
const mesh = new T.InstancedMesh(geo, mat, 2);
mesh.setMatrixAt(0, new T.Matrix4().makeScale(2, 3, 1));
mesh.setMatrixAt(
  1,
  new T.Matrix4().makeRotationY(Math.PI / 2).setPosition(5, 0, 0),
);
mesh.setColorAt(0, new T.Color(1, 0, 0));
mesh.setColorAt(1, new T.Color(0, 1, 0));
const root = new T.Group(),
  scene = new T.Scene();
root.add(mesh);
scene.add(root);
root.position.set(0, 2, 0);
root.updateMatrixWorld();
assert.equal(projectedArea(mesh), 7);
const [{ data }] = sampleMesh(mesh, 0.1);
assert.deepEqual(data, sampleMesh(mesh, 0.1)[0].data);
assert.ok(data.length >= 700 * stride && data.length < 750 * stride);
for (let i = 0; i < data.length; i += stride) {
  const [x, y, z, r, nx, ny, nz, u, v, red, green, blue] = data.subarray(
    i,
    i + stride,
  );
  assert.ok(r > 0 && r < 0.13 && u >= 0 && u <= 1 && v >= 0 && v <= 1);
  assert.equal(blue, 0);
  if (x < 3) {
    assert.ok(Math.abs(z) < 0.01 && red > 0 && green === 0 && nz === 1);
    assert.ok(
      Math.abs(u - (x / 2 + 0.5)) < 1e-5 &&
        Math.abs(v - ((y - 2) / 3 + 0.5)) < 1e-5,
    );
  } else {
    assert.ok(Math.abs(x - 5) < 0.01 && red === 0 && green > 0 && nx > 0.99);
  }
}
const alpha = new T.Mesh(
  geo,
  new T.MeshStandardMaterial({ transparent: true }),
);
root.add(alpha);
assert.ok(!convertible(alpha));
const layer = createSurfelLayer();
let oldGeometry,
  disposed = false;
const count = layer.render(scene, root, () => {
  assert.equal(mesh.layers.mask, 2);
  assert.equal(alpha.layers.mask, 1);
  const disc = scene.getObjectByName("模型面元").children[0];
  assert(disc.geometry.isInstancedBufferGeometry);
  oldGeometry = disc.geometry;
  oldGeometry.addEventListener("dispose", () => {
    disposed = true;
  });
});
assert(count > 0);
assert.equal(mesh.layers.mask, 1);
assert.equal(scene.children.length, 1);
root.position.x = 1;
assert.throws(
  () =>
    layer.render(scene, root, () => {
      const disc = scene.getObjectByName("模型面元").children[0];
      assert.equal(oldGeometry, disc.geometry);
      assert.equal(disc.matrix.elements[12], 1);
      throw Error("probe");
    }),
  /probe/,
);
assert.equal(mesh.layers.mask, 1);
assert.equal(scene.children.length, 1);
mesh.visible = false;
assert.equal(
  layer.render(scene, root, () => {}),
  0,
);
assert.equal(mesh.visible, false);
assert(layer.prepareNative(root)(mesh)[0].data.length > 0);
root.remove(mesh);
assert.equal(
  layer.render(scene, root, () => {}),
  0,
);
assert(disposed);
const box = new T.Mesh(
  new T.BoxGeometry(),
  Array.from({ length: 6 }, () => new T.MeshStandardMaterial()),
);
assert.equal(sampleMesh(box, 0.1).length, 6);
layer.clear();
console.log(
  "PASS oriented surfels, instance transforms, UVs and colours, visibility, restore, caching, disposal and material groups",
);
