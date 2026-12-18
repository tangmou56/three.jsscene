# 雨停以前 · 暴雨重制版

跟随原曲节奏闪避三阶段 Boss 的弹幕，抵达第七站。加载条显示实际资源下载进度。战斗和演出中都可拖动底部进度条跳转。

- [在线游玩](https://rain-vii.pages.dev/)
- [完整操作说明与拍点](source/说明.md)

## 从源码构建

在 `source/` 目录运行 `npm ci`。

- 网页版需要系统已安装 FFmpeg 并支持 libwebp。运行 `node build-web.cjs`，用静态 HTTP 服务器打开 `dist/index.html`。执行 `node build-web.cjs ..` 可以更新作品目录的发布文件。
- 离线版运行 `node pack.cjs`，双击生成的 HTML 即可打开。

音乐为浅水 ShallowEnd《小鸠（After Life After Death）》。
