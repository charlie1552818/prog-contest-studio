export type FormulaCategoryId = 'structure' | 'operation' | 'algorithm';
export type TopicGroupId = 'linear' | 'tree' | 'graph';

export interface FormulaItem {
  id: string;
  category: FormulaCategoryId;
  chapterLabel: string;
  name: string;
  formulaLatex: string;
  explanation: string;
  pitfall: string;
  corpusId: string;
  problemId?: string;
}

export interface CodeBlankPiece {
  code?: string;
  blank?: {
    id: string;
    label: string;
    answer: string;
    explain: string;
  };
}

export interface CodeBlankExercise {
  id: string;
  title: string;
  lang?: string;
  caption: string;
  pieces: CodeBlankPiece[];
}

export interface TopicComparisonTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface SpecialTopic {
  id: string;
  num: number;
  group: TopicGroupId;
  groupLabel: string;
  examWeight: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  keyTakeaways: Array<{ label: string; body: string }>;
  tables?: TopicComparisonTable[];
  codeBlanks?: CodeBlankExercise[];
  pitfalls: string[];
  textbookCorpusIds: string[];
  pptRef?: { docFile: string; slideNum: number; label: string };
  relatedProblemIds: string[];
  drillRule: {
    label: string;
    chapters: string[];
    pattern: string;
    maxCount: number;
  };
}

export const FORMULA_CATEGORY_META: Array<{
  id: FormulaCategoryId;
  title: string;
  subtitle: string;
}> = [
  {
    "id": "structure",
    "title": "一、复杂度、数据规模与图树定理",
    "subtitle": "时间与空间估算、主定理、树与二分图性质、网络流最小割与赛制计分公式"
  },
  {
    "id": "operation",
    "title": "二、位运算、编码边界与系统内存换算",
    "subtitle": "防溢出中点与取模、树状数组 lowbit、Sv39 虚存页表位宽、缓存行与补码偏置"
  },
  {
    "id": "algorithm",
    "title": "三、数论组合、DP 优化与并行性能公式",
    "subtitle": "裴蜀与逆元、卢卡斯与卡特兰、哈希双模、Amdahl / Roofline 与变异杀伤率"
  }
];

