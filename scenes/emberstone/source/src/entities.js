import * as T from "three";
import { M, obj as B, group, batch } from "./materials/pixelTextures.js";
import { banner } from "./scene/props.js";
import { pillar } from "./scene/terrain.js";
export function entity(p, g) {
  let a = group(g, p.x * 0.5, 0, p.z * 0.5, 0.45);
  let metal = 0xc09043,
    wood = 0xa26a3e;
  if (p.kind === "chest") {
    B(a, 0, 0.35, 0, 1.24, 0.63, 0.75, wood, M.wood);
    B(a, 0, 0.72, 0, 1.26, 0.31, 0.79, wood, M.wood);
    for (let x of [-0.46, 0.46])
      B(a, x, 0.48, 0, 0.109, 0.88, 0.815, metal, M.metal);
    B(a, 0, 0.6, 0.415, 0.23, 0.27, 0.088, metal, M.metal);
  } else if (p.kind === "waypoint") {
    pillar(a, 0, 0, 1.24, 0.65);
  } else {
    B(a, 0, 0.82, 0, 0.1, 1.66, 0.1, wood, M.wood);
    if (p.kind === "enemy") {
      let b = group(a, 0, 1.56, 0);
      b.scale.setScalar(0.44);
      banner(b, 0, 0, 0.069);
    }
    if (p.kind === "signpost")
      for (let y of [0.86, 1.26])
        B(a, 0, y, 0.079, 1.35, 0.34, 0.1, wood, M.wood);
    if (p.kind === "npc") {
      B(a, 0, 1, 0, 0.4, 0.56, 0.4, 0xffffff, M.fire, "rock");
      for (let y of [0.71, 1.29])
        B(a, 0, y, 0, 0.51, 0.15, 0.51, metal, M.metal, "cyl");
    }
  }
  let gem = new T.Mesh(
    new T.OctahedronGeometry(0.117),
    new T.MeshBasicMaterial({
      color: p.kind === "enemy" ? 0xff5121 : 0xffce71,
    }),
  );
  gem.position.y = 1.96;
  gem.scale.y = 1.57;
  gem.userData.pin = true;
  a.add(gem);
  return gem;
}

