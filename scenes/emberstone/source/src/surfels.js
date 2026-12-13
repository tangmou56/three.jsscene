import * as T from "three";

// World-space center, radius, oriented normal, source UV and linear RGB.
// The same stream drives WebGL instancing and the native MultiMesh.
export const stride = 12;
const axes = ["x", "y", "z"];
// Opt-in for horizontal, grid-aligned slabs. Keep rendering hints out of GLB extras.
const paving = new WeakMap();
export function registerPaving(material, { pitch, span = 2 }) {
  if (!(
    Number.isFinite(pitch) &&
    pitch > 0 &&
    Number.isInteger(span) &&
    span >= 0
  ))
    throw new RangeError("Invalid paving pitch or span");
  paving.set(material, { pitch, span });
}

// Use instance centers, never batch indices. Both integer and half-cell
// origins work across negative coordinates and independently rebuilt chunks.
function internalJoint(center, normal, { pitch, span }) {
  if (span === 0) return true; // Continuous paving, no visible joints.
  const index = Math.floor(center / pitch + 1e-5);
  return (index + Number(normal > 0)) % span !== 0;
}
const isSurface = (m) =>
  m?.isMeshStandardMaterial && !m.transparent && m.depthWrite;
export function convertible(o) {
  return (
    o.isMesh &&
    !o.isSkinnedMesh &&
    !o.userData.motion &&
    !o.morphTargetInfluences &&
    o.name !== "血迹" &&
    o.geometry.attributes.position &&
    (Array.isArray(o.material)
      ? o.material.every(isSurface)
      : isSurface(o.material))
  );
}

function parts(mesh) {
  if (!Array.isArray(mesh.material))
    return [{ start: 0, count: Infinity, materialIndex: 0 }];
  return mesh.geometry.groups;
}

// Triangles are measured after the instance transform, including nonuniform scale.
function triangles(mesh, visit) {
  const geo = mesh.geometry,
    { position } = geo.attributes,
    index = geo.index;
  const mat = new T.Matrix4(),
    normals = new T.Matrix3(),
    tint = new T.Color();
  const a = new T.Vector3(),
    b = new T.Vector3(),
    c = new T.Vector3(),
    cross = new T.Vector3();
  const groups = parts(mesh);
  if (!geo.boundingSphere) geo.computeBoundingSphere();
  const end = Math.min(
    index?.count ?? position.count,
    geo.drawRange.start + geo.drawRange.count,
  );
  const instances = mesh.isInstancedMesh ? mesh.count : 1;
  for (let i = 0; i < instances; i++) {
    if (mesh.isInstancedMesh) {
      mesh.getMatrixAt(i, mat);
      mat.premultiply(mesh.matrixWorld);
      if (mesh.instanceColor) mesh.getColorAt(i, tint);
    } else mat.copy(mesh.matrixWorld);
    normals.getNormalMatrix(mat);
    const size = geo.boundingSphere.radius * mat.getMaxScaleOnAxis();
    for (const group of groups) {
      const stop = Math.min(end, group.start + group.count);
      for (
        let j = Math.max(geo.drawRange.start, group.start);
        j + 2 < stop;
        j += 3
      ) {
        const ia = index ? index.getX(j) : j;
        const ib = index ? index.getX(j + 1) : j + 1;
        const ic = index ? index.getX(j + 2) : j + 2;
        a.fromBufferAttribute(position, ia).applyMatrix4(mat);
        b.fromBufferAttribute(position, ib).applyMatrix4(mat).sub(a);
        c.fromBufferAttribute(position, ic).applyMatrix4(mat).sub(a);
        cross.crossVectors(b, c);
        if (cross.lengthSq() < 1e-18) continue;
        visit(
          a,
          b,
          c,
          cross,
          ia,
          ib,
          ic,
          normals,
          tint,
          group.materialIndex,
          size,
          mat,
        );
      }
    }
  }
}

export function projectedArea(mesh) {
  let area = 0;
  triangles(mesh, (a, b, c, n) => {
    area += Math.max(Math.abs(n.x), Math.abs(n.y), Math.abs(n.z)) * 0.5;
  });
  return area;
}