export const ALL_FORMULAS: FormulaItem[] = [
  {
    "id": "f-ops-budget",
    "category": "structure",
    "chapterLabel": "赛道 1–2 · 复杂度反推",
    "name": "C++ 评测机 1 秒运算预算与规模反推",
    "formulaLatex": "$$1\\text{ s} \\approx 10^8 \\sim 3 \\times 10^8\\ \\text{次基本运算}$$",
    "explanation": "由数据范围反推目标算法：$n \\le 20$ 看状压 $O(2^n n)$，$n \\le 500$ 看 $O(n^3)$，$n \\le 5000$ 看 $O(n^2)$，$n \\le 2 \\times 10^5$ 看 $O(n \\log n)$，$n \\le 10^7$ 看线性 $O(n)$。",
    "pitfall": "带取模、哈希表或递归的常数可达简单加法的 5 至 10 倍，卡线时需留足安全余量。",
    "corpusId": "corpus-0014",
    "problemId": "prob-ch1-2"
  },
  {
    "id": "f-mem-budget",
    "category": "structure",
    "chapterLabel": "赛道 1–2 · 空间估算",
    "name": "数组内存占用换算公式",
    "formulaLatex": "$$\\text{内存} = \\frac{\\text{元素总数} \\times \\text{单元素字节数}}{1024^2}\\ \\text{MB}$$",
    "explanation": "常规 256 MB 限制下，`int` 数组约可开 $6 \\times 10^7$ 项，`long long` 约 $3 \\times 10^7$ 项；线段树开 $4n$，动态开点主席树约 $n(\\log_2 n + 2)$。",
    "pitfall": "局部大数组开在函数栈内易直接爆栈 RE，大数组一律声明为全局静态数组或 `std::vector`。",
    "corpusId": "corpus-0015"
  },
  {
    "id": "f-icpc-penalty",
    "category": "structure",
    "chapterLabel": "赛道 1 · ACM-ICPC",
    "name": "ICPC / CCPC 累计罚时公式",
    "formulaLatex": "$$\\text{Penalty} = \\sum_{i \\in \\text{AC}} \\left(t_i + 20 \\times w_i\\right)$$",
    "explanation": "仅统计最终通过的题目，$t_i$ 为首次通过的比赛分钟数，$w_i$ 为该题首次通过前的错误提交次数。",
    "pitfall": "未通过的题目不计入罚时；编译错误 CE 在标准区域赛中通常不计罚时。",
    "corpusId": "corpus-0012",
    "problemId": "prob-ch1-1"
  },
  {
    "id": "f-gplt-unlock",
    "category": "structure",
    "chapterLabel": "赛道 3 · 天梯赛 GPLT",
    "name": "天梯赛个人与团队阶梯解锁门槛",
    "formulaLatex": "$$\\text{个人：}L_1 \\ge 60 \\Rightarrow \\text{计 }L_2,\\quad L_2 \\ge 25 \\Rightarrow \\text{计 }L_3$$",
    "explanation": "十人团队同理需团队 $L_1 \\ge 600$ 才解锁 $L_2$，团队 $L_2 \\ge 250$ 才解锁 $L_3$；单人满分 $100+100+90=290$。",
    "pitfall": "未过 $L_1$ 60 分线时，高阶题得分全部清零，因此开场先稳拿 $L_1$ 90 分以上。",
    "corpusId": "corpus-0064",
    "problemId": "prob-ch3-1"
  },
  {
    "id": "f-master-thm",
    "category": "structure",
    "chapterLabel": "赛道 1–2 · 分治复杂度",
    "name": "分治主定理 Master Theorem",
    "formulaLatex": "$$T(n) = a\\,T\\!\\left(\\frac{n}{b}\\right) + O(n^d) \\implies \\begin{cases} O(n^d), & d > \\log_b a \\\\ O(n^d \\log n), & d = \\log_b a \\\\ O(n^{\\log_b a}), & d < \\log_b a \\end{cases}$$",
    "explanation": "归并排序、CDQ 分治与线段树建树（$a=2, b=2, d=0 \\Rightarrow O(n)$）均由主定理直接判定。",
    "pitfall": "线段树建树合并为 $O(1)$，因此建树总复杂度是 $O(n)$ 而不是 $O(n \\log n)$。",
    "corpusId": "corpus-0016"
  },
  {
    "id": "f-tree-edges",
    "category": "structure",
    "chapterLabel": "赛道 2–3 · 图与树性质",
    "name": "树边数、度之和与森林连通块关系",
    "formulaLatex": "$$\\sum_{v \\in V} \\deg(v) = 2|E|,\\qquad |E_{\\text{forest}}| = |V| - c$$",
    "explanation": "无向图奇数度顶点必为偶数个；$c$ 棵树组成的森林恰有 $|V|-c$ 条边，欧拉回路要求连通且全偶度。",
    "pitfall": "判断图是否为树必须同时满足边数为 $n-1$ 与图连通（或无环）两个条件。",
    "corpusId": "corpus-0016"
  },
  {
    "id": "f-bipartite-konig",
    "category": "structure",
    "chapterLabel": "赛道 2 · 二分图匹配",
    "name": "二分图 König 定理与最大独立集",
    "formulaLatex": "$$\\text{最小点覆盖} = \\text{最大匹配 }M,\\qquad \\text{最大独立集} = |V| - M$$",
    "explanation": "无向图是二分图当且仅当不含奇数长度环；DAG 最小路径覆盖数等于 $|V| - M$。",
    "pitfall": "上述恒等式只对二分图成立，一般含奇环的图不能套用 König 定理。",
    "corpusId": "corpus-0017"
  },
  {
    "id": "f-maxflow-mincut",
    "category": "structure",
    "chapterLabel": "赛道 1–2 · 网络流",
    "name": "最大流最小割定理与 Dinic 复杂度",
    "formulaLatex": "$$\\text{MaxFlow}(S, T) = \\text{MinCut}(S, T),\\qquad T_{\\text{Dinic}} = O(V^2 E)$$",
    "explanation": "二分图单位容量网络中 Dinic 实际复杂度低至 $O(E\\sqrt{V})$，常用于最大权闭合子图与任务分配建模。",
    "pitfall": "Dinic 必须写当前弧优化 `cur[u]` 并在无增广时将 `dep[v]=0`，否则容易被构造图卡超时。",
    "corpusId": "corpus-0017"
  },
  {
    "id": "f-planar-euler",
    "category": "structure",
    "chapterLabel": "赛道 1–2 · 平面图",
    "name": "连通平面图欧拉公式与边数上界",
    "formulaLatex": "$$V - E + F = 2,\\qquad E \\le 3V - 6\\ (V \\ge 3)$$",
    "explanation": "说明平面图一定是稀疏图，平均度数严格小于 6，且必然存在度数不超过 5 的顶点。",
    "pitfall": "若平面图有 $c$ 个连通分量，公式修正为 $V - E + F = c + 1$。",
    "corpusId": "corpus-0014"
  },
  {
    "id": "f-lca-dist",
    "category": "structure",
    "chapterLabel": "赛道 2–3 · 树上距离",
    "name": "树上任意两点路径距离与树上差分",
    "formulaLatex": "$$\\operatorname{dist}(u, v) = d[u] + d[v] - 2\\,d[\\operatorname{LCA}(u, v)]$$",
    "explanation": "点差分给路径 $(u,v)$ 加 1：`diff[u]++, diff[v]++, diff[lca]--, diff[fa[lca]]--`；边差分则将权值压到子节点，仅 `diff[lca] -= 2`。",
    "pitfall": "区分点差分减 `lca` 与 `fa[lca]`，边差分在 `lca` 处直接减 2。",
    "corpusId": "corpus-0016"
  },
  {
    "id": "f-catalan",
    "category": "structure",
    "chapterLabel": "赛道 2 · 组合计数",
    "name": "卡特兰数通项与递推公式",
    "formulaLatex": "$$C_n = \\frac{1}{n+1}\\binom{2n}{n} = \\binom{2n}{n} - \\binom{2n}{n-1}$$",
    "explanation": "覆盖合法括号匹配数、进出栈序列数、$n$ 节点不同形态二叉树数与网格不越对角线路径数。",
    "pitfall": "大 $n$ 模质数计算需用阶乘与逆元预处理，切勿用浮点或未取模直算阶乘。",
    "corpusId": "corpus-0016"
  },
  {
    "id": "f-huffman-wpl",
    "category": "structure",
    "chapterLabel": "赛道 2–3 · 贪心树",
    "name": "哈夫曼树带权路径长度与 $k$ 叉补虚节点",
    "formulaLatex": "$$\\mathrm{WPL} = \\sum_{i=1}^{n} w_i l_i,\\qquad \\text{满 }k\\text{ 叉条件：}(n - 1) \\bmod (k - 1) = 0$$",
    "explanation": "每次合并权值最小的 $k$ 堆，$k > 2$ 时若 $(n-1)$ 不能被 $(k-1)$ 整除须先补权值为 0 的虚拟节点。",
    "pitfall": "多叉哈夫曼忘记补 0 节点会导致根节点未满，WPL 偏大。",
    "corpusId": "corpus-0071"
  },
  {
    "id": "f-binsearch-mid",
    "category": "operation",
    "chapterLabel": "赛道 1–4 · 二分模板",
    "name": "二分查找防溢出中点与左右收敛模板",
    "formulaLatex": "$$\\text{左偏：}mid = l + \\lfloor(r-l)/2\\rfloor,\\qquad \\text{右偏：}mid = l + \\lfloor(r-l+1)/2\\rfloor$$",
    "explanation": "求最小可行值配左偏中点与 `r = mid / l = mid + 1`；求最大可行值配右偏中点与 `l = mid / r = mid - 1`。",
    "pitfall": "右收敛 `l = mid` 若误用左偏中点，在 `r == l + 1` 时会死循环 TLE。",
    "corpusId": "corpus-0015",
    "problemId": "prob-ch1-2"
  },
  {
    "id": "f-fenwick-lowbit",
    "category": "operation",
    "chapterLabel": "赛道 1–2 · 树状数组",
    "name": "树状数组 `lowbit` 运算与单点/前缀更新",
    "formulaLatex": "$$\\operatorname{lowbit}(x) = x \\mathbin{\\&} (-x)$$",
    "explanation": "利用补码性质提取最低位 1：单点加沿 `i += lowbit(i)` 爬升，前缀和沿 `i -= lowbit(i)` 跳减，单次严格 $O(\\log n)$。",
    "pitfall": "树状数组下标必须从 1 开始，传入 `i = 0` 会导致 `lowbit(0) == 0` 无限死循环。",
    "corpusId": "corpus-0016"
  },
  {
    "id": "f-submask-iter",
    "category": "operation",
    "chapterLabel": "赛道 1–2 · 状压 DP",
    "name": "二进制非空子集枚举与 $O(3^n)$ 总量证明",
    "formulaLatex": "$$\\text{for } (s = m;\\ s > 0;\\ s = (s - 1) \\mathbin{\\&} m),\\qquad \\sum_{k=0}^{n}\\binom{n}{k}2^k = 3^n$$",
    "explanation": "枚举所有 $2^n$ 个掩码及其全部子集的总迭代次数恰好为 $3^n$，$n \\le 15$ 时 $3^{15} \\approx 1.4 \\times 10^7$ 可秒过。",
    "pitfall": "若需处理空集 `s = 0` 须在循环外补算或改写 `do...while`，否则 `0 - 1 & m == m` 死循环。",
    "corpusId": "corpus-0014"
  },
  {
    "id": "f-mod-safe",
    "category": "operation",
    "chapterLabel": "赛道 1–4 · 模运算",
    "name": "竞赛防负防溢出安全模运算规则",
    "formulaLatex": "$$(a - b) \\bmod M = \\big((a - b) \\bmod M + M\\big) \\bmod M$$",
    "explanation": "C++ 对负数取模仍得负数；两 64 位整数相乘模 64 位模数时强转 `__int128` 避免 64 位溢出。",
    "pitfall": "哈希比较或前缀和相减未加 `MOD` 直接导致负数下标越界 RE。",
    "corpusId": "corpus-0015"
  },
  {
    "id": "f-segtree-affine",
    "category": "operation",
    "chapterLabel": "赛道 2 · 线段树双标记",
    "name": "线段树区间乘加复合仿射下传公式",
    "formulaLatex": "$$\\text{mul}_{\\text{new}} = \\text{mul} \\cdot m,\\qquad \\text{add}_{\\text{new}} = \\text{add} \\cdot m + a$$",
    "explanation": "节点表示值变换 $x \\mapsto \\text{mul}\\cdot x + \\text{add}$，父节点下传 $(m, a)$ 时乘法同步缩放子节点的旧加标记。",
    "pitfall": "建树与下传复位时 `mul` 必须置为 1 而不是 0。",
    "corpusId": "corpus-0016",
    "problemId": "prob-ch2-2"
  },
  {
    "id": "f-monostack-dedup",
    "category": "operation",
    "chapterLabel": "赛道 2–4 · 单调栈贡献",
    "name": "子数组极值贡献拆分与等值去重边界",
    "formulaLatex": "$$\\sum_{1 \\le l \\le r \\le n} \\max(a_{l..r}) = \\sum_{i=1}^{n} a_i \\cdot (i - L_i)(R_i - i)$$",
    "explanation": "$L_i$ 为左侧首个满足 $a_{L_i} > a_i$ 的下标，$R_i$ 为右侧首个满足 $a_{R_i} \\ge a_i$ 的下标，一严一宽保证重复最大值只算一次。",
    "pitfall": "两侧同用 `>` 会重复计算，同用 `>=` 会漏算含重复极值的区间。",
    "corpusId": "corpus-0077",
    "problemId": "prob-ch4-2"
  },
  {
    "id": "f-signed-div-shift",
    "category": "operation",
    "chapterLabel": "赛道 6 · 编译器后端",
    "name": "有符号整数除以 $2^k$ 无分支偏置右移公式",
    "formulaLatex": "$$x / 2^k = \\Big(x + \\big((x \\gg 31) \\mathbin{\\&} (2^k - 1)\\big)\\Big) \\gg k$$",
    "explanation": "修正补码算术右移对负数向下取整与 C/SysY 除法向零截断之间的差 1 偏移。",
    "pitfall": "对负奇数直接写 `x >> 1` 会产生错误商，例如 `(-1) >> 1 = -1` 而 `(-1)/2 = 0`。",
    "corpusId": "corpus-0091",
    "problemId": "prob-ch6-2"
  },
  {
    "id": "f-sv39-vpn",
    "category": "operation",
    "chapterLabel": "赛道 6 · OS Sv39 虚存",
    "name": "RISC-V Sv39 三级页表虚拟地址切分",
    "formulaLatex": "$$39\\text{ bit} = \\underbrace{9}_{\\text{VPN}[2]} + \\underbrace{9}_{\\text{VPN}[1]} + \\underbrace{9}_{\\text{VPN}[0]} + \\underbrace{12}_{\\text{Offset (4KB)}}$$",
    "explanation": "每页 4096 字节对应 12 位页内偏移，每级页表含 $2^9 = 512$ 个 8 字节页表项 PTE，恰好占满 1 个物理页。",
    "pitfall": "64 位高 25 位（bit 63..39）必须全部等于 bit 38 的符号扩展，否则直接触发 Page Fault。",
    "corpusId": "corpus-0090",
    "problemId": "prob-ch6-1"
  },
  {
    "id": "f-cache-line",
    "category": "operation",
    "chapterLabel": "赛道 7 · 并行访存",
    "name": "缓存行对齐与 2D 网格步长索引映射",
    "formulaLatex": "$$\\text{Cache Line} = 64\\text{ B} = 8 \\times \\text{double} = 16 \\times \\text{float}$$",
    "explanation": "C/C++ 行主序下最内层循环必须沿最末维连续步长为 1 访问，避免跨行跳跃导致硬件预取器失效。",
    "pitfall": "多线程频繁写入同一 64 字节行内不同下标会触发伪共享，引发多核负加速。",
    "corpusId": "corpus-0097",
    "problemId": "prob-ch7-2"
  },
  {
    "id": "f-stack-align16",
    "category": "operation",
    "chapterLabel": "赛道 8 · Pwn 栈对齐",
    "name": "x86-64 ABI 函数调用 16 字节栈对齐约束",
    "formulaLatex": "$$\\text{执行 }\\texttt{call}\\text{ 前 } \\mathrm{RSP} \\equiv 0 \\pmod{16},\\quad \\text{进入被调函数时 } \\mathrm{RSP} \\equiv 8 \\pmod{16}$$",
    "explanation": "glibc 的 `system` / `printf` 使用 SSE `movaps` 对齐访存指令，ROP 链未满足 16 字节对齐将直接触发 SIGSEGV。",
    "pitfall": "在 `pop rdi` 前插入一条单独 `ret` gadget 是最快的 8 字节奇偶校准手段。",
    "corpusId": "corpus-0106",
    "problemId": "prob-ch8-1"
  },
  {
    "id": "f-codecraft-token",
    "category": "operation",
    "chapterLabel": "赛道 5 · 华为软挑",
    "name": "2025 磁盘连续读取令牌递减递推式",
    "formulaLatex": "$$c_1 = 64,\\qquad c_{k} = \\max\\!\\left(16,\\ \\lceil 0.8 \\times c_{k-1} \\rceil\\right)$$",
    "explanation": "连续执行 `Read` 时单格耗时从 64 迅速降至 52、42、34、28、23、19、16，保持连击可成倍放大吞吐。",
    "pitfall": "一旦插入一次 `Pass` 或 `Jump`，下一次 `Read` 立刻重置回 64 令牌冷启动。",
    "corpusId": "corpus-0085",
    "problemId": "prob-ch5-1"
  },
  {
    "id": "f-mutation-score",
    "category": "operation",
    "chapterLabel": "赛道 9 · 软件测试",
    "name": "PITest 变异测试杀伤率评分公式",
    "formulaLatex": "$$\\text{Mutation Score} = \\frac{\\text{Killed Mutants}}{\\text{Total Generated Mutants}} \\times 100\\%$$",
    "explanation": "变异体只在测试执行到变异语句且至少一条断言结果发生变化时才被标记为 Killed。",
    "pitfall": "行覆盖 100% 但缺乏精确断言时，大量变异体处于 Survived 状态导致总分偏低。",
    "corpusId": "corpus-0111",
    "problemId": "prob-ch9-1"
  },
  {
    "id": "f-exgcd-bezout",
    "category": "algorithm",
    "chapterLabel": "赛道 1–2 · 数论基础",
    "name": "裴蜀定理与扩展欧几里得递归回代",
    "formulaLatex": "$$a x + b y = \\gcd(a, b),\\qquad x = y',\\ y = x' - \\lfloor a/b \\rfloor y'$$",
    "explanation": "通解为 $x = x_0 + k(b/g),\\ y = y_0 - k(a/g)$；同时用于求一般互质模数逆元与 RSA 共模攻击。",
    "pitfall": "系数 `x, y` 中间值在 `a, b` 较大时可能溢出 32 位，一律使用 `long long`。",
    "corpusId": "corpus-0016",
    "problemId": "prob-ch2-1"
  },
  {
    "id": "f-fermat-euler",
    "category": "algorithm",
    "chapterLabel": "赛道 1–2 · 模幂降幂",
    "name": "费马小定理与扩展欧拉降幂公式",
    "formulaLatex": "$$a^{p-1} \\equiv 1 \\pmod p,\\qquad a^b \\equiv a^{(b \\bmod \\varphi(m)) + \\varphi(m)} \\pmod m\\ (b \\ge \\varphi(m))$$",
    "explanation": "质数模逆元 $a^{-1} \\equiv a^{p-2} \\pmod p$；当指数 $b$ 巨大且底数与模数未必互质时，用扩展欧拉定理降幂。",
    "pitfall": "仅当 $b \\ge \\varphi(m)$ 才加 $\\varphi(m)$，若 $b < \\varphi(m)$ 直接计算 $a^b \\bmod m$。",
    "corpusId": "corpus-0016"
  },
  {
    "id": "f-lucas-comb",
    "category": "algorithm",
    "chapterLabel": "赛道 1–2 · 组合计数",
    "name": "阶乘逆元组合数与 Lucas 定理",
    "formulaLatex": "$$\\binom{n}{m} \\equiv \\binom{n \\bmod p}{m \\bmod p}\\binom{\\lfloor n/p \\rfloor}{\\lfloor m/p \\rfloor} \\pmod p$$",
    "explanation": "大模数小 $n$ 预处理 $O(n)$ 阶乘与逆元；当 $n, m \\le 10^{18}$ 且质数模 $p \\le 10^5$ 时用 Lucas 定理按 $p$ 进制拆分。",
    "pitfall": "若 $n \\bmod p < m \\bmod p$，对应组合数直接为 0。",
    "corpusId": "corpus-0017"
  },
  {
    "id": "f-string-hash",
    "category": "algorithm",
    "chapterLabel": "赛道 1–2 · 字符串",
    "name": "多项式滚动哈希子串 $O(1)$ 提取公式",
    "formulaLatex": "$$H(l, r) = \\big(H[r] - H[l-1] \\cdot B^{r-l+1}\\big) \\bmod M$$",
    "explanation": "配合双质数模数（如 $10^9+7$ 与 $10^9+9$）与随机底数 $B$，将生日攻击碰撞概率压低至可忽略水平。",
    "pitfall": "Codeforces 存在专门针对固定单模数 `unsigned long long` 自然溢出的反哈希卡测数据，大赛必用双模或随机底数。",
    "corpusId": "corpus-0016"
  },
  {
    "id": "f-kmp-pi",
    "category": "algorithm",
    "chapterLabel": "赛道 1–3 · 字符串匹配",
    "name": "KMP 前缀函数 $\\pi[i]$ 与最小循环节定理",
    "formulaLatex": "$$\\text{最小循环节长度 } T = n - \\pi[n - 1]$$",
    "explanation": "前缀函数 $\\pi[i]$ 表示子串 $s[0..i]$ 最长相等真前后缀长度；若 $T \\mid n$，则 $s$ 由长为 $T$ 的串完整重复构成。",
    "pitfall": "区分 0-based `pi[]` 与教材 1-based `next[]`，写模板固定采用一套下标习惯不混用。",
    "corpusId": "corpus-0016"
  },
  {
    "id": "f-dijkstra-comp",
    "category": "algorithm",
    "chapterLabel": "赛道 1–4 · 最短路",
    "name": "堆优化 Dijkstra 与 Bellman-Ford / SPFA 适用边界",
    "formulaLatex": "$$T_{\\text{Dijkstra}} = O\\big((V + E)\\log V\\big),\\qquad T_{\\text{BF}} = O(VE)$$",
    "explanation": "非负权图一律用堆优化 Dijkstra 并配合延迟删除判断 `if (d > dist[u]) continue;`；负权边检测负环用 Bellman-Ford / SPFA。",
    "pitfall": "有负权边时不可用 Dijkstra；无负权图慎用 SPFA，易被网格图卡成 $O(VE)$。",
    "corpusId": "corpus-0014",
    "problemId": "prob-ch3-1"
  },
  {
    "id": "f-tarjan-scc",
    "category": "algorithm",
    "chapterLabel": "赛道 1–2 · 图连通性",
    "name": "Tarjan 强连通分量与割点判定条件",
    "formulaLatex": "$$\\text{SCC 根：}low[u] = dfn[u],\\qquad \\text{非根割点：}\\exists v,\\ low[v] \\ge dfn[u]$$",
    "explanation": "有向图缩点后必成 DAG，可在缩点图上直接做拓扑 DP；无向图桥判定为严格大于 $low[v] > dfn[u]$。",
    "pitfall": "有向图更新 `low[u]` 仅对仍在栈中的节点 `inStack[v]` 生效，已弹出的横向边节点绝不可更新。",
    "corpusId": "corpus-0016"
  },
  {
    "id": "f-knapsack-01",
    "category": "algorithm",
    "chapterLabel": "赛道 1–4 · 动态规划",
    "name": "0/1 背包与完全背包滚动数组遍历方向",
    "formulaLatex": "$$0/1\\text{ 背包：}j = V \\downarrow w_i,\\qquad \\text{完全背包：}j = w_i \\uparrow V$$",
    "explanation": "逆序保证每种物品在当前轮次最多转移一次；正序允许同种物品在同一轮次重复叠加。",
    "pitfall": "求恰好装满时初始化 `dp[0] = 0`，其余置为 $-\\infty$；求不超过容量时全部初始化为 `0`。",
    "corpusId": "corpus-0014"
  },
  {
    "id": "f-nim-xor",
    "category": "algorithm",
    "chapterLabel": "赛道 1–2 · 组合博弈",
    "name": "Nim 博弈与 Sprague-Grundy 定理",
    "formulaLatex": "$$\\operatorname{SG}(G_1 + G_2) = \\operatorname{SG}(G_1) \\oplus \\operatorname{SG}(G_2),\\quad \\operatorname{SG}(u) = \\operatorname{mex}\\{ \\operatorname{SG}(v) \\}$$",
    "explanation": "多独立子博弈总状态必败当且仅当全部子博弈 SG 异或和为 0；不熟的公平博弈题可先打表找 SG 周期规律。",
    "pitfall": "反常博弈 Misère Nim 不能直接判异或为 0，当全堆 $\\le 1$ 时胜负反转。",
    "corpusId": "corpus-0014"
  },
  {
    "id": "f-amdahl-roofline",
    "category": "algorithm",
    "chapterLabel": "赛道 7 · 并行计算 PAC",
    "name": "Amdahl 并行加速比与 Roofline 性能上界",
    "formulaLatex": "$$S(p) = \\frac{1}{(1-f) + f/p},\\qquad P_{\\max} = \\min\\big(P_{\\text{peak}},\\ B_{\\text{mem}} \\times I\\big)$$",
    "explanation": "$f$ 为可并行部分占比，$I$ 为算术强度（FLOP/Byte）；任何未消除的串行比例 $1-f$ 都会死锁多核扩展上限。",
    "pitfall": "在 576 核集群上即使仅残留 1% 串行代码，理论最大加速比也无法超过 100 倍。",
    "corpusId": "corpus-0101",
    "problemId": "prob-ch7-1"
  },
  {
    "id": "f-rsa-common-mod",
    "category": "algorithm",
    "chapterLabel": "赛道 8 · CTF 密码学",
    "name": "RSA 共模攻击与欧拉定理加解密恒等式",
    "formulaLatex": "$$e d \\equiv 1 \\pmod{\\varphi(N)},\\qquad s_1 e_1 + s_2 e_2 = 1 \\implies c_1^{s_1} c_2^{s_2} \\equiv m \\pmod N$$",
    "explanation": "欧拉函数 $\\varphi(pq) = (p-1)(q-1)$；共模且公钥互质时直接用 `exgcd` 无需分解 $N$ 即可还原明文。",
    "pitfall": "遇到负数 $s_i$ 需先求密文模 $N$ 逆元再做正整数次幂。",
    "corpusId": "corpus-0106",
    "problemId": "prob-ch8-2"
  },
  {
    "id": "f-inclusion-exclusion",
    "category": "algorithm",
    "chapterLabel": "赛道 1–2 · 组合计数",
    "name": "容斥原理一般形式与错排计数",
    "formulaLatex": "$$\\left|\\bigcup_{i=1}^{m} A_i\\right| = \\sum_{\\emptyset \\ne S \\subseteq [m]} (-1)^{|S|-1} \\left|\\bigcap_{i \\in S} A_i\\right|$$",
    "explanation": "解决至少满足若干限制或恰好不违反限制的计数问题，常结合二进制枚举、DP 容斥系数或莫比乌斯函数。",
    "pitfall": "注意交集为空与全集补集时的正负号方向，建议小数据暴力验算符号。",
    "corpusId": "corpus-0017"
  }
];

