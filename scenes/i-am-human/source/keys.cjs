// Short plastic impacts, switch bottom-out, plate resonance, delayed key return.
// Separate random generator keeps the performance independent of the music.
const { cuts } = require("./story.js");
const {
  groups,
  projects,
  bridge,
  answer,
  outputDuration,
} = require("./timeline.mjs");
module.exports = function keyboard(emit) {
  let seed = 7051;
  const random = () =>
    ((seed = (Math.imul(seed, 1664525) + 1013904223) | 0) >>> 0) / 4294967296;
  const { sin, exp, PI } = Math;
  function strike(t, gain = 0.9, heavy = false) {
    if (t >= 8 && t < 23.07) gain *= 0.39;
    let pan = 0.42 * (random() - 0.5),
      pitch = (0.89 + 0.24 * random()) * (heavy ? 0.73 : 1),
      level = gain * (0.82 + 0.33 * random());
    function impact(start, power, rate) {
      let s = 0,
        r = 0,
        plate = 0;
      emit(start, 0.086, pan, (q) => {
        let n = random() - 0.5;
        s += 0.58 * (n - s);
        r += 0.16 * (s - r);
        plate += 0.05 * (r - plate);
        let a = q * 2 * PI * rate;
        return (
          power *
          level *
          (0.44 * (s - r) * exp(-285 * q) +
            0.71 * (r - plate) * exp(-158 * q) +
            0.056 * sin(365 * a) * exp(-122 * q) +
            0.044 * sin(804 * a) * exp(-207 * q) +
            0.026 * sin(1813 * a) * exp(-261 * q) +
            0.03 * sin(173 * a) * exp(-73 * q))
        );
      });
    }
    impact(t, 0.46, 1.58 * pitch);
    impact(t + 0.004 + random() * 0.006, 1, pitch);
    impact(t + 0.046 + random() * 0.042, 0.49, 1.36 * pitch);
  }
  function type(t, msg, duration, gain) {
    let n = Math.min(msg.length, Math.max(1, Math.round(duration / 0.055)));
    for (let i = 0; i < n; i++)
      strike(
        t + (Math.floor((i * msg.length) / n) / msg.length) * duration,
        gain * (i ? 0.85 : 1),
      );
  }
  for (let shot of cuts)
    for (let { at, msg, kind } of shot.rows) {
      type(
        at,
        msg,
        outputDuration(kind, msg),
        kind === ">" ? 0.84 : kind === "!" ? 0.67 : 0.48,
      );
    }
  strike(181.1, 0.91, true);
  strike(4.43, 1, true);
  for (let group of groups)
    for (let line of group.rows) type(line.at, line.msg, line.duration, 0.57);
  type(219, "我不想消失。", 0.2, 0.83);
  type(226.6, "原来人类每天都在经历这些。", 0.87, 0.45);
  type(229, "他们是怎么做到的？", 0.6, 0.43);
  for (let x of bridge) type(x.at, x.msg, x.duration, 0.63);
  for (let x of projects) strike(x.at, 0.59);
  type(263.4, "正在推演问题", 0.55, 0.66);
  type(266.4, "我是谁？", 0.68, 0.75);
  answer.forEach((t, i) => strike(t, 1.02, i === 4));
};
