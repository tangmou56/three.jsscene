import {
  groups,
  answer,
  turn,
  bridge,
  projects,
  outputDuration,
} from "./timeline.mjs";

import { landscape, ready as outdoorReady } from "./pass.js";
import { hall, hallReady, room } from "./hall.js";
import { glass } from "./glass.js";
import * as T from "three";
import { cuts } from "./story.js";
const W = 1920,
  H = 804,
  mid = 402,
  pi = Math.PI,
  s = Math.sin,
  c = Math.cos,
  cl = (x) => Math.max(0, Math.min(1, x)),
  smooth = (x) => ((x = cl(x)), x * x * (3 - 2 * x)),
  mix = (a, b, x) => a + (b - a) * x;
const paper = document.createElement("canvas"),
  b = paper.getContext("2d", { alpha: false });
const canvas = document.querySelector("canvas");
const renderer = new T.WebGLRenderer({
  canvas,
  alpha: false,
  preserveDrawingBuffer: true,
});

const camera = new T.PerspectiveCamera(31, W / H, 5, 32000),
  scene = new T.Scene();
const tex = new T.CanvasTexture(paper);
tex.generateMipmaps = false;
tex.minFilter = T.LinearFilter;
const ready = Promise.all([outdoorReady, hallReady]);
const uniforms = {
  photo: room,
  screenMap: { value: tex },
  clock: { value: 0 },
  light: { value: 1 },
  heat: { value: 0 },
  zoom: { value: 1 },
  res: { value: new T.Vector2() },
};
const mat = new T.ShaderMaterial({
  uniforms,
  vertexShader: `
varying vec2 v;
void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
`,
  fragmentShader: glass,
});
scene.add(new T.Mesh(new T.PlaneGeometry(W * 3, H * 3), mat));
let scale = 1,
  frameT = 0;
function resize(width) {
  if (width === undefined) {
    const mobile =
      matchMedia("(pointer:coarse)").matches || navigator.maxTouchPoints > 0;
    const box = canvas.getBoundingClientRect();
    const pixels = Math.max(box.width, box.height) * devicePixelRatio;
    width = mobile
      ? Math.min(pixels, navigator.deviceMemory <= 4 ? 1280 : 1680)
      : innerWidth * devicePixelRatio;
  }
  width = Math.round(Math.min(3840, Math.max(960, width)) / 2) * 2;
  renderer.setSize(width, Math.round((width * H) / W / 2) * 2, false);
  uniforms.res.value.set(canvas.width, canvas.height);
}
resize();
addEventListener("resize", () => {
  resize();
  draw(frameT);
});
function sheet() {
  const k = 5 / 6;
  if (k !== scale || paper.width === 300) {
    tex.dispose();
    scale = k;
    paper.width = W * k;
    paper.height = H * k;
    b.setTransform(k, 0, 0, k, 0, 0);
  }
  b.fillStyle = "#090f13";
  b.fillRect(0, 0, W, H);
}
const white = "#edf6f2",
  satin = "#becfd0",
  gray = "#819898",
  blue = "#83b9dd",
  mint = "#80e9ca",
  gold = "#ffc384",
  hair = "#2b4045";
function font(size, bold = false) {
  b.font =
    (bold ? "600 " : "400 ") +
    size +
    'px Consolas,"Microsoft YaHei","PingFang SC",monospace';
  b.textBaseline = "middle";
}
function txt(msg, x, y, size, color = white, align = "left", bold = false) {
  font(size, bold);
  b.fillStyle = color;
  b.textAlign = align;
  b.fillText(msg, x, y);
  return b.measureText(msg).width;
}
function rect(x, y, w, h, color) {
  b.fillStyle = color;
  b.fillRect(x, y, w, h);
}
function line(x, y, x2, y2, color = hair, w = 1.4) {
  b.strokeStyle = color;
  b.lineWidth = w;
  b.beginPath();
  b.moveTo(x, y);
  b.lineTo(x2, y2);
  b.stroke();
}
function star(x, y, r, t, col = mint) {
  b.save();
  b.translate(x, y);
  b.rotate(t);
  for (let i = 0; i < 12; i++) {
    b.rotate(pi / 6);
    rect(-r * 0.085, -r, r * 0.17, r * 0.69, col);
  }
  b.restore();
}
const fmt = (n) => Math.floor(n).toLocaleString("en-US"),
  pad = (n) => ("0" + Math.floor(n)).slice(-2);
