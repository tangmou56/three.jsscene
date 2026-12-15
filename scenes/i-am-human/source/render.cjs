const { WebSocketServer } = require("ws"),
  fs = require("fs");
module.exports = async (p) => {
  const serv = new WebSocketServer({ host: "127.0.0.1", port: 0 });
  await new Promise((r) => serv.once("listening", r));
  const file = fs.createWriteStream("red.h264");
  let done = new Promise((r) =>
    serv.on("connection", (ws) => {
      ws.on("message", (data) => file.write(data));
      ws.on("close", () => file.end(r));
    }),
  );
  try {
    await p.evaluate(async (port) => {
      const ws = new WebSocket("ws://127.0.0.1:" + port);
      await new Promise((r) => (ws.onopen = r));
      let err;
      const enc = new VideoEncoder({
        output(chunk) {
          let a = new Uint8Array(chunk.byteLength);
          chunk.copyTo(a);
          ws.send(a);
        },
        error: (e) => {
          err = e.toString();
        },
      });
      const { draw, canvas } = film;
      const opt = {
        codec: "avc1.640033",
        width: canvas.width,
        height: canvas.height,
        bitrate: 38000000,
        framerate: 24,
        avc: { format: "annexb" },
        latencyMode: "realtime",
      };
      enc.configure(opt);
      for (let i = 0; i < 7656; i++) {
        if (err) throw new Error(err);
        draw(i / 24);
        const f = new VideoFrame(canvas, {
          timestamp: Math.round((i / 24) * 1e6),
        });
        enc.encode(f, { keyFrame: i % 48 === 0 });
        f.close();
        if (i % 480 === 0) console.log("FRAME", i, performance.now());
        while (enc.encodeQueueSize > 7 || ws.bufferedAmount > 4e6)
          await new Promise((r) => setTimeout(r, 4));
      }
      await enc.flush();
      enc.close();
      ws.close();
    }, serv.address().port);
    await done;
  } finally {
    serv.close();
  }
};
