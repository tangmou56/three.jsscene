import * as T from "three";
import { key } from "./map.js";
import { colorTable, skies, tableSize } from "./post/valleyPass.js";
const token = location.hash.match(/^#godot=([a-f0-9]{48})$/)?.[1];
export const native = location.hostname === "127.0.0.1" && !!token;
function encodeFloats(data) {
  const bytes = new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
  if (bytes.toBase64) return bytes.toBase64();
  const parts = [];
  // 12 float32s per disc, so chunks can join without padding.
  for (let i = 0; i < bytes.length; i += 24576)
    parts.push(btoa(String.fromCharCode(...bytes.subarray(i, i + 24576))));
  return parts.join("");
}
export async function launch(root, field, surfelLayer) {
  const { start, enemies, chests, cells } = field;
  const meshes = [],
    lights = [],
    textures = [],
    images = new Map(),
    batches = new Map();
  const matrix = new T.Matrix4(),
    color = new T.Color();
  if (field.visual.valley) {
    // Pack the same RGB lookup cube into rows for Godot's canvas filter.
    const sheet = document.createElement("canvas");
    sheet.width = tableSize * tableSize;
    sheet.height = tableSize;
    const pixels = new ImageData(
      new Uint8ClampedArray(colorTable().buffer),
      sheet.width,
      sheet.height,
    );
    sheet.getContext("2d").putImageData(pixels, 0, 0);
    field.visual.valleyLut = texture({ image: sheet });
    field.visual.sky = skies[field.visual.time];
  }
  function texture(map) {
    if (!map?.image?.toDataURL) return -1;
    if (!images.has(map)) {
      images.set(map, textures.length);
      textures.push(map.image.toDataURL("image/png").split(",")[1]);
    }
    return images.get(map);
  }
  const xyz = (v) => v.toArray().map((n) => +n.toFixed(5));
  root.updateMatrixWorld(true);
  const sampled = surfelLayer?.prepareNative(root);
  const discs = new Map();
  root.traverse((o) => {
    if (o.isPointLight) {
      lights.push([
        ...xyz(o.getWorldPosition(new T.Vector3())),
        ...xyz(o.color),
        o.userData.base ?? o.intensity,
        o.distance,
      ]);
      return;
    }
    if (!o.isMesh || (o.material.transparent && o.material.opacity === 0.91))
      return;
    let f = null,
      outdoor = false;
    for (let p = o; p; p = p.parent) if (p.userData.outdoor) outdoor = true;
    for (let p = o; p; p = p.parent)
      if (p.userData.facing) f = p.userData.facing;
    const parts = sampled?.(o);
    if (parts?.length) {
      for (const { data, material } of parts) {
        const id = material.id + "/" + f;
        if (!discs.has(id))
          discs.set(id, {
            f,
            map: texture(material.map),
            tint: xyz(material.color),
            cut: material.alphaTest,
            roughness: material.roughness,
            emission: xyz(
              material.emissive
                .clone()
                .multiplyScalar(material.emissiveIntensity),
            ),
            chunks: [],
          });
        discs.get(id).chunks.push(encodeFloats(data));
      }
      return;
    }
    const material = Array.isArray(o.material) ? o.material[0] : o.material;
    const id =
      key(o.geometry.id, material.id) +
      "/" +
      f +
      "/" +
      outdoor +
      "/" +
      (o.userData.motion || "");
    let group = batches.get(id);
    if (!group) {
      const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry;
      const attr = (name) =>
        Array.from(g.attributes[name]?.array || [], (n) => +n.toFixed(5));
      group = {
        f,
        outdoor,
        motion: o.userData.motion || "",
        p: attr("position"),
        n: attr("normal"),
        uv: attr("uv"),
        c: attr("color"),
        map: texture(material.map),
        fire: !!material.isMeshBasicMaterial,
        mask: !!material.alphaTest || !!(material.transparent && material.map),
        twoSided: material.side === T.DoubleSide,
        instances: [],
      };
      meshes.push(group);
      batches.set(id, group);
      if (g !== o.geometry) g.dispose();
    }
    for (let i = 0; i < (o.isInstancedMesh ? o.count : 1); i++) {
      if (o.isInstancedMesh) {
        o.getMatrixAt(i, matrix);
        matrix.premultiply(o.matrixWorld);
      } else matrix.copy(o.matrixWorld);
      if (o.instanceColor) o.getColorAt(i, color);
      else color.setScalar(1);
      color.multiply(material.color);
      const m = xyz(matrix);
      group.instances.push([
        ...m.slice(0, 3),
        ...m.slice(4, 7),
        ...m.slice(8, 11),
        ...m.slice(12, 15),
        ...xyz(color),
      ]);
    }
  });
  const response = await fetch("/play", {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Ember": token },
    body: JSON.stringify({
      actorScale: field.actorScale,
      forest: field.forest,
      visual: field.visual,
      start,
      enemies,
      chests,
      cells,
      meshes,
      discs: Array.from(discs.values(), ({ chunks, ...g }) => ({
        ...g,
        data: chunks.join(""),
      })),
      lights,
      textures,
    }),
  });
  if (!response.ok) throw new Error(await response.text());
}
