const { chromium } = require("playwright-core"),
  fs = require("fs");
async function test() {
  require("esbuild").buildSync({
    entryPoints: ["film.js"],
    bundle: true,
    loader: { ".png": "dataurl" },
    outfile: "test.js",
  });
  let br = await chromium.launch({
    channel: "chrome",
    args: [
      "--enable-gpu",
      "--ignore-gpu-blocklist",
      "--allow-file-access-from-files",
      "--autoplay-policy=no-user-gesture-required",
    ],
  });
  try {
    let p = await br.newPage({ viewport: { width: 3840, height: 1608 } });
    p.on("pageerror", console.error);
    p.on("console", (a) => console.log(a.text()));
    fs.writeFileSync(
      "test.html",
      '<meta charset="utf-8"><style>body{margin:0}canvas{width:100%}</style><canvas></canvas><script src="test.js"></script>',
    );
    await p.goto(
      "file:///" + process.cwd().replaceAll("\\", "/") + "/test.html",
    );
    await p.evaluate(() => film.ready);
    console.log(
      await p.evaluate(() => {
        let gl = film.canvas.getContext("webgl2");
        return [
          gl.getParameter(
            gl.getExtension("WEBGL_debug_renderer_info")
              .UNMASKED_RENDERER_WEBGL,
          ),
          typeof VideoEncoder,
        ];
      }),
    );
    if (process.argv[2] === "render") await require("./render.cjs")(p);
    else
      for (let t of process.argv.slice(2).map(Number)) {
        if (t === 999) {
          const png = await p.evaluate(() => {
            film.matched();
            return film.canvas.toDataURL();
          });
          fs.writeFileSync(
            "matched.png",
            Buffer.from(png.split(",")[1], "base64"),
          );
          continue;
        }
        await p.evaluate((t) => film.draw(t), t);
        await p.screenshot({ path: t + ".jpg", quality: 93 });
      }
  } finally {
    await br.close();
  }
}
test();