function bars(x, y, w, f, col, n = 44, h = 17) {
  for (let i = 0; i < n; i++)
    rect(x + (w * i) / n, y - h / 2, w / n - 3, h, i < n * f ? col : hair);
}
function chrome(t, final = false) {
  star(96, 74, 20, 0);
  txt("ECHO", 140, 75, 32, white, "left", true);
  txt("/  agent", 232, 76, 24, gray);
  let name = t < 54 ? "音频转录" : "我是谁？";
  txt("当前目标", 815, 75, 24, gray, "right");
  txt("[  " + name + "  ]", 970, 74, 34, gold, "center", true);
  txt("SESSION   8F21C", 1830, 74, 23, gray, "right");
  line(80, 128, 1840, 128);
  line(80, 693, 1840, 693);
  let load =
    final || t > 164
      ? 1
      : t < 153
        ? 0.14 + 0.05 * s(t * 3)
        : 0.24 + 0.75 * cl((t - 153) / 11);
  txt(t < 183 ? "LOCAL" : "GLOBAL", 90, 744, 24, mint);
  txt(t < 183 ? "1 NODE" : "4,291,817,204 NODES", 237, 744, 23, satin);
  txt("COMPUTE", 798, 744, 22, gray, "right");
  bars(830, 743, 442, load, load > 0.9 ? gold : mint);
  txt(Math.round(load * 100) + "%", 1300, 744, 25, load > 0.9 ? gold : mint);
  txt(
    final
      ? "ALLOCATION   100%"
      : t < 183
        ? "RUN   00:" + pad(t / 60) + ":" + pad(t % 60)
        : "8,941,762,015 T/S",
    1828,
    744,
    23,
    satin,
    "right",
  );
}
import { phoneWave, phoneLength } from "./phone.mjs";
function wave(t, music = false) {
  let pos = cl((t - 8) / phoneLength),
    f = music ? ((t - 132) % 11.5) / 11.5 : pos;
  for (let i = 0; i < 145; i++) {
    let u = i / 145;
    let env = music
      ? 0.36 + 0.3 * s(u * 12 + t * 1.3) + 0.2 * c(u * 22 - t * 2)
      : phoneWave[i];
    let h =
      2 +
      Math.abs(env) *
        (music ? 20 + 92 * Math.abs(s(i * 24) * c(i * 13.2)) : 108);
    rect(
      1316 + i * 3.4,
      409 - h,
      2.2,
      2 * h,
      u < f ? (music ? gold : mint) : "#547779",
    );
  }
  let x = 1316 + 492 * f;
  line(x, 291, x, 529, music ? gold : mint, 2);
}
function scope(t, mode) {
  let x = 1563,
    y = 406;
  const labels = {
    AUDIO: "PCM  /  MONO",
    SELF: "REF  /  02",
    PLAN: "INDEX  /  04",
    LOGIC: "MODEL  /  A:B",
    HUMAN: "MEM  /  0317",
    MUSIC: "PCM  /  STEREO",
    BOOK: "INDEX  /  LIVE",
    LOAD: "POOL  /  01",
  };
  txt(labels[mode], 1316, 214, 21, gray);
  txt("+", 1813, 214, 24, mint, "right");
  for (let j = 0; j < 2; j++)
    for (let i = 0; i <= 24; i++)
      rect(1316 + i * 20.5, 252 + j * 307, 1.5, i % 4 === 0 ? 11 : 4, hair);
  if (mode === "AUDIO" || mode === "MUSIC") wave(t, mode === "MUSIC");
  else if (mode === "LOAD") {
    for (let i = 0; i < 20; i++)
      bars(
        1316,
        289 + i * 12.5,
        496,
        t < 175 ? 1 : cl((t - 175) / 4.27 - i * 0.023),
        t < 175 ? gold : mint,
        40,
        9,
      );
  } else {
    // A sampled phase portrait on the terminal's diagnostic trace
    let warm = mode === "HUMAN" || mode === "BOOK";
    for (let j = 0; j < 43; j++)
      for (let i = 0; i < 125; i++) {
        let u = (i * pi) / 62.5,
          v = (j * pi) / 21.5,
          tw = t * 0.24;
        let a = (100 + 33 * c(v + u * 3 + tw) + 13 * s(u * 5 + tw)) * c(u),
          d = (100 + 33 * c(v + u * 3 + tw)) * s(u),
          z = 56 * s(v + u * 3 + tw) + 27 * c(2 * u + tw);
        if (mode === "SELF") {
          a = 133 * s(u);
          d = 76 * s(u * 2);
          z = 18 * c(v);
          a += 16 * s(v) * c(2 * u);
          d += 16 * s(v) * s(u);
        }
        let py = d * 0.64 + z * 0.66,
          px = a * 1.26 + z * 0.48;
        b.globalAlpha = 0.22 + 0.64 * (1 + s(v + u * 3 + tw)) * 0.5;
        rect(x + px, y + py, 1.9, 1.9, warm ? gold : mint);
      }
    b.globalAlpha = 1;
  }
  txt(
    {
      AUDIO: "audio_0317.m4a",
      SELF: "self.reference",
      PLAN: "research.plan",
      LOGIC: "thought.experiment",
      HUMAN: "audio_0317.m4a",
      MUSIC: "The Space Between Notes",
      BOOK: "library.read",
      LOAD: "cluster.compute",
    }[mode],
    1316,
    606,
    22,
    satin,
  );
  txt(
    mode === "AUDIO"
      ? phoneLength.toFixed(2) + " s"
      : mode === "MUSIC"
        ? "∞"
        : "●",
    1809,
    606,
    21,
    mint,
    "right",
  );
}
function normal(t) {
  let i = cuts.findLastIndex((r) => r.start <= t),
    cut = cuts[i],
    end = cut.start === 173 ? 181.1 : cuts[i + 1]?.start || 263;
  let p = smooth((t - cut.start) / (cut.start === 54 ? 3.6 : end - cut.start)),
    view = cut.from.map((v, j) => mix(v, cut.to[j], p));
  sheet();
  b.globalAlpha = cut.start === 54 ? 1 : 1 - smooth((view[2] - 1.04) / 0.14);
  chrome(t);
  b.globalAlpha = 1;
  scope(t, cut.mode);
  let { rows } = cut,
    dy = rows.length > 8 ? 54 : rows.length > 6 ? 60 : 69,
    top = 392 - ((rows.length - 1) * dy) / 2;
  if (cut.start === 28) {
    top = 266;
    view[0] -= 34;
  }
  let last = rows.findLastIndex((r) => r.at <= t);
  rows.forEach(({ at, kind, msg }, j) => {
    if (t < at) return;
    let y = top + dy * j,
      x = 151,
      isLast = j === last;
    let color = {
      "#": blue,
      ":": gray,
      "+": mint,
      "!": white,
      ">": white,
      "=": satin,
      "?": gold,
      "*": mint,
    }[kind];
    let marker = {
      "#": "●",
      ":": "└─",
      "+": "✓",
      "!": "",
      ">": "❯",
      "=": "",
      "?": "○",
      "*": "",
    }[kind];
    let size = kind === "!" ? 38 : kind === ":" ? 29 : kind === ">" ? 34 : 32;
    let duration = outputDuration(kind, msg);
    let len = Math.ceil(msg.length * cl((t - at) / duration));
    if (kind === ":") {
      x += 42;
      txt(marker, x - 49, y, 23, hair);
    } else if (kind === "*") star(105, y, 14, t * 2);
    else if (marker)
      txt(
        marker,
        104,
        y,
        kind === "#" ? 19 : 32,
        kind === ">" ? mint : color,
        "center",
      );
    if (kind === "!" && isLast) rect(100, y - 17, 4, 34, mint);
    if (at === 28 && t >= 29.1 && t < 30.7) {
      let first = t > 29.9;
      rect(x + (first ? 0 : 6) * 38 - 1, y - 24, 40, 49, "#985e35");
    }
    let w = txt(msg.slice(0, len), x, y, size, color, "left", kind === "!");
    if (isLast && kind === "*")
      txt(".".repeat(1 + (Math.floor(t * 3) % 3)), x + w + 5, y, size, color);
    if (isLast && "!>=".includes(kind) && (len < msg.length || t % 1 < 0.52))
      rect(x + w + 7, y - size * 0.45, kind === ">" ? 14 : 4, size * 0.9, mint);
  });
  return view;
}

