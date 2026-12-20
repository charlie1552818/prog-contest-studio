import type { MockQuestion } from '../types';

export interface DsKnowledgeNode {
  id: string;
  chapterId: string;
  label: string;
  patterns: RegExp[];
  coreKeywords: string[];
  sectionHints: string[];
}

export const DS_KNOWLEDGE_TAXONOMY: readonly DsKnowledgeNode[] = [
  {
    id: 'algo-complexity-stl',
    chapterId: 'ch1',
    label: '复杂度分析、罚时规则与 C++ STL 底层',
    patterns: [/(时间复杂度|主定理|unordered_map|lower_bound|罚时|sync_with_stdio|快读|splitmix64)/i],
    coreKeywords: ['复杂度', '主定理', 'STL', 'unordered_map', 'lower_bound', '罚时'],
    sectionHints: ['ch1'],
  },
  {
    id: 'algo-ds',
    chapterId: 'ch1',
    label: '线段树、树状数组、ST 表、主席树与莫队',
    patterns: [/(线段树|树状数组|Fenwick|ST\s*表|稀疏表|RMQ|主席树|可持久化|莫队|块长|单调队列|单调栈)/i],
    coreKeywords: ['线段树', '树状数组', 'ST表', '主席树', '莫队', '单调队列'],
    sectionHints: ['ch1', 'ch2'],
  },
  {
    id: 'algo-graph',
    chapterId: 'ch1',
    label: '最短路、Tarjan 连通性、网络流与 2-SAT',
    patterns: [/(Dijkstra|0-1\s*BFS|SPFA|Tarjan|SCC|强连通|Dinic|最大流|最小割|2-SAT|差分约束|最小生成树|Prim|Kruskal|拓扑)/i],
    coreKeywords: ['Dijkstra', 'Tarjan', 'Dinic', '最大流', '2-SAT', 'MST', '最短路'],
    sectionHints: ['ch1', 'ch2', 'ch3'],
  },
  {
    id: 'algo-tree',
    chapterId: 'ch2',
    label: '树上 LCA、点分治、启发式合并与换根',
    patterns: [/(LCA|最近公共祖先|欧拉序|点分治|重心|启发式合并|DSU on Tree|换根|二叉树|完全二叉树|BST)/i],
    coreKeywords: ['LCA', '点分治', '启发式合并', '换根', '二叉树', 'BST'],
    sectionHints: ['ch1', 'ch2', 'ch3'],
  },
  {
    id: 'algo-dp',
    chapterId: 'ch4',
    label: '背包、区间、状压、数位、期望与斜率优化 DP',
    patterns: [/(背包|LIS|最长上升子序列|状压|SOS\s*DP|数位\s*DP|区间\s*DP|期望\s*DP|斜率优化|CHT|动态规划|\bdp\b)/i],
    coreKeywords: ['背包', 'LIS', '状压DP', '数位DP', '区间DP', '期望DP', '斜率优化'],
    sectionHints: ['ch2', 'ch4'],
  },
  {
    id: 'algo-math-nt',
    chapterId: 'ch2',
    label: '数论、NTT、线性筛、组合计数、线性基与博弈',
    patterns: [/(NTT|998244353|扩展欧几里得|ExGCD|线性筛|欧拉筛|数论分块|线性基|矩阵快速幂|组合数|阶乘逆元|Nim|SG\s*函数|计算几何|叉积)/i],
    coreKeywords: ['NTT', '线性筛', '数论分块', '线性基', '矩阵快速幂', 'Nim', '叉积'],
    sectionHints: ['ch1', 'ch2', 'ch4'],
  },
  {
    id: 'algo-string',
    chapterId: 'ch1',
    label: '字符串哈希、KMP、Z 函数与后缀自动机',
    patterns: [/(KMP|前缀函数|Border|字符串哈希|双模哈希|后缀自动机|SAM|AC自动机|Manacher|Trie)/i],
    coreKeywords: ['KMP', '字符串哈希', 'SAM', '后缀自动机', 'Trie'],
    sectionHints: ['ch1', 'ch2'],
  },
  {
    id: 'algo-greedy-search',
    chapterId: 'ch2',
    label: '构造思维、二分答案、反悔贪心与折半搜索',
    patterns: [/(构造|constructive|二分答案|0-1\s*分数规划|反悔贪心|区间调度|折半搜索|Meet in the Middle)/i],
    coreKeywords: ['构造', '二分答案', '反悔贪心', '折半搜索', '分数规划'],
    sectionHints: ['ch2', 'ch4'],
  },
  {
    id: 'gplt-practice',
    chapterId: 'ch3',
    label: '天梯赛 GPLT 过线机制、PTA 模拟与 L1–L3',
    patterns: [/(天梯赛|GPLT|PTA|L1-|L2-|L3-|getline|静态链表|负零|并查集|紧急救援)/i],
    coreKeywords: ['天梯赛', 'GPLT', 'PTA', 'L1', 'L2', 'L3', '并查集'],
    sectionHints: ['ch3'],
  },
  {
    id: 'astar-contest',
    chapterId: 'ch4',
    label: '百度之星 Astar 历年初赛与决赛真题',
    patterns: [/(百度之星|Astar|码蹄集|BD202)/i],
    coreKeywords: ['百度之星', 'Astar', '码蹄集'],
    sectionHints: ['ch4'],
  },
  {
    id: 'codecraft-eng',
    chapterId: 'ch5',
    label: '华为软挑路径规划、磁盘调度与元启发式优化',
    patterns: [/(华为软件精英|CodeCraft|A\s*星|曼哈顿|MAPF|CBS|模拟退火|Metropolis|对象存储|磁盘调度|分离空闲链表|LNS|ALNS|KM\s*算法)/i],
    coreKeywords: ['CodeCraft', 'A星', '模拟退火', '磁盘调度', 'MAPF', 'LNS'],
    sectionHints: ['ch5'],
  },
  {
    id: 'nscscc-os',
    chapterId: 'ch6',
    label: '系统能力大赛 OS 内核、Sv39 分页、COW 与系统调用',
    patterns: [/(操作系统|oscomp|Sv39|ecall|Trap|写时复制|COW|死锁|Coffman|openat|mmap|inode|dentry|硬链接)/i],
    coreKeywords: ['操作系统', 'Sv39', 'COW', '死锁', '系统调用', 'inode'],
    sectionHints: ['ch6'],
  },
  {
    id: 'nscscc-compiler',
    chapterId: 'ch6',
    label: '系统能力大赛 SysY 编译器、SSA、LICM 与寄存器分配',
    patterns: [/(编译系统|SysY|SSA|Mem2Reg|图着色|寄存器分配|左递归|LL\(1\)|LALR|LICM|restrict|eeyore|tigger)/i],
    coreKeywords: ['SysY', '编译器', 'SSA', '寄存器分配', 'LICM', 'eeyore'],
    sectionHints: ['ch6'],
  },
  {
    id: 'nscscc-db',
    chapterId: 'ch6',
    label: '系统能力大赛数据库 Rucbase、B+ 树、WAL 与 MVCC',
    patterns: [/(数据库|Rucbase|MiniOB|TPC-C|B\+\s*树|WAL|预写日志|MVCC|谓词下推|BufferPool|LRU-K|Serializable)/i],
    coreKeywords: ['Rucbase', 'B+树', 'WAL', 'MVCC', 'TPC-C', 'BufferPool'],
    sectionHints: ['ch6'],
  },
  {
    id: 'nscscc-cpu',
    chapterId: 'ch6',
    label: '系统能力大赛龙芯杯 LA32R 流水线、冒险、VIPT 与 Verilog',
    patterns: [/(龙芯杯|LA32R|Load-Use|前递|RAW|WAR|WAW|VIPT|精确异常|ROB|Verilog|非阻塞赋值|NOP-Core)/i],
    coreKeywords: ['龙芯杯', 'LA32R', '流水线', 'VIPT', '精确异常', 'Verilog'],
    sectionHints: ['ch6'],
  },
  {
    id: 'pac-hpc',
    chapterId: 'ch7',
    label: 'PAC 并行优化、Roofline、SIMD、OpenMP、MPI 与 CUDA',
    patterns: [/(PAC|Roofline|算术强度|伪共享|False Sharing|AVX2|AVX-512|SIMD|OpenMP|NUMA|First-Touch|MPI|Warp|Stencil|冷冻电镜|perf)/i],
    coreKeywords: ['PAC', 'SIMD', 'OpenMP', 'MPI', 'Roofline', '伪共享', 'NUMA'],
    sectionHints: ['ch7'],
  },
  {
    id: 'ctf-pwn-rev',
    chapterId: 'ch8',
    label: 'CTF 二进制漏洞利用 Pwn 与逆向工程 Reverse',
    patterns: [/(Pwn|checksec|PIE|Canary|RELRO|Tcache|glibc|ROP|Reverse|逆向|Z3|angr|花指令|ELF)/i],
    coreKeywords: ['Pwn', 'Reverse', 'ROP', 'Tcache', 'Z3', 'checksec'],
    sectionHints: ['ch8'],
  },
  {
    id: 'ctf-crypto-web-misc',
    chapterId: 'ch8',
    label: 'CTF 密码学 Crypto、Web 代码审计与 Misc 流量取证',
    patterns: [/(CISCN|强网杯|羊城杯|Crypto|RSA|共模攻击|SSTI|SSRF|反序列化|scapy|tshark|PCAP|CAN|AWD|Web|Misc)/i],
    coreKeywords: ['CISCN', '强网杯', 'Crypto', 'RSA', 'Web', 'Misc', 'AWD'],
    sectionHints: ['ch8'],
  },
  {
    id: 'mooctest-junit',
    chapterId: 'ch9',
    label: '软件测试大赛 JUnit 单元测试、分支覆盖与变异测试',
    patterns: [/(软件测试|慕测|MOOCTEST|JUnit|变异测试|Mutation|分支覆盖|assertThrows|assertEquals|Java反射|等价变异体|BPlusTree|ArgsParser)/i],
    coreKeywords: ['软件测试', 'JUnit', '变异测试', '分支覆盖', '慕测'],
    sectionHints: ['ch9'],
  },
];

