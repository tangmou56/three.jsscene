// Stereo mountain wind dissolves into a ventilation plenum and a 49 Hz motor tone.
const fs = require("fs"),
  R = 44100,
  n = 17 * R * 2,
  body = fs.readFileSync("mix.raw"),
  out = new Float32Array(n + body.length / 4);
out.set(new Float32Array(body.buffer, body.byteOffset, body.length / 4), n);
const sin = Math.sin,
  tau = Math.PI * 2;
let seed = 401,
  rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647 - 0.5;
  };
function ease(q) {
  q = Math.max(0, Math.min(q, 1));
  return q * q * (3 - 2 * q);
}
for (let ch = 0; ch < 2; ch++) {
  let a = 0,
    b = 0,
    c = 0,
    h = 0,
    k = 0,
    p = 0,
    q = 0,
    y = 0,
    m = 0;
  for (let i = 0; i < R * 290; i++) {
    let t = i / R,
      u = rand();
    a += 0.019 * (u - a);
    b += 0.004 * (a - b);
    c += 0.14 * (u - c);
    h += 0.0018 * (u - h);
    let gust =
      0.72 +
      0.21 * sin(t * 1.32 + ch * 0.33) +
      0.1 * sin(t * 4.37) +
      0.06 * sin(t * 2.71);
    p += (tau * (364 + 24 * gust + 5 * sin(0.6 * t) + 0.7 * ch)) / R;
    q += (tau * (99 + 0.7 * ch + 0.3 * sin(0.3 * t))) / R;
    let wind =
      ((a - b) * 1.33 + c * 0.14 + 3.8 * h + sin(p) * 0.009 + sin(q) * 0.019) *
      gust;
    wind *=
      ease(t / 1.1) *
      (1 - ease((t - 6.7) / 0.54)) *
      (0.89 + 0.41 * ease((t - 3.9) / 0.33));
    let drone =
      (0.036 * sin(tau * 36.71 * t) +
        0.027 * sin(tau * 55 * t + ch * 0.3) +
        0.017 * sin(tau * 73.5 * t) +
        0.012 * sin(tau * 109.89 * t + ch)) *
      ease(t / 5) *
      (1 - ease((t - 11) / 6));
    let hum =
      (0.026 * sin(49.4 * t * tau + ch * 0.25) +
        0.012 * sin(99.06 * t * tau) +
        0.009 * sin(147.45 * t * tau + ch) +
        0.006 * sin(292 * t * tau) +
        0.38 * a +
        0.12 * c) *
      ease((t - 6.8) / 0.54) *
      (1 - 0.89 * ease((t - 11) / 7)) *
      (1 - ease((t - 40) / 9));
    let f = t - 6.86,
      g = t - 14.49;
    let hits =
      (f < 0
        ? 0
        : Math.exp(-2.6 * f) *
          (0.16 * sin(230 * f - 8 * Math.exp(-42 * f)) + 0.42 * a)) +
      (g < 0
        ? 0
        : Math.exp(-23 * g) * (0.045 * sin(g * 1840) + 0.21 * c) +
          0.03 * Math.exp(-3 * g) * sin(tau * 1174 * g));
    let music =
      0.046 *
        ease((t - 1.5) / 1.5) *
        (1 - ease((t - 5.5) / 4)) *
        sin(146.83 * t * tau + ch * 0.3) +
      0.023 *
        ease((t - 3.8) / 0.85) *
        (1 - ease((t - 6) / 3)) *
        sin(220.1 * t * tau);
    out[i * 2 + ch] += wind + drone + hum + hits + music;
  }
}
fs.writeFileSync("alpine.raw", Buffer.from(out.buffer));