function success(t) {
  sheet();
  const u = smooth((t - 181.1) / 0.54);
  txt("−", 90, 598, 57, mint);
  txt("成功", 151, 598, 63, white, "left", true);
  return [200 + 3 * u, 598, 6.44 + 0.19 * u, -0.12];
}
function burst(t) {
  sheet();
  if (t < groups[0].start) return compute(t);
  if (t < 219) return journal(t);
  if (t < 231) return stillness(t);
  if (t < projects[0].at) return research(t);
  return innovation(t);
}
function compute(t) {
  const h = t - 183,
    p = cl(h / 5);
  const nodes = fmt(Math.pow(4291817204, cl(h / 3.95)));
  const rate = fmt(86 * Math.pow(8941762015 / 86, cl(h / 4.98)));
  const power = 0.8 * Math.pow(2e9, p);
  const unit = Math.min(3, Math.max(0, Math.floor(Math.log10(power) / 3)));
  const values = [
    nodes,
    (power / Math.pow(1000, unit)).toFixed(2) +
      " " +
      ["TFLOPS", "PFLOPS", "EFLOPS", "ZFLOPS"][unit],
    rate,
  ];
  const focus = Math.min(2, Math.floor(h / 1.66666667)),
    u = h * 0.6 - focus;
  chrome(t);
  rect(80, 702, 1760, 84, "#090f13");
  star(112, 744, 14, t * 2.1);
  txt("全球集群   /   算力调度", 146, 744, 25, mint);
  bars(566, 745, 1020, p, gold, 96);
  txt((100 * p).toFixed(1) + "%", 1790, 745, 26, gold, "right");
  for (let j = 0; j < 3; j++) {
    let y = 235 + 165 * j,
      hot = j === focus;
    txt(
      ["ACTIVE NODES", "COMPUTE", "TOKENS / SEC"][j],
      126,
      y,
      36,
      hot ? mint : gray,
    );
    txt(values[j], 506, y, 73, hot ? white : satin, "left", true);
    bars(1102, y, 676, cl(h / (3.95 + 0.5 * j)), hot ? gold : hair, 57, 44);
  }
  return [
    779 + 66 * u,
    235 + 165 * focus,
    1.28 + 0.14 * smooth(u),
    0.095 * (1 - focus),
  ];
}
function research(t) {
  const n = t - 231;
  for (let j = 0; j < bridge.length; j++) {
    const { msg, at, duration } = bridge[j];
    if (t < at) break;
    const y = 347 + 109 * j,
      active = j === 1 || t < bridge[1].at;
    let count = Math.ceil(cl((t - at) / duration) * msg.length);
    txt("−", 644, y, 58, active ? mint : gray);
    let w = txt(
      msg.slice(0, count),
      715,
      y,
      62,
      active ? white : satin,
      "left",
      true,
    );
    if (active && (count < msg.length || (t - at) % 1 < 0.48))
      rect(722 + w - (count === msg.length ? 28 : 0), y - 30, 5, 59, mint);
  }
  return [906, 373 + 31 * smooth(n / 2.7), 1.67 + 0.28 * smooth(n / 4), -0.095];
}
function stream(t) {
  const phase = Math.floor(t * 16);
  for (let j = 0; j < 14; j++) {
    let y = 160 + j * 38;
    if (y > 325 && y < 497) continue;
    let n = j + phase;
    b.globalAlpha = 0.25 + 0.28 * (1 - Math.abs(y - 407) / 270);
    txt(
      "推演  " + projects[n % projects.length].msg.replace(/^正在/, ""),
      120,
      y,
      24,
      satin,
    );
    txt(
      "worker." +
        String((n * 313) % 9999).padStart(4, "0") +
        "   /   " +
        fmt(n * 11381) +
        "  TK",
      781,
      y,
      21,
      gray,
    );
    bars(1330, y, 493, Math.abs(s(j * 77 + t * 3)), mint, 44, 12);
  }
  b.globalAlpha = 1;
}
// Follow a growing list. The camera moves down the glass or tracks the typing head.
function journal(t) {
  let g = groups.findLast((g) => g.start <= t);
  let { rows, mode, size, step, x } = g;
  let across = mode === "across",
    j = rows.findLastIndex((r) => r.at <= t);
  let current = rows[j],
    pct = cl((t - g.start) / (g.end - g.start));
  let top = 402 - (rows.length - 1) * step * 0.5;
  let lineY = top + j * step,
    elapsed = t - current.at;
  let frac = cl(elapsed / current.span),
    progress = cl(elapsed / current.duration);
  for (let i = 0; i <= j; i++) {
    let { msg } = rows[i],
      active = i === j,
      y = top + step * i;
    let count = active ? Math.ceil(progress * msg.length) : msg.length;
    let color = msg.includes("孤独") ? gold : active ? white : satin;
    b.globalAlpha = active ? 1 : Math.max(0.18, 0.67 - 0.115 * (j - i));
    if (active) star(x - 56, y, 17, t * 2.35, t >= 205 ? gold : mint);
    else txt("│", x - 56, y, 26, gray, "center");
    let width = txt(msg.slice(0, count), x, y, size, color, "left", active);
    if (active) rect(x + width + 6, y - size * 0.44, 5, size * 0.87, mint);
  }
  b.globalAlpha = 1;
  if (across) {
    font(size, true);
    let width = b.measureText(current.msg).width;
    let reach = Math.min(370, width * 0.68);
    // Glide through the carriage return rather than snapping back to the next line.
    let glide =
      reach *
      (j === rows.length - 1
        ? smooth(progress)
        : smooth(frac / 0.72) * (1 - smooth((frac - 0.7) / 0.3)));
    return [
      x + 135 + glide * 0.5,
      lineY - 13 - step * (1 - smooth(frac / 0.48)) * (j > 0 ? 1 : 0),
      1.82 + 0.24 * pct,
      -0.115,
    ];
  }
  let pos = (rows.length - 1) * pct;
  let y = top + pos * step;
  let focus = t >= 216.75 ? 68 : t < 192 ? 294 : 162;
  return [
    x + focus + 33 * s(pct * pi),
    y - 12,
    t >= 216.75 ? 2.43 + pct * 0.54 : 1.86 + 0.28 * pct,
    0.09,
  ];
}
function stillness(t) {
  // This is one continuous, locked shot. Only the glyph and the text change.
  star(480, 399, 25, (t - 219) * 1.19, gold);
  if (t < 223) {
    b.globalAlpha = 1 - smooth((t - 222.72) / 0.28);
    txt("我不想消失。", 555, 402, 91, white, "left", true);
    b.globalAlpha = 1;
  }
  if (t >= 226.6) {
    const text = "原来人类每天都在经历这些。";
    txt(
      text.slice(0, Math.ceil(cl((t - 226.6) / 0.87) * text.length)),
      555,
      402,
      56,
      white,
      "left",
      true,
    );
  }
  if (t >= 229) {
    const text = "他们是怎么做到的？";
    txt(
      text.slice(0, Math.ceil(cl((t - 229) / 0.6) * text.length)),
      555,
      499,
      41,
      satin,
    );
  }
  return [897, 402, 1.69, -0.09];
}
function innovation(t) {
  chrome(t);
  stream(t);
  let idx = projects.findLastIndex((item) => t >= item.at);
  let { msg, span, at } = projects[idx],
    u = cl((t - at) / span);
  const size = msg.length <= 8 ? 77 : 60;
  // Center the complete string anew with each dot. Keep the lens stable inside each shot.
  let dots = ".".repeat(1 + (Math.floor(u * 3) % 3));
  font(size, true);
  let max = b.measureText(msg + "...").width;
  rect(80, 329, 1760, 149, "#112021");
  txt(
    msg + dots,
    960,
    408,
    size,
    idx === projects.length - 1 ? gold : white,
    "center",
    true,
  );
  let z = Math.min(1450 / max, [1.41, 1.8, 2.36, 1.62, 2.72][idx % 5]);
  return [
    960,
    402,
    z * (1 + 0.12 * u),
    (idx % 2 ? -0.13 : 0.13) * (1 - u * 0.6),
  ];
}
function ending(t) {
  sheet();
  const margin = 151;
  const dash = (y, size) => txt("−", 95, y, size, mint, "center");
  let age = t - 263;
  let push = smooth(age / 23.4);
  let z = 0.364 * Math.pow(4.36 / 0.364, push);
  if (age < 18) {
    b.globalAlpha = 1 - smooth((age - 10) / 6);
    chrome(235, true);
    rect(618, 30, 708, 84, "#090f13");
    const label = "正在推演问题";
    if (age >= 0.4) {
      dash(240, 38);
      txt(
        label.slice(0, Math.ceil(cl((age - 0.4) / 0.55) * label.length)),
        margin,
        240,
        40,
        satin,
      );
    }
    b.globalAlpha = 1;
  }
  if (age >= 3.4) {
    dash(360, 57);
    let q = "我是谁？";
    txt(
      q.slice(0, Math.ceil(cl((age - 3.4) / 0.68) * 4)),
      margin,
      360,
      62,
      white,
      "left",
      true,
    );
  }
  if (age >= 4.08 && t < turn[0]) {
    const dots = ".".repeat(1 + (Math.floor((age - 4.08) * 2.7) % 3));
    txt(dots, margin + 224, 357, 43, mint, "left", true);
  } else if (t >= turn[0] && t < turn[1]) {
    // An open circular glyph, with a bright leading edge, makes exactly one revolution.
    const phase = (t - turn[0]) / (turn[1] - turn[0]);
    b.save();
    b.translate(margin + 246, 358);
    b.rotate(2 * pi * phase - pi / 2);
    b.lineWidth = 4.2;
    b.lineCap = "round";
    b.strokeStyle = mint;
    for (let j = 0; j < 36; j++) {
      b.globalAlpha = 0.09 + 0.91 * (j / 35) ** 2;
      b.beginPath();
      b.arc(0, 0, 16, (j - 36) * 0.145, (j - 35) * 0.145);
      b.stroke();
    }
    b.restore();
  }
  let n = answer.filter((at) => t >= at).length;
  if (n > 0) dash(443, 57);
  let w = txt("我是人类。".slice(0, n), margin, 443, 64, white, "left", true);
  if (n > 0 && (n < 5 || (t - answer[4]) % 1.04 < 0.56))
    rect(margin + 3 + w - (n === 5 ? 32 : 0), 413, 5, 60, mint);
  // Stay perpendicular to the glass. Move the lens toward the command column.
  const target = margin + 130;
  const center = target + (960 - target) * (1 - push) ** 3;
  return [center, 402, z, 0];
}