class Samples {
  constructor() {
    this.data = new Float32Array(64 * stride);
    this.length = 0;
  }
  append(p, radius, n, uv, color) {
    if (this.length === this.data.length) {
      const next = new Float32Array(this.length * 2);
      next.set(this.data);
      this.data = next;
    }
    const i = this.length;
    p.toArray(this.data, i);
    this.data[i + 3] = radius;
    n.toArray(this.data, i + 4);
    uv.toArray(this.data, i + 7);
    color.toArray(this.data, i + 9);
    this.length += stride;
  }
}

export function sampleMesh(mesh, step) {
  const { normal, uv, color } = mesh.geometry.attributes,
    batches = new Map();
  const p = new T.Vector3(),
    n = new T.Vector3(),
    st = new T.Vector2(),
    rgb = new T.Color();
  const na = new T.Vector3(),
    nb = new T.Vector3(),
    nc = new T.Vector3();
  let seed = 73471;
  const random = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  triangles(
    mesh,
    (a, b, c, face, ia, ib, ic, normalMatrix, tint, slot, size, matrix) => {
      const material = Array.isArray(mesh.material)
        ? mesh.material[slot]
        : mesh.material;
      let samples = batches.get(material);
      if (!samples) batches.set(material, (samples = new Samples()));
      // Rasterize on the most face-on coordinate plane. A shared lattice avoids
      // over-sampling bevels and keeps coplanar triangle diagonals invisible.
      const ax = Math.abs(face.x),
        ay = Math.abs(face.y),
        az = Math.abs(face.z);
      const k = ax >= ay && ax >= az ? 0 : ay >= az ? 1 : 2;
      const u = axes[(k + 1) % 3],
        v = axes[(k + 2) % 3];
      const inv = 1 / face[axes[k]];
      const stretch = face.length() * Math.abs(inv);
      // Candle stubs and small stones need finer coverage than a whole wall.
      const h = Math.min(step, Math.max(step * 0.3, size * 0.55));
      const profile = paving.get(material);
      const soften =
        profile &&
        profile.span !== 1 &&
        k !== 1 &&
        internalJoint(matrix.elements[k + 12], face[axes[k]], profile);
      let top, halfHeight;
      if (soften) {
        if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
        const { min, max } = mesh.geometry.boundingBox;
        const scale = matrix.elements[5];
        top = matrix.elements[13] + (scale > 0 ? max.y : min.y) * scale;
        halfHeight = Math.abs(scale) * (max.y - min.y) * 0.5;
      }
      const x0 = Math.ceil(Math.min(a[u], a[u] + b[u], a[u] + c[u]) / h - 0.5);
      const x1 = Math.floor(Math.max(a[u], a[u] + b[u], a[u] + c[u]) / h - 0.5);
      const y0 = Math.ceil(Math.min(a[v], a[v] + b[v], a[v] + c[v]) / h - 0.5);
      const y1 = Math.floor(Math.max(a[v], a[v] + b[v], a[v] + c[v]) / h - 0.5);
      if (x0 > x1 || y0 > y1) return;
      const smooth = normal && !material.flatShading;
      if (smooth) {
        na.fromBufferAttribute(normal, ia);
        nb.fromBufferAttribute(normal, ib);
        nc.fromBufferAttribute(normal, ic);
      }
      for (let y = y0; y <= y1; y++)
        for (let x = x0; x <= x1; x++) {
          const dx = (x + 0.5) * h - a[u],
            dy = (y + 0.5) * h - a[v];
          const wb = (dx * c[v] - dy * c[u]) * inv,
            wc = (dy * b[u] - dx * b[v]) * inv;
          const wa = 1 - wb - wc;
          if (Math.min(wa, wb, wc) < -1e-6) continue;
          p.copy(a).addScaledVector(b, wb).addScaledVector(c, wc);
          if (smooth)
            n.copy(na)
              .multiplyScalar(wa)
              .addScaledVector(nb, wb)
              .addScaledVector(nc, wc)
              .applyNormalMatrix(normalMatrix);
          // Some grass cards use upward lighting normals on vertical geometry.
          // Keep their splats attached to the actual card instead.
          if (!smooth || Math.abs(n.dot(face)) < 0.45 * face.length())
            n.copy(face).normalize();
          if (uv)
            st.set(
              wa * uv.getX(ia) + wb * uv.getX(ib) + wc * uv.getX(ic),
              wa * uv.getY(ia) + wb * uv.getY(ib) + wc * uv.getY(ic),
            );
          rgb.copy(tint);
          if (color && material.vertexColors) {
            rgb.r *=
              wa * color.getX(ia) + wb * color.getX(ib) + wc * color.getX(ic);
            rgb.g *=
              wa * color.getY(ia) + wb * color.getY(ib) + wc * color.getY(ic);
            rgb.b *=
              wa * color.getZ(ia) + wb * color.getZ(ib) + wc * color.getZ(ic);
          }
          // Small, repeatable pigment and relief variations, fixed to the model.
          rgb.multiplyScalar(0.84 + 0.32 * random());
          p.addScaledVector(n, (random() - 0.5) * 0.115 * h);
          let radius = h * (0.94 + 0.14 * random() + 0.44 * (stretch - 1));
          // Side discs extend above the slab and draw a dark grid. Recess
          // internal joints so the top samples cover them.
          if (soften) {
            radius = Math.min(radius, halfHeight);
            p.y = Math.min(p.y, top - radius - h * 0.08);
          } else if (profile?.span === 0 && k === 1 && face.y > 0) {
            // Bridge chipped corners and remove the shading of rounded edges.
            n.set(0, 1, 0);
            radius = Math.max(radius, h * 1.22);
          }
          samples.append(p, radius, n, st, rgb);
        }
    },
  );
  return [...batches]
    .filter(([, s]) => s.length)
    .map(([material, s]) => ({
      material,
      data: s.data.slice(0, s.length),
    }));
}

