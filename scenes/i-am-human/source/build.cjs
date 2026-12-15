const fs = require("fs"),
  es = require("esbuild"),
  path = require("path"),
  sharp = require("sharp"),
  hash = (data) =>
    require("crypto")
      .createHash("sha256")
      .update(data)
      .digest("hex")
      .slice(0, 10);
const web = path.resolve("dist");
fs.mkdirSync(web, { recursive: true });
function asset(name, ext, data) {
  const file = name + "-" + hash(data) + "." + ext;
  fs.writeFileSync(path.join(web, file), data);
  return file;
}
async function build() {
  const assets = {};
  for (const name of ["door", "peak", "room"]) {
    const data = await sharp(name + ".png")
      .webp({ quality: name === "room" ? 96 : 91, effort: 5 })
      .toBuffer();
    assets[name + ".png"] = asset(name, "webp", data);
  }
  const film = (
    await es.build({
      entryPoints: ["film.js"],
      bundle: true,
      write: false,
      minify: true,
      legalComments: "inline",
      target: "es2022",
      plugins: [
        {
          name: "plates",
          setup(b) {
            b.onLoad({ filter: /\.png$/ }, (args) => ({
              contents:
                "export default " +
                JSON.stringify(assets[path.basename(args.path)]),
              loader: "js",
            }));
          },
        },
      ],
    })
  ).outputFiles[0].text;
  const player = es.buildSync({
    entryPoints: ["player.js"],
    bundle: true,
    write: false,
    minify: true,
    target: "es2022",
  }).outputFiles[0].text;
  const js = asset("film", "js", film);
  const score = asset("score", "mp3", fs.readFileSync("score.mp3"));
  const page = fs
    .readFileSync("index.html", "utf8")
    .replace("SCORE_DATA", score)
    .replace("<script>FILM_CODE</script>", '<script src="' + js + '"></script>')
    .replace("PLAYER_CODE", () => player)
    .replace(
      "<style>",
      Object.values(assets)
        .map((file) => '<link rel="preload" as="image" href="' + file + '">')
        .join("") + "<style>",
    )
    .replace(
      "</html>",
      "<!--\n" +
        fs.readFileSync("THREE-LICENSE.txt", "utf8") +
        "\n-->\n</html>",
    );
  fs.writeFileSync(path.join(web, "index.html"), page);
  fs.writeFileSync(
    path.join(web, "_headers"),
    "/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: no-referrer\n  X-Robots-Tag: noindex, noarchive\n  Cache-Control: public, max-age=0, must-revalidate\n",
  );
  const entry = es.buildSync({
    entryPoints: ["film.js"],
    bundle: true,
    write: false,
    minify: true,
    loader: { ".png": "dataurl" },
  }).outputFiles[0].text;
  const offline = fs
    .readFileSync("index.html", "utf8")
    .replace(
      "SCORE_DATA",
      "data:audio/mpeg;base64," +
        fs.readFileSync("score.mp3").toString("base64"),
    )
    .replace("FILM_CODE", () => entry)
    .replace("PLAYER_CODE", () => player);
  fs.writeFileSync(
    "offline.html",
    offline.replace(
      "</html>",
      "<!--\n" +
        fs.readFileSync("THREE-LICENSE.txt", "utf8") +
        "\n-->\n</html>",
    ),
  );
}
build().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