const NODE_BY_ID: Record<string, DsKnowledgeNode> = Object.fromEntries(
  DS_KNOWLEDGE_TAXONOMY.map((n) => [n.id, n]),
);

export interface DsClassificationProfile {
  categories: string[];
  categoryLabels: string[];
  corpusIds: Set<string>;
  sections: Set<string>;
  pptRefs: Array<{ docFile: string; slideNum: number }>;
  keywords: Set<string>;
}

export interface RelatedDsMatch {
  question: MockQuestion;
  score: number;
  reasons: string[];
}

function isObjectiveQuestion(q: MockQuestion): boolean {
  return q.type === '选择题' && Boolean(q.answerKeys?.length);
}

function extractTokens(text: string): Set<string> {
  const out = new Set<string>();
  for (const tok of text.toLowerCase().split(/[\s,，、/；;|()（）[\]]+/)) {
    if (tok.length >= 2) out.add(tok);
  }
  return out;
}

export function classifyDsQuestion(q: MockQuestion): DsClassificationProfile {
  const hay = `${q.stemMarkdown} ${(q.options ?? []).map((o) => o.text).join(' ')} ${q.searchKeyword ?? ''} ${q.sourceLabel ?? ''}`;
  const categories: string[] = [];
  for (const node of DS_KNOWLEDGE_TAXONOMY) {
    if (node.patterns.some((re) => re.test(hay))) {
      categories.push(node.id);
    }
  }
  if (categories.length === 0) {
    const fallback = DS_KNOWLEDGE_TAXONOMY.find((n) => n.chapterId === q.chapterId);
    if (fallback) categories.push(fallback.id);
  }
  const keywords = extractTokens(`${q.searchKeyword ?? ''} ${q.sourceLabel ?? ''}`);
  return {
    categories,
    categoryLabels: categories.map((id) => NODE_BY_ID[id]?.label ?? id),
    corpusIds: new Set(q.anchors.map((a) => a.corpusId)),
    sections: new Set([q.chapterId]),
    pptRefs: [],
    keywords,
  };
}