function patchDisc(shader) {
  shader.vertexShader =
    `
    attribute vec4 centerRadius;
    varying vec2 vDisc;
  ` +
    shader.vertexShader.replace(
      "#include <begin_vertex>",
      `
    vDisc = position.xy;
    vec3 axis = normalize(normal);
    vec3 ref = abs(axis.y)<.97 ? vec3(0.,1.,0.) : vec3(1.,0.,0.);
    vec3 tangent = normalize(cross(ref,axis));
    vec3 offset = tangent*position.x + cross(axis,tangent)*position.y;
    // Keep a narrow footprint at grazing angles rather than going edge-on.
    vec3 eye = vec3(modelViewMatrix[0].z,modelViewMatrix[1].z,modelViewMatrix[2].z);
    float ndv = dot(axis,eye);
    vec3 toEye = eye * (ndv<0. ? -1. : 1.);
    offset -= axis * dot(offset,toEye) * .48 * (1.-smoothstep(.0,.48,abs(ndv)));
    vec3 transformed = centerRadius.xyz + offset * centerRadius.w;
  `,
    );
  shader.fragmentShader =
    "varying vec2 vDisc;\n" +
    shader.fragmentShader.replace(
      "void main() {",
      "void main() {\n if(dot(vDisc,vDisc)>1.) discard;",
    );
}

function discGeometry(data) {
  const geo = new T.InstancedBufferGeometry();
  geo.setAttribute(
    "position",
    new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3),
  );
  geo.setIndex([0, 1, 2, 0, 2, 3]);
  const buffer = new T.InstancedInterleavedBuffer(data, stride);
  for (const [name, size, offset] of [
    ["centerRadius", 4, 0],
    ["normal", 3, 4],
    ["uv", 2, 7],
    ["color", 3, 9],
  ]) {
    geo.setAttribute(
      name,
      new T.InterleavedBufferAttribute(buffer, size, offset),
    );
  }
  geo.instanceCount = data.length / stride;
  const bounds = new T.Box3();
  const p = new T.Vector3();
  let r = 0;
  for (let i = 0; i < data.length; i += stride) {
    bounds.expandByPoint(p.fromArray(data, i));
    r = Math.max(r, data[i + 3]);
  }
  geo.boundingSphere = bounds
    .expandByScalar(1.2 * r)
    .getBoundingSphere(new T.Sphere());
  return geo;
}

