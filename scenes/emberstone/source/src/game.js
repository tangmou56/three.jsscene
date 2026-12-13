import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { clone } from "three/addons/utils/SkeletonUtils.js";
import data from "./game-data.js";
import { batch } from "./materials/pixelTextures.js";
import { entity } from "./entities.js";
import { key } from "./map.js";
const { player: P, combo: C, dagger: W, monster: M } = data;
const $ = (id) => document.getElementById(id);
const vec = (x, z) => new T.Vector3(x, 0, z);
const loader = new GLTFLoader();
let resources;
export async function loadActors() {
  if (!resources)
    resources = Promise.all(
      data.assets.map((s) =>
        loader.parseAsync(
          Uint8Array.from(atob(s), (c) => c.charCodeAt(0)).buffer,
          "",
        ),
      ),
    ).catch((e) => {
      resources = null;
      throw e;
    });
  return resources;
}

function character(asset, where, ratio, hero = false) {
  const node = new T.Group(),
    model = clone(asset.scene);
  node.add(model);
  node.position.copy(vec(...where));
  model.updateMatrixWorld(true);
  const box = new T.Box3().setFromObject(model, true);
  const scale = (ratio * (hero ? 1.52 : 1.43)) / (box.max.y - box.min.y);
  model.scale.multiplyScalar(scale);
  model.position.y -= box.min.y * scale;
  model.traverse((o) => {
    if (!o.isMesh) return;
    o.frustumCulled = false;
    o.castShadow = true;
    if (o.material.map) {
      o.material.emissiveMap = o.material.map;
      o.material.emissive.setScalar(hero ? 0.62 : 0.18);
    }
  });
  const mixer = new T.AnimationMixer(model);
  let prev;
  const actions = Object.fromEntries(
    asset.animations.map((c) => [c.name, mixer.clipAction(c)]),
  );
  function play(name, duration) {
    const a = actions[name];
    if (!a || (a === prev && !duration)) return;
    a.reset().setLoop(
      duration ? T.LoopOnce : T.LoopRepeat,
      duration ? 1 : Infinity,
    );
    a.clampWhenFinished = !!duration;
    a.timeScale = duration ? a.getClip().duration / duration : 1;
    if (prev && prev !== a) {
      prev.fadeOut(0.095);
      a.fadeIn(0.095);
    }
    prev = a;
    a.play();
  }
  function attach(asset, hand, length) {
    const tool = asset.scene.clone();
    const size = new T.Box3().setFromObject(tool).getSize(new T.Vector3());
    model.traverse((o) => {
      if (!o.name.endsWith(hand)) return;
      const s = o.getWorldScale(new T.Vector3()).x;
      tool.scale.multiplyScalar(
        length / (Math.max(size.x, size.y, size.z) * s),
      );
      tool.position.set(0, 8, 0);
      tool.rotation.z = Math.PI / 2;
      o.add(tool);
    });
    return tool;
  }
  play(hero ? "idle" : "BL_Idle");
  return {
    node,
    model,
    mixer,
    play,
    attach,
    pos: node.position,
    hp: hero ? P.base_life : M.hp,
    cool: 0,
    hit: 0,
  };
}
export function session({ scene, cam, target, canvas, field, assets, exit }) {
  const ratio = field.actorScale;
  const root = new T.Group(),
    hero = character(assets[0], field.start, ratio, true);
  hero.attach(assets[2], "RightHand", 0.52 * ratio);
  const shield = hero.attach(assets[3], "LeftHand", 0.69 * ratio);
  shield.visible = false;
  // Show a gold silhouette only where scenery lies in front of the character.
  const outline = new T.MeshBasicMaterial({
    color: 0xffcc78,
    transparent: true,
    opacity: 0.45,
    depthWrite: false,
    depthFunc: T.GreaterDepth,
  });
  outline.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader.replace(
      "#include <project_vertex>",
      "#include <project_vertex>\n gl_Position.z -= 0.0035 * gl_Position.w;",
    );
  };
  for (const mesh of hero.model.getObjectsByProperty("isSkinnedMesh", true)) {
    const ghost = mesh.clone(false);
    ghost.name = "occlusion_" + mesh.name;
    ghost.skeleton = mesh.skeleton;
    ghost.material = outline;
    ghost.castShadow = false;
    ghost.renderOrder = 4;
    mesh.parent.add(ghost);
  }
  const light = new T.PointLight(0xffddb1, 4.1, 4.5, 1.5);
  light.position.set(0, 2 * ratio, 0.5);
  const marker = new T.Mesh(
    new T.RingGeometry(0.41 * ratio, 0.437 * ratio, 48),
    new T.MeshBasicMaterial({
      color: 0xffc373,
      transparent: true,
      opacity: 0.87,
      side: T.DoubleSide,
    }),
  );
  marker.rotation.x = -Math.PI / 2;
  marker.position.y = 0.038;
  hero.node.add(marker, light);
  root.add(hero.node);
  scene.add(root);
  const monsters = field.enemies.map((p) => {
    const m = character(assets[1], p, ratio);
    root.add(m.node);
    m.bar = document.createElement("div");
    m.bar.className = "foe";
    $("markers").append(m.bar);
    return m;
  });
  const chests = field.chests.map(([x, z]) => {
    const obj = new T.Group();
    root.add(obj);
    const gem = entity({ kind: "chest", x: x * 2, z: z * 2 }, obj);
    batch(obj);
    gem.position.y = 1.25;
    return { obj, gem, pos: vec(x, z) };
  });
  const ac = new AbortController();
  const listen = (el, name, fn) =>
    el.addEventListener(name, fn, { signal: ac.signal });
  const keys = new Set(),
    cursor = new T.Vector2(0, -0.3),
    ray = new T.Raycaster(),
    floor = new T.Plane(new T.Vector3(0, 1, 0), 0);
  const [ox, oy, oz] = field.visual.offset,
    orbit = Math.hypot(ox, oz);
  let yaw = Math.atan2(ox, oz),
    goal = yaw,
    zoom = 1,
    running = true,
    locked = false,
    attack = false,
    guard = false,
    drag = false;
  let stamina = P.max_stamina_base,
    mana = P.base_mana,
    pots = 3,
    blue = 2,
    rest = 0,
    combo = 0,
    chain = 0,
    spell = 0;
  let action = null,
    dodge = 0,
    queue = 0,
    roll = false,
    cast = false,
    toast = 0,
    time = 0,
    nav,
    cell,
    remaining = monsters.length;
  const aim = vec(1, 1).normalize(),
    move = vec(0, 0);
  const say = (s, t = 2) => {
    $("notice").textContent = s;
    toast = t;
  };
  function clear() {
    keys.clear();
    attack = guard = drag = cast = roll = false;
    queue = 0;
  }
  function updatePointer(e) {
    const rect = canvas.getBoundingClientRect();
    cursor.set(
      (2 * (e.clientX - rect.left)) / rect.width - 1,
      1 - (2 * (e.clientY - rect.top)) / rect.height,
    );
  }
  listen(canvas, "pointerdown", (e) => {
    updatePointer(e);
    canvas.setPointerCapture(e.pointerId);
    if (e.button === 0) {
      attack = true;
      queue = 0.25;
    }
    if (e.button === 1) {
      drag = true;
      e.preventDefault();
    }
    if (e.button === 2) {
      guard = true;
      if (!shield.visible) say("需要盾牌才能格挡，靠近宝箱可拾取装备");
    }
  });
  listen(canvas, "pointermove", (e) => {
    updatePointer(e);
    if (drag) goal -= e.movementX * 0.009;
  });
  listen(window, "pointerup", (e) => {
    if (!e.button) attack = false;
    if (e.button === 2) guard = false;
    if (e.button === 1) drag = false;
  });
  listen(window, "blur", clear);
  listen(canvas, "pointercancel", clear);
  listen(canvas, "wheel", (e) => {
    zoom = T.MathUtils.clamp(zoom * Math.exp(-e.deltaY * 0.001), 0.35, 4);
  });
  listen(window, "keydown", (e) => {
    const k = e.key.toLowerCase();
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    if (k === "escape") return exit();
    if (k === " " || k.startsWith("arrow")) e.preventDefault();
    if (e.repeat) return;
    keys.add(k);
    if (k === "r" && (!hero.hp || (!remaining && monsters.length)))
      return exit(true);
    if (!hero.hp) return;
    if (k === "r") running = !running;
    if (k === "q" || k === "e") goal += ((k === "q" ? -1 : 1) * Math.PI) / 4;
    if (k === " ") roll = true;
    if (k === "1") queue = 0.3;
    if (k === "f" || k === "2") cast = true;
    if (k === "7" && pots && hero.hp < P.base_life) {
      pots--;
      hero.hp = Math.min(P.base_life, hero.hp + 24);
      say("使用治疗药水");
    }
    if (k === "8" && blue && mana < P.base_mana) {
      blue--;
      mana = Math.min(P.base_mana, mana + 16);
      say("使用法力药水");
    }
  });
  listen(window, "keyup", (e) => keys.delete(e.key.toLowerCase()));
  const spend = (n) => {
    stamina = Math.max(0, stamina - n);
    rest = P.stamina_regen_delay;
    if (!stamina) locked = true;
  };
  function slide(p, v, amount) {
    const n = Math.ceil(amount / 0.09);
    for (let i = 0; i < n; i++) {
      const x = p.x + (v.x * amount) / n,
        z = p.z + (v.z * amount) / n;
      if (field.contains(x, p.z)) p.x = x;
      if (field.contains(p.x, z)) p.z = z;
    }
  }
  function visible(a, b, r = 0.03) {
    const n = Math.ceil(a.distanceTo(b) / 0.14);
    for (let i = 1; i < n; i++)
      if (
        !field.contains(
          a.x + ((b.x - a.x) * i) / n,
          a.z + ((b.z - a.z) * i) / n,
          r,
        )
      )
        return false;
    return true;
  }
  const face = (m, v) => (m.node.rotation.y = Math.atan2(v.x, v.z));
  function camera(dt) {
    target.lerp(hero.pos.clone().setY(0.69 * ratio), 1 - Math.exp(-14 * dt));
    cam.position
      .set(Math.sin(yaw) * orbit, oy, Math.cos(yaw) * orbit)
      .add(target);
    cam.zoom = (zoom * 2 * cam.top) / field.visual.span;
    cam.updateProjectionMatrix();
    cam.lookAt(target);
    cam.updateMatrixWorld();
  }
  function project(el, pos, h) {
    const v = pos.clone().setY(h).project(cam);
    el.style.left = 50 + v.x * 50 + "%";
    el.style.top = 50 - v.y * 50 + "%";
  }
  function hit(m, n) {
    m.hp = Math.max(0, m.hp - n);
    const fx = document.createElement("b");
    fx.textContent = "−" + n;
    fx.className = m === hero ? "hurt" : "damage";
    $("markers").append(fx);
    project(fx, m.pos, 1.7 * ratio);
    setTimeout(() => fx.remove(), 740);
    if (m !== hero) m.alert = true;
    if (m.hp) return;
    m.play(m === hero ? "death" : "BL_Death", 1.03);
    if (m === hero) {
      action = null;
      clear();
      say("流浪者倒下了　·　R 重新挑战", Infinity);
      return;
    }
    remaining--;
    m.bar.hidden = true;
    if (!remaining) say("地牢已清空　·　R 再次挑战　　Esc 返回", Infinity);
  }
  function strike(magic) {
    for (const m of monsters) {
      const dir = m.pos.clone().sub(hero.pos),
        range = dir.length();
      if (!m.hp || range > (magic ? 6 : 1.65) || !visible(hero.pos, m.pos))
        continue;
      if (range > 0.48 && dir.normalize().dot(aim) < (magic ? 0.68 : 0.07))
        continue;
      hit(
        m,
        magic
          ? 14
          : Math.round(
              T.MathUtils.randInt(W.min_dmg, W.max_dmg) *
                (action.last ? C.dmg_mult_finisher : 1),
            ),
      );
    }
  }
  function control(dt) {
    const down = (a, b) => Number(keys.has(a) || keys.has(b));
    move
      .set(
        down("d", "arrowright") - down("a", "arrowleft"),
        0,
        down("s", "arrowdown") - down("w", "arrowup"),
      )
      .normalize()
      .applyAxisAngle(T.Object3D.DEFAULT_UP, yaw);
    const moving = move.lengthSq() > 0.01;
    const point = vec(0, 0);
    ray.setFromCamera(cursor, cam);
    ray.ray.intersectPlane(floor, point);
    const dir = point.sub(hero.pos).normalize();
    // Select the closest projected enemy when aiming at its body.
    let best = 48;
    for (const m of monsters)
      if (m.hp) {
        const p = m.pos
          .clone()
          .setY(0.74 * ratio)
          .project(cam);
        const delta = Math.hypot(
          ((p.x - cursor.x) * canvas.clientWidth) / 2,
          ((p.y - cursor.y) * canvas.clientHeight) / 2,
        );
        if (delta < best) {
          best = delta;
          dir.copy(m.pos).sub(hero.pos).normalize();
        }
      }
    dodge -= dt;
    rest -= dt;
    chain -= dt;
    spell -= dt;
    mana = Math.min(
      P.base_mana,
      mana + (dt * P.base_mana) / P.mana_regen_divisor,
    );
    if (locked && stamina >= P.max_stamina_base * P.run_exhausted_resume_ratio)
      locked = false;
    if (roll && dodge <= 0 && stamina >= P.roll_stamina_cost) {
      action = { kind: "roll", left: P.roll_duration };
      spend(P.roll_stamina_cost);
      dodge = P.roll_duration + P.roll_cooldown;
      aim.copy(moving ? move : dir);
      hero.play("roll", P.roll_duration);
      face(hero, aim);
    } else if (roll && stamina < P.roll_stamina_cost) say("体力不足", 0.7);
    roll = false;
    const blocking = shield.visible && guard && !action;
    if (!action && !blocking) {
      if (cast) {
        if (!shield.visible) say("靠近宝箱，取得法术和盾牌");
        else if (mana < P.spell_mana_base || spell > 0)
          say("法力不足或法术冷却中", 0.8);
        else {
          mana -= P.spell_mana_base;
          spell = 1.2;
          action = { kind: "cast", left: 0.58, hit: 0.3 };
          hero.play("cast", 0.58);
        }
      } else if (
        (attack || keys.has("1") || queue > 0) &&
        stamina >= C.stamina_light
      ) {
        if (chain <= 0) combo = 0;
        action = {
          kind: "attack",
          left: C.base_attack_time,
          hit: C.base_attack_time * 0.52,
          last: combo === C.combo_count - 1,
        };
        hero.play("attack" + combo, C.base_attack_time);
        combo = (combo + 1) % C.combo_count;
        chain = C.base_attack_time + 0.56;
        spend(C.stamina_light);
        queue = 0;
      }
      if (action) {
        aim.copy(dir);
        face(hero, aim);
      }
    }
    cast = false;
    queue -= dt;
    const sprint = !action && !blocking && moving && running && !locked;
    if (sprint) spend(P.run_stamina_drain_per_sec * dt);
    else if (rest <= 0)
      stamina = Math.min(
        P.max_stamina_base,
        stamina +
          dt *
            P.stamina_regen_per_sec *
            (moving ? P.stamina_walk_regen_scale : 1),
      );
    if (action?.kind === "roll")
      slide(hero.pos, aim, P.roll_speed * Math.min(dt, action.left));
    else {
      if (!action) {
        if (blocking) face(hero, dir);
        else if (moving) face(hero, move);
        hero.play(
          blocking ? "guard" : moving ? (sprint ? "run" : "walk") : "idle",
        );
      }
      if (moving)
        slide(
          hero.pos,
          move,
          dt *
            P.move_speed *
            (action || blocking
              ? C.move_mult_light
              : sprint
                ? 1
                : P.walk_speed_multiplier),
        );
    }
    marker.material.color.setHex(
      action?.kind === "cast" ? 0x60dfff : blocking ? 0xb1dbff : 0xffc373,
    );
    if (action) {
      action.left -= dt;
      if (action.hit && action.left <= action.hit) {
        strike(action.kind === "cast");
        action.hit = 0;
      }
      if (action.left <= 0) action = null;
    }
    for (const c of chests)
      if (
        c.obj.visible &&
        hero.pos.distanceTo(c.pos) < 1.12 &&
        visible(hero.pos, c.pos)
      ) {
        c.obj.visible = false;
        shield.visible = true;
        pots++;
        blue++;
        say("获得盾牌、法术与药水　·　右键格挡　F 施法", 4);
      }
    return blocking;
  }
  function ai(m, dt, blocking) {
    m.cool -= dt;
    const v = hero.pos.clone().sub(m.pos),
      d = v.length();
    v.normalize();
    const sight = visible(m.pos, hero.pos);
    if (d < 5.4 && sight) m.alert = true;
    if (m.hit > 0) {
      m.hit -= dt;
      if (
        m.hit <= 0 &&
        d < 1.55 &&
        sight &&
        !(
          action?.kind === "roll" &&
          action.left > P.roll_duration * (1 - P.roll_iframe_ratio)
        )
      ) {
        if (
          blocking &&
          stamina >= 5 &&
          v.dot(
            vec(Math.sin(hero.node.rotation.y), Math.cos(hero.node.rotation.y)),
          ) < 0
        ) {
          spend(5);
          say("格挡", 0.5);
        } else hit(hero, T.MathUtils.randInt(M.dmg_min, M.dmg_max));
      }
    }
    if (!m.alert || m.cool > 0.58) return;
    if (d < 1.16 && sight) {
      face(m, v);
      if (m.cool <= 0) {
        m.hit = 0.42;
        m.cool = 1.45;
        m.play("BL_Attack1", 0.85);
      } else m.play("BL_Idle");
      return;
    }
    const direct = visible(m.pos, hero.pos, 0.19);
    if (!direct) {
      const next = nav.get(
        key(Math.round(m.pos.x * 2), Math.round(m.pos.z * 2)),
      );
      if (!next) return;
      v.copy(vec(...next))
        .sub(m.pos)
        .normalize();
      // Center on the current tile before turning a tight corner.
      if (!field.contains(m.pos.x + v.x * 0.1, m.pos.z + v.z * 0.1)) {
        v.copy(vec(Math.round(m.pos.x * 2) / 2, Math.round(m.pos.z * 2) / 2))
          .sub(m.pos)
          .normalize();
      }
    }
    for (const other of monsters)
      if (other !== m && other.hp && m.pos.distanceTo(other.pos) < 0.67)
        v.addScaledVector(m.pos.clone().sub(other.pos).normalize(), 0.8);
    v.normalize();
    face(m, v);
    m.play("BL_Walk");
    slide(m.pos, v, dt * 1.48);
  }
  function gauge(id, n, max) {
    const el = $(id);
    el.style.setProperty("--amount", Math.ceil((100 * n) / max) + "%");
    el.firstElementChild.textContent = Math.ceil(n) + " / " + max;
  }
  function update(dt) {
    time += dt;
    if ((toast -= dt) <= 0)
      $("notice").textContent = !hero.hp
        ? "流浪者倒下了　·　R 重新挑战"
        : !remaining && monsters.length
          ? "地牢已清空　·　R 再次挑战　　Esc 返回"
          : "";
    yaw += (goal - yaw) * (1 - Math.exp(-11 * dt));
    const block = hero.hp && control(dt);
    camera(dt);
    const id = key(Math.round(hero.pos.x * 2), Math.round(hero.pos.z * 2));
    if (cell !== id) {
      nav = field.flow(hero.pos.x, hero.pos.z);
      cell = id;
    }
    hero.mixer.update(dt);
    for (const m of monsters) {
      if (m.hp && hero.hp) ai(m, dt, block);
      m.mixer.update(dt);
      if (m.hp) {
        project(m.bar, m.pos, 1.64 * ratio);
        m.bar.style.setProperty("--amount", (100 * m.hp) / M.hp + "%");
      }
    }
    for (const c of chests) c.gem.position.y = 1.29 + 0.09 * Math.sin(time * 3);
    gauge("life", hero.hp, P.base_life);
    gauge("magic", mana, P.base_mana);
    gauge("energy", stamina, P.max_stamina_base);
    $("enemies").textContent = monsters.length
      ? "剩余敌人　" + remaining + " / " + monsters.length
      : "自由探索";
    $("stance").textContent = !hero.hp
      ? "倒下"
      : action?.kind === "roll"
        ? "翻滚"
        : block
          ? "格挡"
          : running && !locked
            ? "奔跑"
            : "行走";
    $("potions").textContent = pots;
    $("blues").textContent = blue;
    $("ability").classList.toggle("sealed", !shield.visible);
    $("ability").textContent = shield.visible ? "施法" : "未习得";
  }
  camera(1);
  update(0);
  return {
    update,
    dispose() {
      ac.abort();
      root.removeFromParent();
      for (const actor of [hero, ...monsters]) {
        actor.mixer.stopAllAction();
        actor.model.traverse((o) => o.skeleton?.dispose());
      }
      outline.dispose();
      marker.geometry.dispose();
      marker.material.dispose();
      for (const c of chests) {
        c.obj.traverse((o) => {
          if (o.isInstancedMesh) o.dispose();
        });
        c.gem.geometry.dispose();
        c.gem.material.dispose();
      }
      $("markers").replaceChildren();
      $("notice").textContent = "";
    },
  };
}
