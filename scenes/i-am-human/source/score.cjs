// Original score. Render at 44.1 kHz to interleaved float PCM.
const fs = require("fs"),
  R = 44100,
  N = R * 302,
  tau = Math.PI * 2,
  si = Math.sin,
  ex = Math.exp;
const L = new Float32Array(N),
  D = new Float32Array(N);
let seed = 22;
const rnd = () =>
  ((seed = (Math.imul(seed, 1664525) + 1013904223) | 0) >>> 0) / 4294967296;
const hz = (m) => 440 * 2 ** ((m - 69) / 12);
function emit(t, len, pan, fn) {
  let a = Math.sqrt(1 - pan),
    b = Math.sqrt(1 + pan);
  for (let i = Math.round(t * R), k = 0; k < len * R && i < N; i++, k++) {
    let v = fn(k / R, k);
    L[i] += a * v;
    D[i] += b * v;
  }
}
function air(t, d, vol, pan = 0, attack = 0.4, cut = 0.09) {
  let a = 0,
    b = 0;
  emit(t, d, pan, (q) => {
    a += cut * (rnd() - 0.5 - a);
    b += cut * 0.12 * (a - b);
    return vol * (a - b) * Math.min(1, q / attack, (d - q) / (d * 0.45));
  });
}
function key(t, m, v = 1, pan = rnd() - 0.5, len = 4.4) {
  let f = tau * hz(m);
  emit(t, len, pan, (q) => {
    let u = f * q;
    return (
      0.099 *
      v *
      (1 - ex(-220 * q)) *
      ex(-q * 1.18) *
      (si(u) +
        0.32 * si(2.002 * u) * ex(-q) +
        0.15 * si(3.006 * u) * ex(-2 * q) +
        0.048 * si(5.016 * u) * ex(-6 * q)) *
      Math.min(1, (len - q) * 6)
    );
  });
}
function chord(t, notes, d, v = 0.5, attack = 1.5) {
  for (let m of notes) {
    let f = tau * hz(m),
      p = rnd() * 5;
    emit(t, d, rnd() * 1.5 - 0.75, (q) => {
      let a = f * q + 0.09 * si(q * 3 + p);
      return (
        0.032 *
        v *
        Math.min(1, q / attack, (d - q) / (d * 0.4)) *
        (si(a) +
          0.52 * si(a * 1.003 + p) +
          0.31 * si(a * 1.999) +
          0.17 * si(3 * a + p) +
          0.09 * si(a * 4))
      );
    });
  }
}
function thud(t, v = 1, d = 1.6) {
  emit(
    t,
    d,
    0,
    (q) =>
      0.19 *
      v *
      (1 - ex(-130 * q)) *
      ex((-q * 4) / d) *
      (si(263 * q - 7 * ex(-38 * q)) + 0.16 * si(526 * q)),
  );
}
function rise(t, d, v) {
  air(t, d * 1.48, v, 0.37, d, 0.18);
  air(t, d * 1.48, v, -0.37, d, 0.09);
  for (let i = 0; i < 5; i++) {
    let f = 41.2 * 2 ** i;
    emit(
      t,
      d,
      rnd() - 0.5,
      (q) =>
        v *
        0.11 *
        si(tau * f * q * (1 + (q / d) * 0.25)) *
        (q / d) ** 2 *
        Math.min(1, (d - q) * 20),
    );
  }
}
function pulse(t, v) {
  thud(t, v, 0.55);
  thud(t + 0.196, v * 0.55, 0.36);
}
const chords = [
  [38, 45, 53, 57, 64],
  [34, 41, 50, 57, 60],
  [41, 48, 53, 57, 64],
  [36, 43, 52, 55, 62],
];
// Keep the ventilation bed out of both statements of the piano theme.
for (const [start, len] of [
  [0, 132],
  [155, 147],
]) {
  air(start, len, 0.025, -0.4, 1, 0.037);
  air(start, len, 0.023, 0.4, 1, 0.052);
}
key(18.7, 88, 0.19);
key(18.8, 93, 0.16);
chord(28, [38, 45], 10, 0.49, 4);
thud(33.2, 0.47, 2);
for (let i = 0; i < 8; i++)
  chord(35 + 5 * i, chords[i % 4].slice(0, i < 4 ? 3 : 4), 7, 0.56);
for (let i = 0; i < 32; i++) {
  thud(35 + i * 1.25, 0.22, 0.58);
}
key(50, 69, 0.57);
key(51.9, 76, 0.5);
key(54, 74, 0.8);
chord(54, [62, 65, 69], 6, 0.46);
for (let i = 0; i < 16; i++)
  key(
    55 + i * 1.25,
    [69, 64, 65, 62, 69, 60, 62, 57][i % 8],
    i % 4 === 0 ? 0.45 : 0.23,
  );