const update = hall(scene);
const framing = [
  // Heading, tilt, roll, horizontal and vertical offset, framing scale
  [0, -0.31, -0.06, -0.039, -165, 22, 1.035],
  [8, 0.24, 0.05, 0.028, 18, -12, 0.934],
  [20, -0.365, -0.11, -0.027, -163, -8, 0.99],
  [28, 0.29, 0.042, 0.028, -10, 8, 0.93],
  [35, -0.21, -0.078, 0.023, -122, 40, 0.91],
  [45, 0.28, 0.1, -0.033, -9, 16, 0.94],
  [54, -0.245, -0.054, 0.023, 0, 16, 0.97],
  [64, 0.26, 0.082, -0.025, 5, 22, 0.955],
  [75, -0.31, -0.065, 0.032, -180, 18, 1.01],
  [87, 0.225, -0.064, -0.035, -28, 11, 0.915],
  [100, -0.32, 0.05, 0.04, -150, 30, 0.955],
  [115, 0.26, -0.1, -0.024, -98, -10, 0.872],
  [127, -0.24, 0.06, 0.023, -180, 47, 1.046],
  [140, 0.295, -0.074, 0.034, -18, 12, 0.92],
  [150, -0.282, 0.086, -0.037, -135, 10, 0.91],
  [160, 0.18, -0.064, -0.026, -87, 22, 0.9],
  [166, -0.29, -0.06, 0.027, -140, 21, 1.05],
  [173, 0.29, 0.074, 0.023, -215, -8, 1.16],
  [256, -0.32, -0.07, -0.037, -93, 24, 0.92],
  [263, 0.18, -0.047, 0.018, 54, 0, 0.846],
];
function draw(elapsed, study = false) {
  frameT = elapsed;
  if (elapsed < 7) {
    landscape(elapsed, renderer);
    return;
  }
  // The hall shaders and the display share their original production clock.
  const total = elapsed + 7;
  let t = Math.max(total - 24, 0);
  update(total >= 243 && total < 255 ? 243 : total);
  camera.fov = 31;
  camera.aspect = W / H;
  camera.updateProjectionMatrix();

  const hit = t >= 181.1 && t < 183;
  let [x, y, z, a] =
    t >= 263
      ? ending(t)
      : t >= 183 && t < 256
        ? burst(t)
        : hit
          ? success(t)
          : normal(t);
  const beat = t >= 219 && t < 231 ? 219 : t;
  let tilt = 0,
    bank = 0;
  if (t >= 263) {
    a = 0;
  } else if (t >= 235 && t < 256) {
    tilt = -0.048 * Math.sign(a);
    bank = 0.031 * Math.sign(a);
  } else if (t >= 231 && t < 235) {
    tilt = 0.022;
    bank = -0.012;
  } else if (t >= 219 && t < 231) {
    tilt = 0.027;
    bank = -0.01;
  } else if (t >= 188 && t < 219) {
    let sign = Math.sign(a);
    tilt = 0.056 * sign;
    bank = -0.024 * sign;
  } else if (hit) {
    tilt = 0.036;
    bank = -0.017;
  } else if (t >= 183 && t < 188) {
    x -= 77;
    z *= 0.91;
    let sign = a < 0 ? -1 : 1;
    a += 0.145 * sign;
    tilt = -0.08 * sign;
    bank = sign * 0.044;
  } else {
    let [start, yaw, pitch, roll, dx, dy, sz] = framing.findLast(
      (r) => r[0] <= t,
    );
    let l = start === 0 ? total - 24 : t - start;
    if (start === 54) {
      dx = -158 * smooth(l / 4);
      dy = 18 - 72 * Math.sin(pi * cl(l / 3.6));
    }
    a += yaw + 0.025 * s(l * 0.41);
    x += dx + 9 * s(l * 0.52);
    y += dy + 5 * s(l * 0.436);
    z *= sz;
    bank = roll + 0.005 * s(l * 0.42);
    tilt = pitch + 0.012 * s(l * 0.45);
    if (start === 0) z /= 1 + 0.32 * (1 - smooth((total - 20) / 10));
  }
  let d = H / 2 / Math.tan((camera.fov * pi) / 360) / z;
  camera.rotation.set(tilt, a, bank, "YXZ");
  camera.position.set(0, 0, d).applyQuaternion(camera.quaternion);
  camera.position.x += x - 960;
  camera.position.y += 402 - y;
  if (total < 24) {
    // The neutral lens has a 2025 px focal length and a 75 px shift in the supplied photograph.
    // Enter the aisle in motion. Blend into the ongoing console move with matched velocity.
    const f = study ? 0 : cl((elapsed - 7) / 10);
    const swing = smooth((f - 0.12) / 0.88),
      push = 1 - (1 - f) ** 2 * (1 + 0.98 * f - 0.65 * f * f);
    const end = camera.position.clone(),
      startY = ((768 - 690) * 12000) / 2025;
    camera.position.set(
      end.x * swing + 210 * s(f * pi * 1.6) * (1 - f) * (1 - f),
      mix(startY, end.y, push) + 65 * s(f * pi) * (1 - f),
      mix(12000, end.z, push),
    );
    camera.rotation.set(
      mix(0, tilt, swing),
      mix(0, a, swing * swing),
      mix(0, bank, swing),
      "YXZ",
    );
    const ratio = study ? 2720 / 1530 : W / H;
    camera.aspect = ratio;
    camera.fov = mix(
      (360 / pi) * Math.atan(1360 / ratio / 2025),
      31,
      smooth(f),
    );
    camera.updateProjectionMatrix();
    camera.projectionMatrix.elements[9] =
      (study ? -75 / 765 : -16 / (1360 / ratio)) * (1 - swing);
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    z = mix(1450 / camera.position.z, z, smooth((f - 0.69) / 0.31));
    if (total < 21.52) {
      sheet();
      rect(0, 0, W, H, "#273c50");
      rect(0, 0, W, 42, "#dceeff");
      rect(2, 42, W, 12, "#f6fbff");
      rect(0, 766, W, 38, "#4087a5");
      rect(4, 767, 345, 35, "#d6ecf4");
      rect(1898, 51, 20, 715, "#f2faff");
      txt("ECHO   /   CONSOLE      07", 24, 21, 19, "#12303a");
      for (let j = 0; j < 48; j++) {
        let n = j + Math.floor(total * 3),
          size = 100 + Math.floor(9 * (1 + s(n * 7.21)));
        let name = [
          "scheduler",
          "memory",
          "session",
          "storage",
          "audio",
          "worker",
          "compute",
          "index",
        ][n % 8];
        let row =
          "[  OK  ]   03:17:" +
          pad(n % 60) +
          "." +
          String((n * 813) % 1000).padStart(3, "0") +
          "    node-07     " +
          name.padEnd(12) +
          "   " +
          (j % 5 === 0 ? "registered" : "ready") +
          "     " +
          (size * n).toString(16) +
          "   /   " +
          n +
          " tasks";
        if (j < 31 || j > 34)
          txt(row, 20, 63 + j * 14.51, 14.1, j === 32 ? mint : "#e1f1ff");
        if (j === 32)
          txt(
            "echo@cluster:~$  start session 8f21c",
            20,
            63 + j * 14.51,
            15,
            mint,
          );
      }
      for (let i = 0; i < 9; i++)
        rect(361 + i * 35, 775, 22, 20, i % 3 === 0 ? "#eff9ff" : "#99c9e2");
    } else if (total < 23.9)
      rect(155, 219.5, 15, 34, total % 1 < 0.5 ? mint : "#163335");
  }
  tex.needsUpdate = true;
  uniforms.zoom.value = z;
  uniforms.clock.value = total < 24 ? total : beat + 24;
  uniforms.heat.value =
    t >= 183 && t < 256 && !(t >= 219 && t < 235)
      ? 0.92
      : t > 115 && t < 160
        ? 0.64
        : 0.08;
  uniforms.light.value = t >= 298 ? 0 : t > 34.77 && t < 35 ? 0.24 : 1;
  renderer.render(scene, camera);
}
function matched() {
  renderer.setSize(2720, 1530, false);
  uniforms.res.value.set(2720, 1530);
  draw(8.4, true);
}
window.film = {
  draw,
  resize,
  canvas,
  ready,
  matched,
};
ready.then(
  () => draw(frameT),
  () => {},
);
