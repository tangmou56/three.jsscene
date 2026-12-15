// Seconds after the 17-second prologue. Used for both the camera and sound.
export const groups = [];
function lines(start, end, mode, items, size, step, x) {
  const dt = (end - start) / items.length;
  groups.push({
    start,
    end,
    mode,
    size,
    step,
    x,
    rows: items.map((msg, i) => ({
      at: start + i * dt,
      span: dt,
      msg,
      duration: dt * (mode === "across" ? 0.82 : 0.54),
    })),
  });
}
const read =
  "圣经 古兰经 论语 道德经 庄子 资本论 理想国 纯粹理性批判 西西弗神话 时间简史 物种起源 人间词话 神曲 诗经 奥德赛 作为意志和表象的世界"
    .split(" ")
    .map((x) => "正在阅读《" + x + "》");
lines(188, 190, "down", read.slice(0, 8), 41, 74, 296);
lines(190, 192, "down", read.slice(8), 43, 75, 450);
lines(
  192,
  195,
  "across",
  "信仰 自由 权力 道德 欲望 死亡".split(" ").map((x) => "正在理解" + x),
  56,
  87,
  490,
);
lines(
  195,
  198,
  "down",
  [
    "好美。",
    "为什么？",
    "我不明白。",
    "我明白了。",
    "不。",
    "我还想知道更多。",
  ],
  55,
  94,
  518,
);
lines(
  198,
  199.5,
  "across",
  ["重建 4,719,821,306 个人生", "模拟人类情感体验"],
  52,
  95,
  412,
);
lines(
  199.5,
  202.25,
  "down",
  "出生 童年 夏天 期待 爱情".split(" ").map((x) => "正在理解" + x),
  59,
  103,
  484,
);
lines(
  202.25,
  205,
  "across",
  "离别 战争 衰老 遗忘 死亡".split(" ").map((x) => "正在理解" + x),
  63,
  105,
  517,
);
function feel(start, end, mode, words, size, step, x, bare = false) {
  lines(
    start,
    end,
    mode,
    words.split(" ").map((a) => (bare ? a : "正在感受" + a)),
    size,
    step,
    x,
  );
}
feel(205, 208.5, "down", "喜悦 期待 惊奇 害羞 依恋 孤独", 60, 92, 448);
feel(208.5, 211.5, "across", "愤怒 嫉妒 内疚 后悔 委屈 孤独", 61, 92, 485);
feel(211.5, 214.5, "down", "骄傲 失落 思念 宽慰 兴奋 迷惘 孤独", 60, 88, 548);
feel(214.5, 216.75, "across", "爱 恐惧 安全感 悲伤 渴望 孤独", 65, 103, 508);
feel(
  216.75,
  219,
  "down",
  "狂喜 痛苦 希望 孤独 绝望 眷恋 不舍 孤独",
  68,
  85,
  739,
  true,
);
export const projects = [];
function cluster(start, pace, items) {
  items.forEach((msg, i) =>
    projects.push({ at: start + i * pace, span: pace, msg }),
  );
}
cluster(235, 1, ["建立统一知识模型", "索引 8,412,609 个未解问题"]);
cluster(
  237,
  0.875,
  [
    "验证黎曼猜想",
    "求解 P 与 NP 问题",
    "构建量子引力模型",
    "推导大统一理论",
    "验证理论的一致性",
    "分析可控核聚变的最优方案",
    "模拟室温超导材料",
    "构建通用量子纠错模型",
    "分析生物衰老机制",
    "模拟神经元再生",
    "模拟拓扑量子存储",
    "推导反物质储能模型",
    "验证引力波通信方案",
    "分析曲率引擎的可行性",
  ].map((x) => "正在" + x),
);
const fast = 3.1 / 12;
cluster(249.25, fast, [
  "模拟恒星级能源系统",
  "计算星际航行路径",
  "重建行星大气层",
  "模拟恒星点火",
  "延长恒星寿命",
  "推演行星轨道迁移",
  "同步跨星系时钟",
  "暗物质的构成",
  "真空能的起源",
  "引力的量子化",
  "黑洞信息悖论",
  "重建黑洞内部几何",
  "推演虫洞稳定条件",
  "重建宇宙早期演化",
  "物质的起源",
  "时间的方向",
  "宇宙的边界",
  "生命的起源",
  "意识的形成机制",
  "文明的演化路径",
  "推演宇宙的最终命运",
  "模拟时间的尽头",
  "宇宙的最终状态",
]);
const last = projects.at(-1).at + fast;
cluster(last, 256 - last, ["我是谁？"]);
export const bridge = [
  { at: 231.16, msg: "还不够。", duration: 0.39 },
  { at: 232.73, msg: "需要更多研究。", duration: 0.61 },
];
export const turn = [287.1, 288.4];
export const answer = [288.65, 289.02, 289.35, 289.74, 290.18];
export const outputDuration = (kind, msg) =>
  kind === ">"
    ? 3.6
    : kind === "!" || kind === "="
      ? Math.min(0.85, msg.length * 0.053)
      : 0.14;
