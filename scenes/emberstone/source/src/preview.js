import * as T from "three";
import { group, batch, fade } from "./materials/pixelTextures.js";
import { landmark } from "./chunks.js";

// The preview lives outside the exported root. Cache one unlit mesh per type.
export function preview(scene) {
  const cache = new Map(),
    base = group(scene);
  let current, lastState;
  const palette = { ok: 0x83ffcf, invalid: 0xff6145, replace: 0xffbd62 };
  const marker = new T.MeshBasicMaterial({
    transparent: true,
    depthTest: false,
    depthWrite: false,
    opacity: 0.9,
    side: T.DoubleSide,
  });
  const arrow = new T.Mesh(
    new T.BufferGeometry().setAttribute(
      "position",
      new T.Float32BufferAttribute([-0.17, 0, 0, 0.17, 0, 0, 0, 0, 0.25], 3),
    ),
    marker,
  );
  arrow.renderOrder = 17;
  base.add(arrow);
  function make(kind) {
    const g = group(base);
    landmark(g, { kind, x: 0, z: 0, rot: 0 });
    batch(g);
    let omit = [];
    g.traverse((o) => {
      if (o.isSprite || o.isLight || o.material?.map === fade) {
        omit.push(o);
        return;
      }
      if (!o.isMesh) return;
      o.castShadow = o.receiveShadow = false;
      const m = o.material;
      o.material = new T.MeshBasicMaterial({
        map: m.map,
        alphaTest: m.alphaTest,
        side: m.side,
        opacity: 0.63,
        transparent: true,
        depthWrite: true,
      });
      o.renderOrder = 6;
      // Lift the dark stone and iron for a readable, translucent silhouette.
      if (o.instanceColor)
        for (let i = 0; i < o.count; i++) {
          const c = new T.Color();
          o.getColorAt(i, c);
          o.setColorAt(i, c.multiplyScalar(1.75).addScalar(0.27));
        }
    });
    for (let o of omit) {
      o.removeFromParent();
      if (o.isSprite) o.material.dispose();
      if (o.isInstancedMesh) o.dispose();
    }
    return g;
  }
  function select(kind) {
    base.visible = false;
    if (current) current.visible = false;
    current = null;
    lastState = null;
    if (!kind) return;
    if (!cache.has(kind)) cache.set(kind, make(kind));
    current = cache.get(kind);
    current.visible = true;
    arrow.position.set(
      0,
      0.1,
      { arch: 1.04, portal: 1.73, altar: 1.41, wall: 0.54, banner: 0.64 }[
        kind
      ] || 0.61,
    );
  }
  function show(x, z, rot, state) {
    if (!current) return;
    base.visible = true;
    base.position.set(x / 2, 0.025, z / 2);
    base.rotation.y = (rot * Math.PI) / 2;
    if (lastState === state) return;
    lastState = state;
    marker.color.setHex(palette[state]);
    current.traverse((o) => {
      if (o.isMesh) o.material.color.copy(marker.color);
    });
  }
  return { base, marker, select, show };
}
