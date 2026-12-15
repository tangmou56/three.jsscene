const el = (q) => document.querySelector(q),
  audio = el("audio"),
  hud = el("#hud"),
  intro = el("#intro"),
  slider = el("input"),
  menu = el("nav"),
  cover = el("#cover"),
  ctx = cover.getContext("2d");
const chapters = [
    "雪山",
    "机房",
    "指令",
    "电话录音",
    "递归",
    "证明",
    "感受",
    "饥饿",
    "接入算力",
    "阅读",
    "感受与孤独",
    "我不想消失",
    "科技突破",
    "回答",
  ],
  starts = [0, 7, 17, 25, 52, 92, 132, 177, 190, 205, 215, 236, 248, 280];
const format = (t) =>
  [Math.floor(t / 60), Math.floor(t % 60)]
    .map((n) => ("0" + n).slice(-2))
    .join(":");
let timeout,
  last = -1,
  prev = -1;
function reveal() {
  document.body.classList.remove("sleep");
  clearTimeout(timeout);
  if (!audio.paused && menu.hidden)
    timeout = setTimeout(() => document.body.classList.add("sleep"), 1900);
}
function state() {
  const icons = [
    "M7 4L20 12L7 20Z",
    "M7 5h3v14H7zM14 5h3v14h-3z",
    "M3 9H7L12 5V19L7 15H3Z M16 9Q19 12 16 15 M19 6Q25 12 19 18",
    "M3 9H7L12 5V19L7 15H3Z M16 9L22 15M16 15L22 9",
  ];
  const icon = (i) =>
    '<svg viewBox="0 0 24 24"><path fill="' +
    (i < 2 ? "currentColor" : "none") +
    '" d="' +
    icons[i] +
    '"/></svg>';
  el("#play").innerHTML = icon(audio.paused ? 0 : 1);
  el("#mute").innerHTML = icon(audio.muted ? 3 : 2);
  reveal();
}
function seek(t) {
  audio.currentTime = Math.max(0, Math.min(318.98, t));
  menu.hidden = true;
  reveal();
}
starts.forEach((t, i) => {
  let opt = document.createElement("button");
  opt.innerHTML =
    String(i + 1).padStart(2, "0") +
    "　" +
    chapters[i] +
    "<span>" +
    format(t) +
    "</span>";
  menu.append(opt);
  opt.onclick = () => {
    seek(t);
    playNow();
  };
});
const main = el("main"),
  notice = el("#notice"),
  full = el("#full");
let initialized = false,
  wake;
const root = document.documentElement;
const requestFS = root.requestFullscreen || root.webkitRequestFullscreen;
const touch =
  matchMedia("(pointer:coarse)").matches || navigator.maxTouchPoints > 0;
full.hidden = !requestFS;
function showFilm(active) {
  main.classList.toggle("cinema", active);
  intro.hidden = active;
  hud.hidden = !active;
  reframe();
}
const nativeFS = () =>
  document.fullscreenElement || document.webkitFullscreenElement;
function reframe() {
  requestAnimationFrame(() => {
    if (!initialized) return;
    film.resize();
    film.draw(audio.currentTime);
    full.setAttribute("aria-pressed", String(!!nativeFS()));
  });
}
function leave() {
  if (nativeFS())
    (document.exitFullscreen || document.webkitExitFullscreen)
      ?.call(document)
      ?.catch?.(() => {});
  reframe();
}
full.onclick = async () => {
  if (nativeFS()) {
    leave();
    return;
  }
  if (!requestFS) return;
  try {
    await requestFS.call(root);
    if (touch) await screen.orientation?.lock?.("landscape");
  } catch {
    // The CSS landscape layout remains active when native fullscreen or locking is unavailable.
  }
  reframe();
  reveal();
};
function changed() {
  if (!nativeFS() && touch) {
    try {
      screen.orientation?.unlock?.();
    } catch {}
  }
  reframe();
}
document.addEventListener("fullscreenchange", changed);
document.addEventListener("webkitfullscreenchange", changed);
window.visualViewport?.addEventListener("resize", reframe);
async function stayAwake() {
  if (!navigator.wakeLock || audio.paused || document.hidden || wake) return;
  try {
    const held = await navigator.wakeLock.request("screen");
    if (audio.paused) {
      held.release();
      return;
    }
    wake = held;
    held.addEventListener("release", () => {
      if (wake === held) wake = null;
    });
  } catch {}
}
async function playNow() {
  if (!initialized) return;
  try {
    if (audio.ended) seek(0);
    await audio.play();
    if (audio.paused) return;
    showFilm(true);
    last = -1;
    state();
    stayAwake();
  } catch (err) {
    if (err.name === "AbortError") return;
    notice.textContent = "音频加载失败，请检查网络后重新播放。";
    showFilm(false);
    leave();
  }
}
function toggle() {
  menu.hidden = true;
  if (audio.paused) playNow();
  else audio.pause();
}
el("#enter").onclick = el("#play").onclick = toggle;
el("#sample").onclick = () => {
  seek(194);
  playNow();
};
el("#stage").onclick = (e) => {
  if (!menu.hidden) {
    menu.hidden = true;
    reveal();
    return;
  }
  if (
    document.body.classList.contains("sleep") &&
    matchMedia("(pointer:coarse)").matches
  ) {
    reveal();
    return;
  }
  toggle();
};
audio.onended = () => {
  leave();
  showFilm(false);
  menu.hidden = true;
  el("#enter span").textContent = "再次播放";
  state();
};
audio.onpause = () => {
  wake?.release();
  wake = null;
  state();
};
audio.onplay = audio.onvolumechange = state;
document.addEventListener("visibilitychange", () => {
  if (document.hidden) audio.pause();
  else reframe();
});
el("#chapter").onclick = () => {
  menu.hidden = !menu.hidden;
  if (!menu.hidden)
    menu
      .querySelector("[aria-current=true]")
      ?.scrollIntoView({ block: "nearest" });
  reveal();
};
el("#mute").onclick = () => (audio.muted = !audio.muted);
slider.oninput = () => seek(+slider.value);
document.onpointermove = (e) => {
  if (e.pointerType === "mouse") reveal();
};
document.onkeydown = (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.code === "Space") {
    e.preventDefault();
    if (!e.repeat) toggle();
    return;
  }
  if (!intro.hidden) return;
  if (e.key === "Escape") {
    menu.hidden = true;
    leave();
    reveal();
  }
  if (e.code === "KeyF") full.click();
  if (e.code === "KeyM") el("#mute").click();
  if (e.code === "ArrowRight" || e.code === "ArrowLeft") {
    e.preventDefault();
    seek(audio.currentTime + (e.code === "ArrowRight" ? 5 : -5));
  }
};
async function prepareTrack() {
  const url = audio.dataset.src;
  if (url.startsWith("data:")) {
    audio.src = url;
    return;
  }
  // Make every chapter seekable even when the edge or browser omits Range support.
  const response = await fetch(url);
  if (!response.ok) throw new Error("Audio " + response.status);
  const total = Number(response.headers.get("Content-Length")) || 7657474;
  const chunks = [];
  if (response.body?.getReader) {
    const reader = response.body.getReader();
    let loaded = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value);
      loaded += value.length;
      el("#enter span").textContent =
        "加载 " + Math.min(99, Math.round((loaded * 100) / total)) + "%";
    }
  } else chunks.push(await response.arrayBuffer());
  audio.src = URL.createObjectURL(new Blob(chunks, { type: "audio/mpeg" }));
  audio.load();
}
if (window.film) {
  Promise.all([film.ready, prepareTrack()]).then(
    () => {
      initialized = true;
      el("#enter").disabled = el("#sample").disabled = false;
      el("#enter span").textContent = "播放短片";
      film.canvas.addEventListener("webglcontextlost", (e) => {
        e.preventDefault();
        audio.pause();
      });
      film.canvas.addEventListener("webglcontextrestored", reframe);
    },
    () => {
      notice.textContent = "资源加载失败，请刷新重试。";
    },
  );
} else
  notice.textContent = "请在支持 WebGL 2 的 Safari 或 Chrome 浏览器中打开。";
