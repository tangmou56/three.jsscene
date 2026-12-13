import { createServer } from "node:http";
import { spawn } from "node:child_process";
import { randomBytes } from "node:crypto";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import {
  existsSync,
  createReadStream,
  mkdtempSync,
  writeFileSync,
  unlinkSync,
  rmdirSync,
  readFileSync,
} from "node:fs";
const dir = fileURLToPath(new URL(".", import.meta.url));
const project = "C:/godot/proj1/新建游戏项目";
const exe = "C:/godot/Godot_v4.7.2-stable_win64.exe";
const html = join(dir, "..", "diorama-map-editor.html");
const secret = randomBytes(24).toString("hex");
const headless = process.argv.includes("--check");
const required = [
  join(project, "project.godot"),
  exe,
  html,
  join(dir, "bridge.gd"),
];
for (const f of required) if (!existsSync(f)) throw new Error("找不到 " + f);
let origin,
  busy = false;
const valid = (a, n) =>
  Array.isArray(a) &&
  a.length === n &&
  a.every((x) => Number.isFinite(x) && Math.abs(x) < 1e6);
function check(m) {
  const v = m.visual;
  if (
    !v ||
    !valid(v.offset, 3) ||
    !Number.isFinite(v.span) ||
    v.span <= 0 ||
    !["rain", "clear", "snow", "ash"].includes(v.weather) ||
    ![1, 2, 3].includes(v.pixel) ||
    (v.valley && (!Number.isInteger(v.valleyLut) || v.valleyLut < 0 ||
      v.valleyLut >= m.textures.length || !Array.isArray(v.sky) ||
      v.sky.length !== 3 || !v.sky.every(c => Number.isInteger(c) && c >= 0 && c <= 0xffffff))) ||
    !Array.isArray(v.water) ||
    !v.water.every((p) => valid(p, 2)) ||
    ![
      "hemiSky",
      "keyCol",
      "hemiInt",
      "keyInt",
      "bloom",
      "exposure",
      "fireBoost",
    ].every((k) => Number.isFinite(v.light?.[k]))
  )
    return false;
  if (
    !valid(m.start, 2) ||
    !m.cells.length ||
    m.cells.length > 200000 ||
    m.enemies.length > 256 ||
    m.chests.length > 512
  )
    return false;
  for (const pts of [m.cells, m.enemies, m.chests])
    if (!Array.isArray(pts) || !pts.every((p) => valid(p, 2))) return false;
  if (
    !m.lights.every((p) => valid(p, 8)) ||
    !m.textures.every(
      (s) =>
        typeof s === "string" && s.startsWith("iVBOR") && s.length < 5000000,
    )
  )
    return false;
  if (m.discs !== undefined) {
    if (!Array.isArray(m.discs) || m.discs.length > 10000) return false;
    let count = 0;
    for (const g of m.discs) {
      if (!valid(g.tint,3) || !valid(g.emission,3) || (g.f && !valid(g.f,2)) ||
          !Number.isInteger(g.map) || g.map < -1 || g.map >= m.textures.length ||
          !Number.isFinite(g.cut) || !Number.isFinite(g.roughness) ||
          typeof g.data !== "string" || g.data.length % 64 !== 0) return false;
      count += g.data.length / 64;
      if (count > 800000) return false;
      const bytes = Buffer.from(g.data,"base64");
      if (bytes.length !== g.data.length / 64 * 48) return false;
      for (let i=0; i<bytes.length; i+=4) {
        const value = bytes.readFloatLE(i);
        if (!Number.isFinite(value) || Math.abs(value)>1e6) return false;
      }
    }
  }
  return m.meshes.every(
    (g) =>
      g.p.length % 9 === 0 &&
      valid(g.p, g.p.length) &&
      valid(g.n, g.n.length) &&
      (!g.n.length || g.n.length === g.p.length) &&
      valid(g.c, g.c.length) &&
      (!g.c.length || g.c.length === g.p.length) &&
      valid(g.uv, g.uv.length) &&
      (!g.uv.length || g.uv.length === (g.p.length * 2) / 3) &&
      Number.isInteger(g.map) &&
      g.map >= -1 &&
      g.map < m.textures.length &&
      (!g.f || valid(g.f, 2)) &&
      g.instances.every((a) => valid(a, 15)),
  );
}
const server = createServer(async (req, res) => {
  const send = (status, msg) => {
    if (!res.writableEnded)
      res
        .writeHead(status, { "Content-Type": "text/plain; charset=utf-8" })
        .end(msg);
  };
  if ("http://" + req.headers.host !== origin) return send(403, "Host");
  if (req.method === "GET" && req.url === "/favicon.ico") return send(204, "");
  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Frame-Options": "DENY",
      "Referrer-Policy": "no-referrer",
    });
    createReadStream(html).pipe(res);
    return;
  }
  if (
    req.url !== "/play" ||
    req.method !== "POST" ||
    req.headers.origin !== origin ||
    req.headers["x-ember"] !== secret ||
    req.headers["content-type"] !== "application/json"
  )
    return send(403, "拒绝请求");
  if (busy) return send(409, "请先关闭已启动的 Godot 游戏窗口");
  busy = true;
  let folder, file, log;
  function clean() {
    busy = false;
    for (const f of [file, log])
      if (f && existsSync(f))
        try {
          unlinkSync(f);
        } catch {}
    if (folder)
      try {
        rmdirSync(folder);
      } catch {}
  }
  try {
    const parts = [];
    let size = 0;
    for await (const b of req) {
      size += b.length;
      if (size > 96 * 1024 * 1024) throw Error("地图数据超过 96 MB");
      parts.push(b);
    }
    const content = Buffer.concat(parts);
    const map = JSON.parse(content);
    if (!check(map)) throw Error("地图数据超出范围");
    folder = mkdtempSync(join(tmpdir(), "ember-play-"));
    file = join(folder, "level.json");
    log = join(folder, "runtime.log");
    writeFileSync(file, content);
    const args = [
      "--path",
      project,
      "--script",
      join(dir, "bridge.gd"),
      "--log-file",
      log,
      "--",
      file,
    ];
    if (headless) args.unshift("--headless", "--quit-after", "24");
    const proc = spawn(exe, args, {
      stdio: "ignore",
      shell: false,
      windowsHide: headless,
    });
    const status = () => {
      try {
        return readFileSync(log, "utf8");
      } catch {
        return "";
      }
    };
    const poll = setInterval(() => {
      if (status().includes("EMBER_READY")) {
        clearInterval(poll);
        send(200, "ok");
      }
    }, 280);
    const timeout = setTimeout(() => {
      clearInterval(poll);
      send(504, "Godot 载入超时，请查看启动器窗口");
    }, 60000);
    proc.on("error", (e) => {
      clearInterval(poll);
      clearTimeout(timeout);
      console.error(e);
      send(500, "无法运行 Godot");
      clean();
    });
    proc.on("exit", (code) => {
      clearInterval(poll);
      clearTimeout(timeout);
      const s = status();
      if (headless || code || s.includes("ERROR:"))
        console.log(s.slice(0, 3000));
      if (s.includes("EMBER_READY")) send(200, "ok");
      else send(500, "Godot 载入失败，请查看启动器窗口");
      clean();
      if (headless) server.close();
    });
  } catch (e) {
    console.error(e.message);
    send(400, "无法载入地图，请检查大小及内容");
    clean();
  }
});
// Keep browser map saves available on subsequent launches.
server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error("本机端口 43127 已在使用。请检查是否已经打开了启动器。");
    process.exitCode = 1;
  } else throw error;
});
server.listen(headless ? 0 : 43127, "127.0.0.1", () => {
  origin = "http://127.0.0.1:" + server.address().port;
  const url = origin + "/#godot=" + secret;
  console.log(
    "烬石工坊  /  Godot 本机模式\n" +
      url +
      "\n保持本窗口开启。关闭前请将地图导出为 JSON。",
  );
  if (!headless)
    spawn("rundll32.exe", ["url.dll,FileProtocolHandler", url], {
      windowsHide: true,
      stdio: "ignore",
    }).unref();
});