export const SPECIAL_TOPICS: SpecialTopic[] = [
  {
    "id": "topic-binsearch-greedy",
    "num": 1,
    "group": "tree",
    "groupLabel": "算法专题 · 思维与二分",
    "examWeight": "ICPC / 百度之星高频",
    "title": "二分答案单调性判定与反悔贪心堆模型",
    "shortTitle": "二分答案与反悔贪心",
    "subtitle": "把极小化最大值问题化为线性验证，并用优先队列动态维护最优替换集合",
    "keyTakeaways": [
      {
        "label": "左右收敛两套唯一不变式",
        "body": "找**最小**可行值用左偏 `mid = l + ((r - l) >> 1)` 配 `if (ok(mid)) r = mid; else l = mid + 1;`；找**最大**可行值用右偏 `mid = l + ((r - l + 1) >> 1)` 配 `if (ok(mid)) l = mid; else r = mid - 1;`。"
      },
      {
        "label": "实数二分固定迭代次数",
        "body": "浮点二分不要写 `while (r - l > eps)`（大数下 `eps` 可能小于浮点最小间距导致死循环），统一改为固定循环 80 至 100 次。"
      },
      {
        "label": "反悔贪心核心不变量",
        "body": "截止时间调度按截止期升序遍历，超期时弹出已选集合中耗时最大的任务，保持完成总数不变而消耗时间严格变小。"
      }
    ],
    "tables": [
      {
        "title": "二分答案两类收敛模板对照",
        "headers": [
          "目标类型",
          "中点公式",
          "满足 `ok(mid)` 时",
          "不满足时"
        ],
        "rows": [
          [
            "最小可行值",
            "`l + ((r - l) >> 1)`",
            "`r = mid`",
            "`l = mid + 1`"
          ],
          [
            "最大可行值",
            "`l + ((r - l + 1) >> 1)`",
            "`l = mid`",
            "`r = mid - 1`"
          ],
          [
            "浮点连续域",
            "`(l + r) * 0.5`（循环 100 次）",
            "按单调性收紧一侧",
            "收紧另一侧"
          ]
        ]
      }
    ],
    "codeBlanks": [
      {
        "id": "cb-binsearch",
        "title": "最大化最小值二分模板与反悔堆核心行",
        "lang": "cpp",
        "caption": "点击金橙色空槽自测右偏防死循环中点与大根堆反悔弹出逻辑",
        "pieces": [
          {
            "code": "long long lo = 0, hi = 1e14;\nwhile (lo < hi) {\n    long long mid = "
          },
          {
            "blank": {
              "id": "b1",
              "label": "右偏中点防死循环",
              "answer": "lo + ((hi - lo + 1) >> 1)",
              "explain": "配合 lo = mid 收敛最大可行值时必须上取整，否则 hi == lo + 1 时 mid == lo 死循环。"
            }
          },
          {
            "code": ";\n    if (check(mid)) "
          },
          {
            "blank": {
              "id": "b2",
              "label": "满足条件收紧下界",
              "answer": "lo = mid;",
              "explain": "当前 mid 可行且目标求最大值，故将可行值保留在下界。"
            }
          },
          {
            "code": "\n    else "
          },
          {
            "blank": {
              "id": "b3",
              "label": "不满足时排除 mid",
              "answer": "hi = mid - 1;",
              "explain": "mid 不可行，上界严格收缩到 mid - 1。"
            }
          },
          {
            "code": "\n}\n"
          }
        ]
      }
    ],
    "pitfalls": [
      "下界 `lo` 忘记设成单元素极值导致验证函数漏判非法单段。",
      "求和或乘法未提前转 `long long` 导致上界溢出变负数。"
    ],
    "textbookCorpusIds": [
      "corpus-0014",
      "corpus-0015",
      "corpus-0077"
    ],
    "relatedProblemIds": [
      "prob-ch1-2",
      "prob-ch4-1"
    ],
    "drillRule": {
      "label": "二分与贪心",
      "chapters": [
        "ch1",
        "ch2",
        "ch4"
      ],
      "pattern": "二分|贪心|单调|binary|greedy",
      "maxCount": 25
    }
  },
  {
    "id": "topic-graph-dijkstra-tarjan",
    "num": 2,
    "group": "tree",
    "groupLabel": "算法专题 · 图论与连通性",
    "examWeight": "ICPC / GPLT 必考重镇",
    "title": "多标尺 Dijkstra、Tarjan 缩点与二分图网络流建模",
    "shortTitle": "图论最短路与连通性",
    "subtitle": "掌握堆优化延迟删除、多标尺计数防错、SCC 缩点转 DAG 与 Dinic 当前弧优化",
    "keyTakeaways": [
      {
        "label": "Dijkstra 延迟删除铁律",
        "body": "堆顶弹出 `(d, u)` 后第一行必须写 `if (d > dist[u]) continue;`，否则同一节点可能被反复展开退化为指数级超时。"
      },
      {
        "label": "天梯赛多标尺等距累加",
        "body": "在 `dist[u] + w == dist[v]` 分支里无条件执行 `cnt[v] += cnt[u]`，不能把它放进次级权值更优的 `if` 内部。"
      },
      {
        "label": "Tarjan 栈内判定",
        "body": "有向图强连通分量遍历邻边 `(u, v)` 时，未访问递归更新 `low[u] = min(low[u], low[v])`，已访问仅当 `inStack[v]` 才用 `dfn[v]` 更新。"
      }
    ],
    "tables": [
      {
        "title": "竞赛图论算法快速选型表",
        "headers": [
          "问题特征",
          "首选算法",
          "复杂度",
          "关键防坑"
        ],
        "rows": [
          [
            "非负权单源最短路",
            "堆优化 Dijkstra",
            "$O((V+E)\\log V)$",
            "必写 `if (d > dist[u]) continue;`"
          ],
          [
            "含负权 / 判负环",
            "Bellman-Ford / SPFA",
            "$O(VE)$",
            "入队次数 $\\ge V$ 即存在负环"
          ],
          [
            "全源最短路 $V \\le 500$",
            "Floyd-Warshall",
            "$O(V^3)$",
            "中转点 `k` 必须在最外层循环"
          ],
          [
            "有向图环缩为 DAG",
            "Tarjan SCC",
            "$O(V+E)$",
            "必须判断 `inStack[v]`"
          ],
          [
            "最大匹配 / 最小割",
            "Dinic 网络流",
            "$O(E\\sqrt{V}) \\sim O(V^2E)$",
            "必须加当前弧优化 `cur[u]`"
          ]
        ]
      }
    ],
    "codeBlanks": [
      {
        "id": "cb-dijkstra-tarjan",
        "title": "多标尺 Dijkstra 核心松弛逻辑挖空",
        "lang": "cpp",
        "caption": "点击空槽验证延迟删除与等距路径计数顺序",
        "pieces": [
          {
            "code": "while (!pq.empty()) {\n    auto [d, u] = pq.top(); pq.pop();\n    if ("
          },
          {
            "blank": {
              "id": "d1",
              "label": "过期状态跳过",
              "answer": "d > dist[u]",
              "explain": "优先队列中可能残留节点 u 的旧较大距离，必须直接丢弃确保每个节点仅松弛邻边一次。"
            }
          },
          {
            "code": ") continue;\n    for (auto [v, w] : adj[u]) {\n        if (d + w < dist[v]) {\n            dist[v] = d + w;\n            "
          },
          {
            "blank": {
              "id": "d2",
              "label": "严格更短继承路径数",
              "answer": "cnt[v] = cnt[u];",
              "explain": "发现更短距离时，旧最短路径条数作废，直接继承起点到 u 的条数。"
            }
          },
          {
            "code": "\n            team[v] = team[u] + val[v];\n            pq.push({dist[v], v});\n        } else if (d + w == dist[v]) {\n            "
          },
          {
            "blank": {
              "id": "d3",
              "label": "等距必须先累加条数",
              "answer": "cnt[v] += cnt[u];",
              "explain": "无论次级权值 team 是否刷新，最短路条数必须累加，切不可放进下面的 if 中。"
            }
          },
          {
            "code": "\n            if (team[u] + val[v] > team[v]) team[v] = team[u] + val[v];\n        }\n    }\n}\n"
          }
        ]
      }
    ],
    "pitfalls": [
      "Floyd 三层循环把中转点 `k` 错写到最内层导致松弛失效。",
      "无向图判桥忘传父边编号导致重边被误判为桥。"
    ],
    "textbookCorpusIds": [
      "corpus-0014",
      "corpus-0016",
      "corpus-0072"
    ],
    "relatedProblemIds": [
      "prob-ch3-1"
    ],
    "drillRule": {
      "label": "图论与最短路",
      "chapters": [
        "ch1",
        "ch2",
        "ch3",
        "ch4"
      ],
      "pattern": "最短路|Dijkstra|Tarjan|图|树|BFS|DFS|网络流|拓扑",
      "maxCount": 25
    }
  },
  {
    "id": "topic-ds-segtree-dsu",
    "num": 3,
    "group": "tree",
    "groupLabel": "算法专题 · 数据结构",
    "examWeight": "ICPC 银牌分水岭",
    "title": "线段树双懒标记、树状数组与带权并查集",
    "shortTitle": "线段树、树状数组与并查集",
    "subtitle": "区间维护三大主力工具的常数权衡、仿射懒标记下传与路径压缩",
    "keyTakeaways": [
      {
        "label": "区间结构三选一",
        "body": "单点改前缀查用树状数组（代码 10 行常数极小）；静态 RMQ 用 ST 表（$O(1)$ 查询）；通用区间改查与二分用线段树。"
      },
      {
        "label": "双标记先乘后加",
        "body": "维护 `mul` 与 `add` 时先用 `m` 同步缩放 `sum`、`mul` 与 `add`，再加 `a * len` 与 `a`，复位时 `mul = 1, add = 0`。"
      },
      {
        "label": "并查集双优化",
        "body": "路径压缩加按秩合并单次均摊 $O(\\alpha(n))$；可撤销并查集（线段树分治）只能按秩合并不能路径压缩。"
      }
    ],
    "codeBlanks": [
      {
        "id": "cb-segtree-dsu",
        "title": "线段树仿射下传与树状数组 lowbit 核心挖空",
        "lang": "cpp",
        "caption": "点击空槽自测双懒标记更新与树状数组跳转步长",
        "pieces": [
          {
            "code": "void apply(int u, int len, i64 m, i64 a) {\n    sum[u] = (sum[u] * m + a * len) % MOD;\n    mul[u] = (mul[u] * m) % MOD;\n    add[u] = "
          },
          {
            "blank": {
              "id": "s1",
              "label": "同步缩放旧加标记",
              "answer": "(add[u] * m + a) % MOD",
              "explain": "由仿射函数复合 m(mul*x + add) + a 得出乘法必须同时乘到旧的 add 上。"
            }
          },
          {
            "code": ";\n}\nvoid bit_add(int i, i64 v) {\n    for (; i <= n; i += "
          },
          {
            "blank": {
              "id": "s2",
              "label": "树状数组步长",
              "answer": "i & -i",
              "explain": "补码 lowbit(i) 提取最低位 1，沿父节点向上爬升；注意下标 i 必须从 1 开始。"
            }
          },
          {
            "code": ") bit[i] += v;\n}\n"
          }
        ]
      }
    ],
    "pitfalls": [
      "线段树数组大小错开成 `2 * n` 导致下标越界 RE（必须至少 `4 * n`）。",
      "树状数组传入下标 0 造成 `0 & 0 == 0` 无限死循环。"
    ],
    "textbookCorpusIds": [
      "corpus-0016",
      "corpus-0017"
    ],
    "relatedProblemIds": [
      "prob-ch2-2"
    ],
    "drillRule": {
      "label": "数据结构专项",
      "chapters": [
        "ch1",
        "ch2",
        "ch3"
      ],
      "pattern": "线段树|树状数组|并查集|堆|单调栈|ST|平衡树|链表",
      "maxCount": 25
    }
  },
  {
    "id": "topic-dp-math-string",
    "num": 4,
    "group": "tree",
    "groupLabel": "算法专题 · DP、数论与字符串",
    "examWeight": "CCPC / 百度之星核心",
    "title": "树形与状压 DP、扩展欧几里得与 KMP 前缀函数",
    "shortTitle": "DP、数论与字符串",
    "subtitle": "打通树形换根、非空子集 $O(3^n)$ 转移、逆元同余与线性字符串匹配",
    "keyTakeaways": [
      {
        "label": "树形 DP 换根两遍 DFS",
        "body": "第一遍自底向上算出以 1 为根的子树大小 `sz[u]` 和初始答案，第二遍自顶向下利用父节点扣除当前子树贡献推出每个点作根的结果。"
      },
      {
        "label": "质数模与合数模逆元分界",
        "body": "模数 $p$ 为质数用费马小定理 $a^{p-2} \\bmod p$；模数 $m$ 为合数但 $\\gcd(a, m)=1$ 时必须用 `exgcd` 求逆元。"
      },
      {
        "label": "KMP 均摊线性证明",
        "body": "指针 `j` 每轮外循环至多加 1，内层 `while` 每次回退严格减小 `j`，因此总回退次数不超过 $n$，严格 $O(n)$。"
      }
    ],
    "codeBlanks": [
      {
        "id": "cb-kmp-exgcd",
        "title": "KMP 前缀函数与 ExGCD 核心代码挖空",
        "lang": "cpp",
        "caption": "点击空槽自测 KMP 失配回跳条件与扩展欧几里得回代式",
        "pieces": [
          {
            "code": "vector<int> pi(n, 0);\nfor (int i = 1, j = 0; i < n; ++i) {\n    while (j > 0 && s[i] != s[j]) j = "
          },
          {
            "blank": {
              "id": "k1",
              "label": "失配回跳位置",
              "answer": "pi[j - 1]",
              "explain": "已匹配长为 j 的前缀 s[0..j-1]，次长相等真前后缀长度存放在 pi[j - 1]。"
            }
          },
          {
            "code": ";\n    if (s[i] == s[j]) ++j;\n    pi[i] = j;\n}\ni64 exgcd(i64 a, i64 b, i64 &x, i64 &y) {\n    if (!b) { x = 1; y = 0; return a; }\n    i64 g = exgcd(b, a % b, y, x);\n    y -= "
          },
          {
            "blank": {
              "id": "k2",
              "label": "回代系数更新",
              "answer": "(a / b) * x",
              "explain": "利用参数交换传入 (y, x) 后，新 x 已经等于旧 y'，只需把新 y 减去 (a / b) * x。"
            }
          },
          {
            "code": ";\n    return g;\n}\n"
          }
        ]
      }
    ],
    "pitfalls": [
      "多组测试数据时忘记清空 DP 数组或把无穷大设成 `0x7fffffff` 导致加法溢出变负。",
      "字符串单哈希被 Codeforces 针对性数据卡冲突，改用双质数模数或随机底数。"
    ],
    "textbookCorpusIds": [
      "corpus-0016",
      "corpus-0017",
      "corpus-0077"
    ],
    "relatedProblemIds": [
      "prob-ch2-1",
      "prob-ch4-2"
    ],
    "drillRule": {
      "label": "DP数论字符串",
      "chapters": [
        "ch1",
        "ch2",
        "ch4"
      ],
      "pattern": "DP|动态规划|背包|数论|逆元|素数|KMP|字符串|哈希|博弈",
      "maxCount": 25
    }
  },
  {
    "id": "topic-codecraft-engine",
    "num": 5,
    "group": "graph",
    "groupLabel": "工程专题 · 华为软挑",
    "examWeight": "华为软挑工业打榜核心",
    "title": "逐帧交互调度、磁盘连续分区与时空寻路框架",
    "shortTitle": "华为软挑调度与寻路",
    "subtitle": "从首日 Baseline 到离线回测、磁头令牌优化与多智能体无冲突路径规划",
    "keyTakeaways": [
      {
        "label": "逐帧交互三铁律",
        "body": "固定每帧结束 `fflush(stdout)`、严控单帧耗时低于时间片预算、热路径改用静态扁平数组零 `new/delete` 分配。"
      },
      {
        "label": "2025 对象存储核心抓手",
        "body": "按 Tag 读写潮汐划分专属连续区间，让磁头优先保持 16 令牌连续 Read 状态，主动放弃即将超时的低价值请求。"
      },
      {
        "label": "2024 多机器人无撞寻路",
        "body": "三维时空预约表必须同时拦截同格顶点冲突和相邻两格互换位置的边对穿冲突。"
      }
    ],
    "codeBlanks": [
      {
        "id": "cb-codecraft",
        "title": "时空寻路冲突检测与交互刷新关键代码挖空",
        "lang": "cpp",
        "caption": "点击空槽自测顶点冲突加边对穿冲突检测表达式",
        "pieces": [
          {
            "code": "bool canMove(int t, int x, int y, int nx, int ny) {\n    if (occupied[t + 1][nx][ny] != -1) return false; // 顶点冲突\n    int other = occupied[t][nx][ny];\n    if (other != -1 && "
          },
          {
            "blank": {
              "id": "c1",
              "label": "拦截相向对穿边冲突",
              "answer": "occupied[t + 1][x][y] == other",
              "explain": "若另一台机器人 other 在 t 时刻占目标格且在 t+1 时刻移到当前格，两者在边上迎面相撞。"
            }
          },
          {
            "code": ") return false;\n    return true;\n}\n// 帧末务必执行: "
          },
          {
            "blank": {
              "id": "c2",
              "label": "实时交互刷新输出",
              "answer": "cout.flush();",
              "explain": "标准输出默认全缓冲，不显式 flush 会导致判题器死等超时。"
            }
          },
          {
            "code": "\n"
          }
        ]
      }
    ],
    "pitfalls": [
      "只在单组官方样例上调参导致复赛换分布后分数断崖下跌。",
      "输出缓冲区未刷新导致本地运行正常、上线交互直接 TLE。"
    ],
    "textbookCorpusIds": [
      "corpus-0083",
      "corpus-0084",
      "corpus-0085",
      "corpus-0086"
    ],
    "relatedProblemIds": [
      "prob-ch5-1",
      "prob-ch5-2"
    ],
    "drillRule": {
      "label": "华为软挑专项",
      "chapters": [
        "ch5"
      ],
      "pattern": ".*",
      "maxCount": 15
    }
  },
  {
    "id": "topic-nscscc-systems",
    "num": 6,
    "group": "graph",
    "groupLabel": "系统专题 · NSCSCC 四大赛道",
    "examWeight": "NSCSCC 国家级一级核心",
    "title": "OS Sv39/COW、SysY SSA 编译、Rucbase 数据库与 LA32R CPU",
    "shortTitle": "系统能力大赛四赛道",
    "subtitle": "四大计算机系统赛道底层机制、高频硬件与并发 Bug 排查清单",
    "keyTakeaways": [
      {
        "label": "OS 内核虚存与同步",
        "body": "Sv39 按 9+9+9+12 切分虚地址；COW 修改 `PTE_W` 或映射新页后必须立即执行 `sfence.vma` 刷新 TLB，物理帧引用计数须加锁。"
      },
      {
        "label": "SysY 编译器中端优化",
        "body": "支配边界插 $\\phi$ 函数完成 Mem2Reg 转 SSA 后，死代码删除、常量传播、LICM 与 GVN 可大幅拉高后端性能榜得分。"
      },
      {
        "label": "DB 与 CPU 关键难点",
        "body": "数据库攻克缓冲池并发锁、B+树分裂合并、MVCC 与 WAL 崩溃恢复；CPU 攻克五级流水前递旁路、Load-Use 停顿一拍与 AXI 握手。"
      }
    ],
    "tables": [
      {
        "title": "NSCSCC 四大赛道核心评测指标与入门实验",
        "headers": [
          "赛道",
          "主力语言",
          "核心评测点",
          "推荐前修实验"
        ],
        "rows": [
          [
            "操作系统 OS",
            "Rust / C",
            "POSIX 系统调用、BusyBox、并发与性能",
            "rCore-Tutorial / xv6"
          ],
          [
            "编译系统 Compiler",
            "C++ / Rust",
            "SysY 功能测例全通 + ARM/RISC-V 性能跑分",
            "北大 pku-minic"
          ],
          [
            "数据库 DB",
            "C++",
            "SQL 执行、B+树索引、MVCC 并发与 TPC-C",
            "人大 Rucbase / CMU 15-445"
          ],
          [
            "CPU 龙芯杯",
            "Verilog / SystemVerilog",
            "LA32R 指令全通、FPGA 主频与 IPC 跑分",
            "龙芯 CPU 设计实战手册"
          ]
        ]
      }
    ],
    "codeBlanks": [
      {
        "id": "cb-nscscc",
        "title": "Sv39 虚存页表提取与 COW TLB 刷新核心挖空",
        "lang": "c",
        "caption": "点击空槽自测 Sv39 VPN 掩码提取与有符号除 2^k 偏置修正",
        "pieces": [
          {
            "code": "// 提取 RISC-V Sv39 第 level 级 9 位页号 (level = 0,1,2)\nstatic inline uint64_t sv39_vpn(uint64_t va, int level) {\n    return (va >> (12 + 9 * level)) & "
          },
          {
            "blank": {
              "id": "n1",
              "label": "9 位页号掩码",
              "answer": "0x1FFULL",
              "explain": "每级页表有 512 项，占 9 个比特，对应十六进制掩码 0x1FF。"
            }
          },
          {
            "code": ";\n}\n// 清除 PTE_W 后必须刷新 TLB:\nasm volatile(\""
          },
          {
            "blank": {
              "id": "n2",
              "label": "RISC-V TLB 刷新指令",
              "answer": "sfence.vma zero, zero",
              "explain": "修改页表权限后未刷新 TLB 会导致 CPU 继续命中旧可写缓存项破坏隔离。"
            }
          },
          {
            "code": "\" ::: \"memory\");\n"
          }
        ]
      }
    ],
    "pitfalls": [
      "同时报两个及以上系统赛道导致两头都没过初赛功能测例线。",
      "CPU 设计中忽略 AXI 握手 `valid` 不得依赖 `ready` 的协议要求导致死锁。"
    ],
    "textbookCorpusIds": [
      "corpus-0087",
      "corpus-0088",
      "corpus-0089",
      "corpus-0090",
      "corpus-0091"
    ],
    "relatedProblemIds": [
      "prob-ch6-1",
      "prob-ch6-2"
    ],
    "drillRule": {
      "label": "系统能力大赛专项",
      "chapters": [
        "ch6"
      ],
      "pattern": ".*",
      "maxCount": 25
    }
  },
  {
    "id": "topic-pac-hpc",
    "num": 7,
    "group": "graph",
    "groupLabel": "并行专题 · PAC 高性能计算",
    "examWeight": "PAC 加速比冲榜核心",
    "title": "五层并行优化、Roofline 诊断与 OpenMP/AVX 加速",
    "shortTitle": "PAC 高性能并行优化",
    "subtitle": "从算法去冗余、SoA 分块到 SIMD 向量化与多机非阻塞通信重叠",
    "keyTakeaways": [
      {
        "label": "先画 Roofline 再动手",
        "body": "计算内核算术强度 $I = \\text{FLOP}/\\text{Byte}$，若 $I < P_{\\text{peak}}/B_{\\text{mem}}$ 则为访存受限，优先做 SoA 与 Cache Tiling；否则优先做 SIMD 与指令级并行。"
      },
      {
        "label": "消除伪共享",
        "body": "64 字节缓存行可放 8 个 `double`，多线程切忌直接高频写 `sum[tid]`，统一用线程私有栈变量累加或 OpenMP `reduction`。"
      },
      {
        "label": "SIMD 向量化扫雷",
        "body": "给指针加 `__restrict__` 告诉编译器无内存重叠，编译加 `-O3 -march=native -fopt-info-vec-all` 逐循环核对是否成功生成向量指令。"
      }
    ],
    "codeBlanks": [
      {
        "id": "cb-pac-omp",
        "title": "无伪共享 OpenMP + SIMD 向量化归约循环挖空",
        "lang": "c",
        "caption": "点击空槽自测 OpenMP 归约子句与指针无别名修饰符",
        "pieces": [
          {
            "code": "double dot_product(const double *"
          },
          {
            "blank": {
              "id": "p1",
              "label": "消除指针别名修饰符",
              "answer": "__restrict__",
              "explain": "向编译器承诺指针 a 与 b 指向互不重叠的内存，允许安全展开与 SIMD 向量化。"
            }
          },
          {
            "code": " a, const double *__restrict__ b, int n) {\n    double ans = 0.0;\n    #pragma omp parallel for simd "
          },
          {
            "blank": {
              "id": "p2",
              "label": "并行无锁归约子句",
              "answer": "reduction(+:ans)",
              "explain": "每个线程维护独立私有副本，循环结束自动归并，零锁竞争且零伪共享。"
            }
          },
          {
            "code": "\n    for (int i = 0; i < n; ++i) ans += a[i] * b[i];\n    return ans;\n}\n"
          }
        ]
      }
    ],
    "pitfalls": [
      "盲目打开 `-ffast-math` 导致 `NaN` 判定失效或超出赛题浮点误差容限。",
      "在多路 NUMA 节点上主线程串行初始化大数组，导致远端节点跨 Socket 远程访存严重拖慢速度。"
    ],
    "textbookCorpusIds": [
      "corpus-0094",
      "corpus-0095",
      "corpus-0096",
      "corpus-0097",
      "corpus-0098"
    ],
    "relatedProblemIds": [
      "prob-ch7-1",
      "prob-ch7-2"
    ],
    "drillRule": {
      "label": "并行计算 PAC 专项",
      "chapters": [
        "ch7"
      ],
      "pattern": ".*",
      "maxCount": 15
    }
  },
  {
    "id": "topic-ctf-mooctest",
    "num": 8,
    "group": "graph",
    "groupLabel": "安全与测试 · CISCN / 强网杯 / 软件测试",
    "examWeight": "CTF / JUnit 必考实战",
    "title": "CTF 二进制 ROP / RSA 数学攻击与 JUnit 变异杀伤实战",
    "shortTitle": "网安 CTF 与软件测试",
    "subtitle": "覆盖 Pwntools 两阶段 ret2libc、RSA 共模攻击及 JUnit 5 全分支强断言写法",
    "keyTakeaways": [
      {
        "label": "Pwn 标准作业流",
        "body": "`checksec` 看保护 -> `objdump/ROPgadget` 找 `pop rdi; ret` -> 阶段一泄 GOT 得 `libc_base` -> 阶段二加 `ret` 保 16 字节对齐调 `system`。"
      },
      {
        "label": "Crypto 核心工具链",
        "body": "Python `pycryptodome` + `gmpy2` + `SageMath` 组合覆盖 RSA 共模/Wiener/Coppersmith、CBC 翻转与 LLL 格约简。"
      },
      {
        "label": "软件测试高分双核心",
        "body": "JaCoCo 盯紧每处短路逻辑分支，PITest 盯紧边界等号与算术非退化值，所有用例必写精确 `assertEquals`/`assertThrows`。"
      }
    ],
    "codeBlanks": [
      {
        "id": "cb-ctf-junit",
        "title": "Pwntools ret2libc 与 JUnit 5 异常断言挖空",
        "lang": "python",
        "caption": "点击空槽自测 64 位栈对齐 ROP 布局与 JUnit 异常测试 API",
        "pieces": [
          {
            "code": "# Pwn 阶段二 payload (x86-64 Ubuntu 需 16 字节对齐)\npayload2 = b'A' * offset + p64("
          },
          {
            "blank": {
              "id": "m1",
              "label": "16 字节栈对齐补丁",
              "answer": "ret_addr",
              "explain": "额外压入一条 ret 调整 8 字节栈偏，防止 system 内 movaps 触发 SIGSEGV。"
            }
          },
          {
            "code": ") + p64(pop_rdi) + p64(binsh) + p64(system_addr)\n\n# Java JUnit 5 覆盖非法负输入异常路径:\n"
          },
          {
            "blank": {
              "id": "m2",
              "label": "JUnit 5 异常断言方法",
              "answer": "assertThrows(IllegalArgumentException.class, () -> obj.calc(-1))",
              "explain": "既覆盖 throw 分支又验证具体异常类型，杀死删除异常抛出的变异体。"
            }
          },
          {
            "code": ";\n"
          }
        ]
      }
    ],
    "pitfalls": [
      "Pwn 泄露地址用 `recvline()` 时忘记剥离尾部 `\\n` 导致 `u64` 解包高位出错。",
      "JUnit 只用 `try/catch` 吞掉异常而未断言异常发生，分支覆盖了但变异体存活。"
    ],
    "textbookCorpusIds": [
      "corpus-0104",
      "corpus-0106",
      "corpus-0109",
      "corpus-0111"
    ],
    "relatedProblemIds": [
      "prob-ch8-1",
      "prob-ch8-2",
      "prob-ch9-1",
      "prob-ch9-2"
    ],
    "drillRule": {
      "label": "CTF 与软件测试专项",
      "chapters": [
        "ch8",
        "ch9"
      ],
      "pattern": ".*",
      "maxCount": 25
    }
  },
  {
    "id": "topic-whitelist-strategy",
    "num": 9,
    "group": "linear",
    "groupLabel": "选赛规划 · 广工 2025 白名单",
    "examWeight": "选赛避水必读",
    "title": "广工 2025 白名单硬核避水选赛与双线年度节奏",
    "shortTitle": "白名单选赛与避水规划",
    "subtitle": "对照 190 项白名单原文，区分高含金量机试/系统赛与答辩类/顺带保底类赛事",
    "keyTakeaways": [
      {
        "label": "主线算法四赛复用",
        "body": "ACM-ICPC（特/一）、CCPC（二/三A）、天梯赛（一/二）、百度之星（一/二）共享同一套 C++ 算法体系，一套基本功多赛收割奖项。"
      },
      {
        "label": "副线系统/工程/安全三选一",
        "body": "大二下至大三按职业方向二选一叠加副线：偏后台基础架构选 NSCSCC + 华为软挑；偏超算选 PAC；偏安全选 CISCN + 强网杯。"
      },
      {
        "label": "明确剔除与顺带类",
        "body": "作品答辩类赛事不纳入主攻；蓝桥杯与码蹄杯在算法主线扎实后赛前两周刷真题顺带冲广工一级认定即可。"
      }
    ],
    "tables": [
      {
        "title": "广工大二至大三全年黄金竞赛时间轴",
        "headers": [
          "月份",
          "核心赛事节点",
          "白名单等级",
          "阶段动作"
        ],
        "rows": [
          [
            "3–4 月",
            "华为软挑初赛 / 天梯赛 GPLT",
            "二级 / 一级",
            "L1–L2 刷题提速 + 软挑 Baseline 迭代"
          ],
          [
            "5–6 月",
            "各省赛 / 邀请赛 / CISCN 初赛",
            "三A 至一级",
            "5 小时组队模拟 + CTF 真题复现"
          ],
          [
            "7–8 月",
            "百度之星初赛 / NSCSCC 决赛 / PAC",
            "一级 / 二级",
            "系统工程收官答辩 + 个人算法赛冲决赛"
          ],
          [
            "9–12 月",
            "ICPC / CCPC 区域赛 / 强网杯 / 测试大赛",
            "特级至二级",
            "冲刺区域赛金银牌 + 模板复盘"
          ]
        ]
      }
    ],
    "pitfalls": [
      "同时报名四五项跨领域作品赛与系统赛，结果每项都停留在半成品且拖垮专业课绩点。"
    ],
    "textbookCorpusIds": [
      "corpus-0003",
      "corpus-0005",
      "corpus-0009",
      "corpus-0011",
      "corpus-0124"
    ],
    "relatedProblemIds": [
      "prob-ch1-1"
    ],
    "drillRule": {
      "label": "白名单与赛制规则",
      "chapters": [
        "ch1",
        "ch3",
        "ch4",
        "ch6"
      ],
      "pattern": "白名单|罚时|解锁|赛道|等级|赛制",
      "maxCount": 20
    }
  },
  {
    "id": "topic-gplt-speedrun",
    "num": 10,
    "group": "linear",
    "groupLabel": "赛场实战 · 天梯赛专题",
    "examWeight": "天梯赛国一必保",
    "title": "天梯赛 3 小时 L1–L3 冲分节奏与输入输出零失误规范",
    "shortTitle": "天梯赛 3 小时冲分节奏",
    "subtitle": "守住 60/25 个人解锁红线、规避 getline 与格式扣分、拿满 L2 与 L3 部分分",
    "keyTakeaways": [
      {
        "label": "黄金 30-90-60 时间表",
        "body": "前 30 分钟速通 L1 稳拿 90+ 分锁死 L2 门槛；中间 90 分钟攻克 3 至 4 道 L2 稳拿 75+ 分；最后 60 分钟拆解 L3 拿满暴力部分分并冲 1 道满分。"
      },
      {
        "label": "字符串混合读取避坑",
        "body": "`cin >> n` 后紧跟 `getline(cin, s)` 必须先吃掉残余换行；多空格切词用 `istringstream` 最稳。"
      },
      {
        "label": "静态数组避指针崩溃",
        "body": "天梯赛 L2 链表与二叉树节点编号常为 5 位整数或 `0..N-1`，用静态结构体数组替代动态 `new/malloc` 既快又防内存泄漏。"
      }
    ],
    "codeBlanks": [
      {
        "id": "cb-gplt-io",
        "title": "天梯赛混读换行清除与静态链表前导零打印挖空",
        "lang": "cpp",
        "caption": "点击空槽自测 PTA 最高频两个格式细节",
        "pieces": [
          {
            "code": "int n; cin >> n;\n"
          },
          {
            "blank": {
              "id": "g1",
              "label": "清除行尾换行符",
              "answer": "cin.ignore(numeric_limits<streamsize>::max(), '\\n');",
              "explain": "清除整数后的残余空格与换行，避免紧随其后的 getline 读入空行。"
            }
          },
          {
            "code": "\nstring line; getline(cin, line);\n// 输出静态链表非尾节点 next 地址 (5位补零):\nif (nxt != -1) printf(\""
          },
          {
            "blank": {
              "id": "g2",
              "label": "5 位前导零格式串",
              "answer": "%05d %d %05d\\n",
              "explain": "地址必须补齐 5 位前导零；若 nxt == -1 须单独打印 %05d %d -1\\n 避免输出 -0001。"
            }
          },
          {
            "code": "\", addr, key, nxt);\n"
          }
        ]
      }
    ],
    "pitfalls": [
      "输出 `-1` 时误套 `%05d` 打印出 `-0001` 整题爆零。",
      "未检查 L1 满 60 分就扎进 L3 导致整场高阶分作废。"
    ],
    "textbookCorpusIds": [
      "corpus-0064",
      "corpus-0065",
      "corpus-0071",
      "corpus-0072"
    ],
    "relatedProblemIds": [
      "prob-ch3-1",
      "prob-ch3-2"
    ],
    "drillRule": {
      "label": "天梯赛 GPLT 专项",
      "chapters": [
        "ch3"
      ],
      "pattern": ".*",
      "maxCount": 25
    }
  },
  {
    "id": "topic-stress-cpp-io",
    "num": 11,
    "group": "linear",
    "groupLabel": "竞赛基本功 · C++20 与对拍",
    "examWeight": "算法赛防 WA/TLE 底座",
    "title": "C++20 防卡常脚手架、随机反例生成器与自动化对拍",
    "shortTitle": "C++20 脚手架与自动对拍",
    "subtitle": "五分钟搭出暴力对拍，把 WA 从盲猜变成定位最小反例",
    "keyTakeaways": [
      {
        "label": "防卡常标准起手式",
        "body": "`ios::sync_with_stdio(false); cin.tie(nullptr);` 搭配 `CustomHash`（基于 `splitmix64` + 运行时随机偏移）彻底杜绝 CF 哈希碰撞卡超时。"
      },
      {
        "label": "最小反例定位法",
        "body": "对拍生成器初期把 $n$ 设在 1 至 8 之间，一旦暴力与正解输出不一致，打印出的最小反例 30 秒就能手模拟定位逻辑漏洞。"
      },
      {
        "label": "本地编译必开告警与消毒器",
        "body": "日常调试用 `g++ -std=c++20 -O2 -Wall -Wextra -fsanitize=address,undefined` 当场捕获数组越界与有符号整数溢出。"
      }
    ],
    "codeBlanks": [
      {
        "id": "cb-cpp-hash",
        "title": "Codeforces 防 Hack 哈希与加速流核心挖空",
        "lang": "cpp",
        "caption": "点击空槽自测关同步流与随机种子防碰撞哈希",
        "pieces": [
          {
            "code": "ios::sync_with_stdio("
          },
          {
            "blank": {
              "id": "x1",
              "label": "关闭 C/C++ 流同步",
              "answer": "false",
              "explain": "解除 cin/cout 与 stdio 同步后吞吐量提升 5 倍以上，注意此后不可混用 scanf/printf。"
            }
          },
          {
            "code": "); cin.tie(nullptr);\n// 64 位梅森旋转随机数引擎:\n"
          },
          {
            "blank": {
              "id": "x2",
              "label": "64 位高质量随机引擎",
              "answer": "mt19937_64 rng(seed);",
              "explain": "切勿使用 Windows 上范围仅 32767 的 rand() 生成大范围测试数据。"
            }
          },
          {
            "code": "\n"
          }
        ]
      }
    ],
    "pitfalls": [
      "关同步后混用 `cin` 和 `scanf` 导致输入错位。",
      "在交互题里只写 `'\\n'` 忘记 `cout.flush()` 造成判题器死锁。"
    ],
    "textbookCorpusIds": [
      "corpus-0015",
      "corpus-0117"
    ],
    "relatedProblemIds": [
      "prob-ch1-2",
      "prob-ch2-2"
    ],
    "drillRule": {
      "label": "C++ STL 与复杂度单选",
      "chapters": [
        "ch1",
        "ch2"
      ],
      "pattern": "unordered_map|复杂度|STL|对拍|哈希|溢出|二分",
      "maxCount": 25
    }
  }
];
