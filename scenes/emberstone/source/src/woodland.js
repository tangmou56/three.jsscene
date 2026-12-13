import * as T from "three";
import { buildTerrainAndCliffs } from "./forest/scene/terrain.js";
import { buildPropsAndCampfire } from "./forest/scene/props.js";
import { buildForestAndFoliage } from "./forest/scene/trees.js";
import {
  createMapData,
  fillDefaultMapData,
  createProceduralDioramaEngine,
} from "./forest/editor/mapEngine.js";
import { deserializeMapData } from "./map.js";
import { serializeMapData } from "./forest/editor/mapEngine.js";

export const defaultForest = () =>
  deserializeMapData(serializeMapData(fillDefaultMapData(createMapData())));
export function woodland() {
  const preset = new T.Group(),
    island = buildTerrainAndCliffs(),
    fire = buildPropsAndCampfire(),
    trees = buildForestAndFoliage();
  preset.add(island.group, fire.group, trees.group);
  for (const [color, intensity, r, h] of [
    [0xff9630, 14.5, 7.6, 0.85],
    [0xffbb54, 5.6, 13.5, 2.2],
  ]) {
    const l = new T.PointLight(color, intensity, r, 1.8);
    l.position.copy(fire.campfirePos);
    l.position.y += h;
    preset.add(l);
  }
  const editor = createProceduralDioramaEngine(),
    base = new T.Group();
  base.userData.outdoor = true;
  base.position.set(-0.25, 0, -0.25);
  base.add(editor.group);
  let data, wet;
  function rebuild(d, b, stoneCache) {
    data = {
      ...d,
      core: d.forest,
      allCore: d.core,
      stoneCache,
      pins: [],
      campfires: d.landmarks
        .filter((o) => o.kind === "campfire")
        .map((o) => ({ x: o.x / 2 + 0.25, z: o.z / 2 + 0.25, rot: o.rot })),
    };
    if (b)
      editor.rebuildRegion(data, base, {
        minGx: b[0],
        minGz: b[1],
        maxGx: b[2],
        maxGz: b[3],
      });
    else editor.rebuildAll(data, base);
  }
  function update(edit, t, dt, rain, wind, boost) {
    if (edit) {
      if (wet !== rain) {
        wet = rain;
        editor.setWetness(rain ? 1 : 0);
      }
      editor.updateAnimation(t, dt, boost, wind);
    } else {
      fire.updateCampfire(t, dt);
      trees.updateFoliage(t * (0.6 + wind * 0.4));
    }
  }
  function obstacles() {
    const points = [];
    base.updateMatrixWorld(true);
    base.traverse((o) => {
      if (!o.userData.blocks) return;
      const pos = new T.Vector3();
      const half = o.userData.blocks === "bench" ? 0.72 : 0;
      for (let x = -half; x <= half; x += 0.24) {
        pos.set(x, 0, 0).applyMatrix4(o.matrixWorld);
        points.push({
          kind: "woodland",
          x: Math.round(2 * pos.x),
          z: Math.round(2 * pos.z),
        });
      }
    });
    return points;
  }
  return {
    preset,
    base,
    rebuild,
    update,
    obstacles,
    count: editor.getChunkCount,
  };
}