export function findAllRelatedDsQuestions(
  missed: MockQuestion,
  allQuestions: MockQuestion[],
  excludeDedupeKeys: Set<string>,
  profileCache?: Map<string, DsClassificationProfile>,
): { triggerProfile: DsClassificationProfile; matches: RelatedDsMatch[] } {
  const getProfile = (q: MockQuestion) => {
    const cached = profileCache?.get(q.dedupeKey);
    if (cached) return cached;
    const p = classifyDsQuestion(q);
    profileCache?.set(q.dedupeKey, p);
    return p;
  };

  const triggerProfile = getProfile(missed);
  const triggerCatSet = new Set(triggerProfile.categories);
  const missedIsObj = isObjectiveQuestion(missed);
  const seen = new Set<string>(excludeDedupeKeys);
  seen.add(missed.dedupeKey);

  const matches: RelatedDsMatch[] = [];
  for (const cand of allQuestions) {
    if (seen.has(cand.dedupeKey)) continue;
    if (missedIsObj && !isObjectiveQuestion(cand)) continue;

    const cp = getProfile(cand);
    let score = 0;
    const reasons: string[] = [];

    const sharedCats = cp.categories.filter((c) => triggerCatSet.has(c));
    if (sharedCats.length > 0) {
      score += 44 * sharedCats.length;
      reasons.push(`同考点：${sharedCats.map((id) => NODE_BY_ID[id]?.label ?? id).join(' / ')}`);
    }
    if (cand.chapterId === missed.chapterId) {
      score += 14;
    }
    const sharedKws: string[] = [];
    for (const kw of cp.keywords) {
      if (triggerProfile.keywords.has(kw)) sharedKws.push(kw);
    }
    if (sharedKws.length > 0) {
      score += Math.min(24, sharedKws.length * 8);
      if (reasons.length === 0 || sharedKws.length >= 2) {
        reasons.push(`关联词：${sharedKws.slice(0, 3).join(' / ')}`);
      }
    }

    if (sharedCats.length > 0 || (cand.chapterId === missed.chapterId && sharedKws.length >= 2)) {
      seen.add(cand.dedupeKey);
      matches.push({ question: cand, score, reasons });
    }
  }

  matches.sort((a, b) => b.score - a.score);
  return { triggerProfile, matches: missedIsObj ? matches.slice(0, 12) : matches.slice(0, 16) };
}