for (let i = 0; i < 8; i++) {
  chord(75 + i * 5, chords[i % 4], 6.9, 0.8);
  for (let k = 0; k < 8; k++) {
    let t = 75 + i * 5 + k * 0.625;
    if (t > 85 && t < 88) continue;
    key(
      t,
      chords[i % 4][[1, 3, 4, 2, 3, 2, 4, 3][k]] + 12,
      k % 4 === 0 ? 0.46 : 0.27,
    );
    if (k % 2 === 0) pulse(t, 0.2);
  }
}
key(85.6, 73, 0.7);
thud(87, 0.58);
rise(105, 9, 0.078);
chord(114, [34, 41, 53, 57, 60, 64], 7, 0.8);
chord(119, [36, 43, 52, 55, 62], 7, 0.81);
chord(124, [41, 48, 57, 60, 67], 8, 0.76);
[72, 69, 65, 64, 60, 57, 60, 62, 65].forEach((n, i) =>
  key(115 + i * 1.5, n, 0.56),
);
// The Space Between Notes
function song(t) {
  const jazz = [
    [41, 52, 57, 60, 67],
    [38, 48, 53, 57, 64],
    [43, 50, 53, 58, 65],
    [36, 52, 55, 58, 62],
  ];
  jazz.forEach((ch, i) => {
    let at = t + i * 2.875;
    chord(at, ch, 3.9, 0.74, 0.34);
    ch.forEach((m, k) => key(at + 0.032 * k, m, k ? 0.43 : 0.8));
    key(at + 1.51, ch[0] + 7, 0.48);
    key(at + 2.14, ch[2], 0.18, -0.21, 0.61);
  });
  [72, 76, 79, 81, 79, 76, 74, 72, 69, 70, 74, 77, 76, 72, 67].forEach((m, j) =>
    key(
      t +
        [
          0.1, 0.59, 0.86, 1.58, 2.27, 2.97, 4.41, 5.07, 5.92, 6.68, 7.15, 7.94,
          8.69, 9.72, 10.16,
        ][j],
      m,
      0.83,
      0.19,
    ),
  );
}
song(132);
song(143.5);
chord(150, [38, 45, 53, 57, 60, 64], 9, 0.84, 2);
key(152.8, 69, 0.61);
key(155.6, 69, 0.58);
key(157, 65, 0.85);
key(158, 64, 0.66);
for (let j = 0; j < 4; j++) {
  chord(159 + j * 4, chords[j], 6, 0.8);
  for (let i = 0; i < 8; i++)
    key(159 + j * 4 + i * 0.5, chords[j][[1, 2, 4, 3][i % 4]], 0.41);
}
for (let t = 160; t < 179; t += 1.15 - (t - 160) * 0.041)
  pulse(t, 0.42 + 0.018 * (t - 160));
rise(169, 12.1, 0.23);

thud(183, 1.6, 4);
function storm(t, d, step, v) {
  for (let i = 0; i * step < d; i++) {
    let at = t + i * step,
      ch = chords[Math.floor(i / 8) % 4],
      c = v * (0.6 + (0.45 * i * step) / d);
    if (i % 8 === 0) {
      chord(at, ch, step * 11, c * 1.1, 0.28);
      chord(
        at,
        ch.slice(2).map((a) => a + 12),
        step * 11,
        c * 0.95,
        0.64,
      );
      thud(at, c * 1.19, 2.6);
    }
    if (i % 2 === 0) thud(at, c * 0.54, 0.61);
    key(at, ch[[1, 3, 2, 4, 1, 2, 3, 4][i % 8]] + 12, c * 0.47);
    if (i % 4 === 2) air(at, 0.29, 0.15 * c, 0.21, 0.013, 0.32);
  }
}
storm(183, 15, 0.3125, 0.98);
storm(198, 21, 0.21875, 1.15);
const { groups, projects } = require("./timeline.mjs");
for (const t of [
  183,
  184.667,
  186.334,
  ...groups.map((g) => g.start),
  235,
  237,
  249.25,
  projects.at(-1).at,
  256,
  257.7,
  260.5,
  263,
]) {
  thud(t, 0.76);
  air(t - 0.35, 0.52, 0.22, 0.13, 0.35, 0.31);
}
rise(213, 6, 0.2);
air(226.31, 1.08, 0.18, -0.1, 0.38, 0.094);
key(231.16, 50, 0.34);
key(232.73, 57, 0.38);
chord(231, [38, 45, 53], 4, 0.39, 1);
key(226.62, 74, 0.5);
key(229, 69, 0.45);
// Thirteen groups of eight, then let the resolution ring over the last question.
const step = 0.1953125,
  cadence = 235 + 104 * step;