export function createSurfelLayer() {
  const group = new T.Group(),
    cache = new Map(),
    materials = new Map();
  group.name = "模型面元";
  let spacing = 0;
  function release(entry) {
    for (const part of entry.parts) {
      group.remove(part);
      part.geometry.dispose();
    }
    entry.parts = [];
    entry.empty = false;
  }
  function clear() {
    cache.forEach(release);
    cache.clear();
    materials.forEach((m) => m.dispose());
    materials.clear();
    spacing = 0;
  }
  function update(root) {
    root.updateWorldMatrix(true, true);
    const active = new Set(),
      used = new Set();
    let area = 0;
    root.traverse((o) => {
      if (!convertible(o)) return;
      active.add(o);
      if (!cache.has(o))
        cache.set(o, {
          area: projectedArea(o),
          parts: [],
          base: new T.Matrix4(),
        });
      area += cache.get(o).area;
    });
    for (const [o, entry] of cache)
      if (!active.has(o)) {
        release(entry);
        cache.delete(o);
      }
    // Hysteresis avoids re-sampling the whole scene on each brush stroke.
    if (
      !spacing ||
      area / spacing ** 2 > 530000 ||
      (spacing > 0.077 && area / spacing ** 2 < 265000)
    ) {
      const next = Math.max(0.077, Math.sqrt(area / 435000));
      if (spacing !== next) {
        cache.forEach(release);
        spacing = next;
      }
    }
    let count = 0;
    for (const [o, entry] of cache) {
      if (!entry.parts.length && !entry.empty) {
        entry.base.copy(o.matrixWorld).invert();
        for (const { material, data } of sampleMesh(o, spacing)) {
          let paint = materials.get(material);
          if (!paint) {
            paint = material.clone();
            paint.vertexColors = true;
            paint.flatShading = false;
            paint.onBeforeCompile = patchDisc;
            materials.set(material, paint);
          }
          const part = new T.Mesh(discGeometry(data), paint);
          part.matrixAutoUpdate = false;
          part.receiveShadow = o.receiveShadow;
          entry.parts.push(part);
          group.add(part);
        }
        entry.empty = !entry.parts.length;
      }
      let visible = true;
      for (let node = o; node; node = node.parent)
        if (!node.visible) {
          visible = false;
          break;
        }
      for (const part of entry.parts) {
        part.visible = visible;
        part.matrix.multiplyMatrices(o.matrixWorld, entry.base);
        part.matrixWorldNeedsUpdate = true;
        used.add(part.material);
        if (visible) count += part.geometry.instanceCount;
      }
    }
    for (const [source, paint] of materials) {
      if (!used.has(paint)) {
        paint.dispose();
        materials.delete(source);
      } else {
        paint.roughness = source.roughness;
        paint.emissiveIntensity = source.emissiveIntensity;
        paint.color.copy(source.color);
      }
    }
    return count;
  }
  // Substitute only during the render. Editing, game logic and GLB export
  // always see the authored scene graph, even if rendering throws.
  function render(scene, root, draw) {
    const count = update(root);
    const hidden = [];
    try {
      for (const [o, entry] of cache)
        if (o.visible && entry.parts.length) {
          hidden.push([o, o.layers.mask]);
          o.layers.set(1);
        }
      scene.add(group);
      draw();
    } finally {
      group.removeFromParent();
      for (const [o, mask] of hidden) o.layers.mask = mask;
    }
    return count;
  }
  function prepareNative(root) {
    update(root);
    return (o) =>
      cache.get(o)?.parts.map((part) => ({
        data: part.geometry.attributes.centerRadius.data.array,
        material: part.material,
      }));
  }
  return { render, clear, prepareNative };
}
