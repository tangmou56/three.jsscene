const fs = require("fs");
const data = fs.readFileSync("phone.raw");
const samples = new Float32Array(data.buffer, data.byteOffset, data.length / 4);
const wave = Array.from({ length: 145 }, (_, i) => {
  const bin = samples.subarray(
    (i * samples.length) / 145,
    ((i + 1) * samples.length) / 145,
  );
  const rms = Math.sqrt(bin.reduce((a, x) => a + x * x, 0) / bin.length);
  return +Math.max(0, rms - 0.0025).toFixed(6);
});
const peak = Math.max(...wave);
fs.writeFileSync(
  "phone.mjs",
  "export const phoneLength=" +
    samples.length / 44100 +
    "\nexport const phoneWave=" +
    JSON.stringify(wave.map((x) => +Math.sqrt(x / peak).toFixed(4))) +
    "\n",
);