// The title image is a swept family of illuminated signal traces.
function poster(t) {
  let r = Math.min(devicePixelRatio, 2),
    w = innerWidth,
    h = innerHeight,
    small = w < h;
  if (cover.width !== Math.floor(w * r) || cover.height !== Math.floor(h * r)) {
    cover.width = w * r;
    cover.height = h * r;
  }
  ctx.setTransform(r, 0, 0, r, 0, 0);
  ctx.clearRect(0, 0, w, h);
  let x0 = w * (small ? 0.54 : 0.724),
    y0 = h * (small ? 0.315 : 0.5),
    size = small
      ? Math.min(w * 0.335, h * 0.166)
      : Math.min(w * 0.19, h * 0.33);
  ctx.save();
  ctx.translate(x0, y0);
  ctx.scale(size, size);
  ctx.lineWidth = 0.7 / size;
  let grad = ctx.createLinearGradient(-1, -0.8, 0.74, 0.92);
  grad.addColorStop(0, "#a0fff1");
  grad.addColorStop(0.46, "#68e8ce");
  grad.addColorStop(0.7, "#62a8a4");
  grad.addColorStop(1, "#ffc189");
  ctx.globalCompositeOperation = "lighter";
  for (let j = 0; j < 130; j++) {
    let v = (6.283185 * j) / 130;
    ctx.beginPath();
    for (let i = 0; i <= 384; i++) {
      let u = (6.283185 * i) / 384,
        a = 2 * u + v + 0.3 * Math.sin(3 * u + 0.22 * t),
        rad =
          0.77 +
          0.31 * Math.cos(a) +
          0.09 * Math.sin(3 * u - 0.32 * t) +
          0.05 * Math.sin(5 * u + v);
      let x = rad * Math.cos(u),
        y = rad * Math.sin(u),
        z = 0.38 * Math.sin(a) + 0.19 * Math.cos(2 * u + 0.13 * t);
      let X = x * 0.86 + y * 0.36 + z * 0.4,
        Y = -x * 0.43 + y * 0.61 + z * 0.74;
      ctx.lineTo(X, Y);
    }
    ctx.strokeStyle = grad;
    ctx.globalAlpha = 0.18 + 0.16 * Math.cos(3 * v + 0.3 * t);
    ctx.stroke();
  }
  ctx.restore();
}
function frame(ms) {
  requestAnimationFrame(frame);
  if (!intro.hidden) {
    if (ms - prev > 80) {
      poster(ms * 0.001);
      prev = ms;
    }
    return;
  }
  let t = audio.currentTime,
    f = Math.floor(t * 24);
  if (f === last) return;
  last = f;
  film.draw(f / 24);
  slider.value = t;
  slider.style.setProperty("--v", (100 * t) / 319 + "%");
  el("#time").textContent = format(t) + " / 05:19";
  let i = starts.findLastIndex((a) => t >= a);
  if (menu.dataset.active !== String(i)) {
    menu.dataset.active = i;
    Array.from(menu.children).forEach((item, k) =>
      item.setAttribute("aria-current", String(i === k)),
    );
  }
  el("#chapter").textContent =
    String(i + 1).padStart(2, "0") + "　" + chapters[i] + "　⌃";
}
state();
poster(0);
requestAnimationFrame(frame);