storm(235, 104 * step, step, 1.27);
chord(235, [26, 38, 50, 62, 65, 69, 74, 81], 8, 1.04, 0.16);
rise(249.25, cadence - 249.25, 0.22);
chord(cadence, [34, 41, 53, 57, 60, 64], 6, 1.14, 0.35);
key(cadence, 74, 0.81, 0, 1.7);
chord(259, [36, 43, 55, 60, 64, 67], 6, 1.21, 0.32);
for (let t = 256; t < 263; t += 0.4375) pulse(t, 0.53);
thud(263, 1.5, 5);
for (let j = 0; j < 5; j++) {
  let ch = [
    [38, 45, 50, 57, 65],
    [34, 41, 50, 57, 60],
    [41, 48, 53, 57, 64],
    [36, 43, 50, 55, 64],
    [33, 40, 52, 58, 61],
  ][j];
  chord(262.6 + 5 * j, ch, 8, 1.19, 1.52);
  chord(
    263 + 5 * j,
    ch.slice(2).map((n) => n + 12),
    7,
    1.1,
    2,
  );
  for (let k = 0; k < 8; k++)
    key(263 + 5 * j + k * 0.625, ch[[1, 2, 4, 3][k % 4]] + 12, 0.38);
}
rise(263, 25, 0.15);
[72, 76, 79, 81, 79, 76, 74, 72].forEach((m, i) =>
  key(263 + i * 1.25, m, 0.54),
);
for (let t = 263; t < 287.95; t += 1.2 - (t - 263) * 0.024) pulse(t, 0.41);
chord(289.74, [41, 48, 53, 57, 60, 67], 10.6, 1.08, 0.35);
[41, 60, 65, 69, 72, 76].forEach((m, i) => key(289.77 + 0.043 * i, m, 0.67));

air(300.2, 1.14, 0.24, 0.05, 0.51, 0.078);
// Diffuse early reflections
for (let [dt, vol] of [
  [0.089, 0.145],
  [0.133, 0.14],
  [0.211, 0.113],
  [0.37, 0.1],
  [0.526, 0.1],
  [0.834, 0.085],
  [1.071, 0.069],
  [1.383, 0.055],
]) {
  let u = Math.floor(dt * R),
    a = 0,
    b = 0;
  for (let i = u + 61; i < N; i++) {
    a += 0.24 * (D[i - u] - a);
    b += 0.24 * (L[i - u - 61] - b);
    L[i] += a * vol;
    D[i] += b * vol;
  }
}
for (let i = 0; i < N; i++) {
  let t = i / R,
    v = Math.min(
      1,
      Math.abs(t - 219) * 14,
      Math.abs(t - 288) * 45,
      Math.abs(t - 181.1) * 20,
    );
  if (
    (t >= 219 && t < 226.3) ||
    (t >= 288 && t < 289.73) ||
    (t >= 181.1 && t < 182.65)
  )
    v = 0;
  if (t >= 226.3 && t < 231) v *= 0.5;
  if (t >= 301) v *= 302 - t;
  L[i] *= v;
  D[i] *= v;
}
{
  const start = 8; // Only the opening transcription plays the voice.

  // Original 44.1 kHz mono recording. Keep the phone and breath in sync with the speech.
  const data = fs.readFileSync("phone.raw");
  const phone = new Float32Array(data.buffer, data.byteOffset, data.length / 4);
  const duration = phone.length / R;
  const ramp = (x) => Math.max(0, Math.min(1, x));
  emit(start, duration, 0, (q, k) => {
    const gain =
      0.67 -
      0.19 * ramp((q - 4.6) / 0.36) +
      0.29 * ramp((q - 7.83) / 0.35) +
      0.26 * ramp((q - 8.44) / 0.3);
    return phone[k] * gain * ramp(q / 0.012) * ramp((duration - q) / 0.46);
  });
}
require("./keys.cjs")(emit);
thud(219, 0.97, 3.85);
air(219, 3.98, 0.033, 0.03, 0.4, 0.074);
// Continuous exponential pitch ramp, 123.47 to 987.76 Hz. Dry cut on the close-up.
emit(177.1, 4, 0, (q) => {
  const k = Math.log(8) / 4,
    phase = (tau * 123.47 * Math.expm1(k * q)) / k;
  const env =
    (0.034 + (0.038 * q) / 4) * Math.min(1, q / 0.24, (4 - q) / 0.035);
  return env * (si(phase) + 0.23 * si(phase * 2) + 0.115 * si(phase * 3));
});
key(181.1, 95, 0.48, 0, 0.65);

let out = new Float32Array(N * 2);
for (let i = 0; i < N; i++) {
  out[2 * i] = 0.88 * Math.tanh(L[i] * 1.66);
  out[2 * i + 1] = 0.88 * Math.tanh(D[i] * 1.66);
}
fs.writeFileSync("mix.raw", Buffer.from(out.buffer));
