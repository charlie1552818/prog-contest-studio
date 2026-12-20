import type { Chapter } from '../types';

export const CONTEST_CHAPTERS: Chapter[] = [
  {
    id: 'ch1',
    num: 1,
    title: 'ACM-ICPC 区域赛与总决赛',
    syllabusScope: '广工白名单 #4 · 全球总决赛特级 / 亚洲区决赛一级',
    pptSource: '2024–2026 成都/南京/上海/杭州/香港/EC-Final/World Finals 官方 PDF 原卷与题解',
    recommendedExercises: 'Paper 01–10 真题原卷 + Paper 28 核心单选',
    summary: '全球最具权威的三人一机 5 小时算法竞赛，考察思维构造、数据结构、图论、动态规划与数论计算几何。',
  },
  {
    id: 'ch2',
    num: 2,
    title: 'CCPC 与 Codeforces 专题',
    syllabusScope: '广工白名单 #127 · 全国总决赛二级 / 分站赛三A（业界与 ICPC 同梯队）',
    pptSource: 'Codeforces 1200–2400 七大专题 224 道分层经典题 + 101 场 Gym 补题索引',
    recommendedExercises: 'Paper 11–17 专题卷 + Paper 28 核心单选',
    summary: '与 ICPC 知识体系完全互通，按难度分段突破构造、动态规划、图论、数据结构、数学、贪心二分与字符串博弈。',
  },
  {
    id: 'ch3',
    num: 3,
    title: '团体程序设计天梯赛 GPLT',
    syllabusScope: '广工白名单 #27 子项二 · 国赛一级 / 华南赛区二级',
    pptSource: 'PTA 官方练习集 L1–L3 全套满分源码 + L2 精讲注释 + 2024–2025 正式赛与模拟赛代码',
    recommendedExercises: 'Paper 18–20 天梯赛全集 + Paper 29 核心单选',
    summary: '个人独立机试、十人团队计分，按 L1 过 60 分解锁 L2、L2 过 25 分解锁 L3 的阶梯过线赛制，广工校队重点赛事。',
  },
  {
    id: 'ch4',
    num: 4,
    title: '百度之星程序设计大赛 Astar',
    syllabusScope: '广工白名单 #57 · 国赛一级 / 广东区赛二级',
    pptSource: '2023–2025 初赛与决赛参考代码 + 码蹄集与 VJudge 历史题库索引',
    recommendedExercises: 'Paper 21 百度之星真题卷 + Paper 29 核心单选',
    summary: '举办超过二十年的老牌企业级个人算法竞赛，纯 ACM 赛制机试，决赛难度对标 ICPC/CCPC 区域赛。',
  },
  {
    id: 'ch5',
    num: 5,
    title: '华为软件精英挑战赛 CodeCraft',
    syllabusScope: '广工白名单 #86 · 二级竞赛（工程算法求职顶级加分项）',
    pptSource: '2025 对象存储任务书/判题器 PDF 与总决赛方案 + 2024 智能港口初复决赛任务书与高分源码',
    recommendedExercises: 'Paper 22 华为软挑真题卷 + Paper 30 核心单选',
    summary: '面向真实工业场景的大规模调度、路径规划与存储优化打榜赛，考察 C++ 高性能工程架构与元启发式优化。',
  },
  {
    id: 'ch6',
    num: 6,
    title: '全国大学生计算机系统能力大赛',
    syllabusScope: '广工白名单 #62 · 全国总决赛一级竞赛',
    pptSource: 'OS 官方赛题与获奖索引 + SysY 公开性能测例 + 数据库全国一等奖方案 + 龙芯杯备赛手册',
    recommendedExercises: 'Paper 23 四大赛道真题卷 + Paper 30 核心单选',
    summary: '包含操作系统设计赛、编译系统设计赛、数据库管理系统设计赛与 CPU 设计赛龙芯杯，硬核系统级编程竞赛。',
  },
  {
    id: 'ch7',
    num: 7,
    title: '全国并行应用挑战赛 PAC',
    syllabusScope: '广工白名单 #100 · 二级竞赛',
    pptSource: 'PAC 2024 初赛优化前后源码对比与 576 核决赛报告 + PAC 2020 冷冻电镜多版本优化源码',
    recommendedExercises: 'Paper 24 PAC 真题卷 + Paper 31 核心单选',
    summary: '高性能计算优化竞赛，针对科学计算基准源码实施缓存分块、SIMD 向量化、OpenMP、MPI 与 CUDA 加速。',
  },
  {
    id: 'ch8',
    num: 8,
    title: '信息安全竞赛 CISCN 与强网杯',
    syllabusScope: '广工白名单 #34 CISCN 一级/华南二级 · #128 广东省强网杯二级',
    pptSource: '第 17–19 届 CISCN、第 8–10 届强网杯与 2024 羊城杯本科组 219 道完整真题与 Release 附件直链',
    recommendedExercises: 'Paper 25–26 CTF 真题卷 + Paper 31 核心单选',
    summary: '仅取实战解题与攻防对抗赛道，覆盖 Pwn 二进制漏洞利用、Reverse 逆向、Crypto 密码学、Web 代码审计与流量取证。',
  },
  {
    id: 'ch9',
    num: 9,
    title: '全国大学生软件测试大赛',
    syllabusScope: '广工白名单 #105 · 开发者测试赛道（国赛二级 / 华南三A）',
    pptSource: '慕测历年 JUnit 参考源码库 + ALU/Anagram/BPlusTree/BST/BigNumber/Brainfuck 六套 Java 工程',
    recommendedExercises: 'Paper 27 开发者测试真题卷 + Paper 31 核心单选',
    summary: '基于 Java 与 JUnit 编写白盒单元测试，按语句覆盖率、分支覆盖率与变异测试杀死率自动评分。',
  },
];

export interface ExcludedContestItem {
  index: string;
  name: string;
  tier: string;
  category: '顺带保底争议项' | '作品答辩/厂商/硬件剔除项';
  reason: string;
}

export const EXCLUDED_CONTESTS: ExcludedContestItem[] = [
  {
    index: '#28',
    name: '蓝桥杯全国软件和信息技术专业人才大赛',
    tier: '国赛一级 / 省赛三A',
    category: '顺带保底争议项',
    reason: '报名费偏高且省赛获奖面过宽，省二省三区分度低；仅 C/C++ A 组国赛中后段题目有算法难度，具备 ICPC 与天梯赛功底后可赛前两周刷近五年真题顺带冲国奖。',
  },
  {
    index: '#79',
    name: '码蹄杯全国大学生程序设计大赛',
    tier: '一级竞赛',
    category: '顺带保底争议项',
    reason: '虽为纯机试赛且广工白名单直接认一级，但赛事历史短、选手池深度与题目严谨度弱于 ICPC、CCPC、百度之星与天梯赛，适合算法主线顺带拿一级保底。',
  },
  {
    index: '#40',
    name: '睿抗机器人开发者大赛 RAICOM',
    tier: '国赛一级 / 省赛二级',
    category: '顺带保底争议项',
    reason: 'CAIP 编程技能赛虽在 PTA 机试，但整体赛事商业化争议大、赛道繁杂，区分度低于天梯赛。',
  },
  {
    index: '#26 / #125 / #148 / #170',
    name: '计算机设计大赛、微信小程序赛、泛珠三角+及省计算机作品赛',
    tier: '一级至三B级',
    category: '作品答辩/厂商/硬件剔除项',
    reason: '均属软件或前端作品展示与答辩类赛事，业内普遍认为技术区分度较低，缺乏客观机试门槛。',
  },
  {
    index: '#1 / #2 / #3 / #25 / #38',
    name: '中国国际大学生创新大赛、挑战杯、服务外包大赛、中国软件杯',
    tier: '特级至一级',
    category: '作品答辩/厂商/硬件剔除项',
    reason: '侧重商业计划书、项目孵化展示或企业大型工程答辩，无标准化机试刷题与真题评测体系。',
  },
  {
    index: '#42 / #81 / #84 / #85 / #87',
    name: '华为 ICT、昇腾 AI、鲲鹏应用、华为开发者、HarmonyOS 创新赛',
    tier: '一级或二级',
    category: '作品答辩/厂商/硬件剔除项',
    reason: '侧重华为生态认证考试、网络设备配置或生态应用作品提交，与通用编程能力刷题路径不同。',
  },
  {
    index: '#65 / #75 / #158',
    name: 'ISCC、全球校园人工智能算法精英大赛、中国软件开源创新大赛',
    tier: '一级或三A',
    category: '作品答辩/厂商/硬件剔除项',
    reason: 'ISCC 口碑弱于 CISCN；AI 算法精英赛偏模型调优或应用展示；CCF 开源创新赛不算水赛但属开源 PR 代码贡献，无传统刷题题库且仅三A级。',
  },
  {
    index: '#5 / #6–8 / #13 / #43 / #64',
    name: '数学建模、RoboMaster、电赛、智能车、嵌入式、物联网等',
    tier: '特级或一级',
    category: '作品答辩/厂商/硬件剔除项',
    reason: '分别侧重数学建模论文写作或机械、硬件电路与传感器集成，不属于纯软件与算法编程竞赛。',
  },
];

export const ANNUAL_TIMELINE = [
  { month: '1–2 月寒假', events: 'ICPC 东亚总决赛 EC-Final；寒假算法集训', action: '打通基础与进阶专题题单，Codeforces 冲分，阅读选定系统赛道入门文档' },
  { month: '3 月', events: '华为软件精英挑战赛初复赛；广工 ACM 校赛；系统能力大赛启动', action: '3 周实战华为软挑工程优化；参加校赛进入校队名单；确定系统能力大赛单一赛道' },
  { month: '4 月', events: '团体程序设计天梯赛 GPLT；华为软挑总决赛；春季邀请赛启动', action: '限时模拟近五年天梯赛整卷冲个人国一；跟进广东省赛 GDCPC 报名' },
  { month: '5 月', events: '广东省赛 GDCPC；多场 ICPC/CCPC 邀请赛；CISCN 线上初赛', action: '三人组队检验 5 小时协作；安全方向队员集中突破 CISCN 初赛' },
  { month: '6 月', events: '百度之星初赛首场；系统能力大赛初赛冲刺；软件测试预选', action: '参加百度之星初赛争取决赛名额；完成系统能力大赛基础功能测例跑通' },
  { month: '7–8 月暑假', events: '系统能力大赛总决赛；CISCN 分区与总决赛；PAC 初赛；暑期多校', action: '算法方向高强度参加暑期多校并补题；系统与并行方向冲刺性能基准调优' },
  { month: '9 月', events: 'ICPC/CCPC 网络预选赛；百度之星初赛收官；强网杯', action: '争夺秋季线下区域赛正式名额；保持每周 1 至 2 场 5 小时模拟节奏' },
  { month: '10–11 月', events: 'ICPC/CCPC 秋季各分站赛密集开赛；百度之星决赛；PAC 与软件测试决赛', action: '黄金收获期，携纸质模板赴区域赛冲牌并参加百度之星与专项决赛' },
  { month: '12 月', events: 'ICPC/CCPC 压轴站；全年题解与系统工程整理', action: '将年度高分源码与系统工程整理至个人 GitHub 作为保研与求职核心材料' },
];

export const SHEET_LINKS_0X3F = [
  { num: '00', title: '如何科学刷题总方法', url: 'https://leetcode.cn/discuss/post/3141566/ru-he-ke-xue-shua-ti-by-endlesscheng-q3yd/', desc: '0x3F 刷题节奏与思考时间控制指南' },
  { num: '01', title: '滑动窗口与双指针', url: 'https://leetcode.cn/discuss/post/3578981/ti-dan-hua-dong-chuang-kou-ding-chang-bu-rzz7/', desc: '定长、不定长、单序列、双序列、三指针、分组循环' },
  { num: '02', title: '二分算法专题', url: 'https://leetcode.cn/discuss/post/3579164/ti-dan-er-fen-suan-fa-er-fen-da-an-zui-x-3rqn/', desc: '二分答案、最小化最大值、最大化最小值、第 K 小' },
  { num: '03', title: '单调栈专题', url: 'https://leetcode.cn/discuss/post/3579480/ti-dan-dan-diao-zhan-ju-xing-xi-lie-zi-d-u4hk/', desc: '基础模型、矩形面积、贡献法、最小字典序' },
  { num: '04', title: '网格图 DFS / BFS', url: 'https://leetcode.cn/discuss/post/3580195/fen-xiang-gun-ti-dan-wang-ge-tu-dfsbfszo-l3pa/', desc: '连通块搜索、多源最短路、0-1 BFS 与综合应用' },
  { num: '05', title: '位运算专题', url: 'https://leetcode.cn/discuss/post/3580371/fen-xiang-gun-ti-dan-wei-yun-suan-ji-chu-nth4/', desc: '基础性质、拆位技巧、试填法、恒等式与思维' },
  { num: '06', title: '图论算法专题', url: 'https://leetcode.cn/discuss/post/3581143/fen-xiang-gun-ti-dan-tu-lun-suan-fa-dfsb-qyux/', desc: '拓扑排序、基环树、最短路、最小生成树与网络流' },
  { num: '07', title: '动态规划全家桶', url: 'https://leetcode.cn/discuss/post/3581838/fen-xiang-gun-ti-dan-dong-tai-gui-hua-ru-007o/', desc: '背包、划分、状态机、区间、状压、数位、树形、博弈与期望' },
  { num: '08', title: '常用数据结构', url: 'https://leetcode.cn/discuss/post/3583665/fen-xiang-gun-ti-dan-chang-yong-shu-ju-j-bvmv/', desc: '前缀和、差分、堆、字典树、并查集、树状数组与线段树' },
  { num: '09', title: '数学与数论组合', url: 'https://leetcode.cn/discuss/post/3584388/fen-xiang-gun-ti-dan-shu-xue-suan-fa-shu-gcai/', desc: '数论、组合计数、概率期望、博弈、计算几何与随机算法' },
  { num: '10', title: '贪心与构造思维', url: 'https://leetcode.cn/discuss/post/3091107/fen-xiang-gun-ti-dan-tan-xin-ji-ben-tan-k58yb/', desc: '基本贪心、反悔贪心、区间调度、字典序与构造观察' },
  { num: '11', title: '链表、树与回溯', url: 'https://leetcode.cn/discuss/post/3142882/fen-xiang-gun-ti-dan-lian-biao-er-cha-sh-6srp/', desc: '快慢指针、二叉树遍历、树的直径与最近公共祖先 LCA' },
  { num: '12', title: '字符串算法专题', url: 'https://leetcode.cn/discuss/post/3144832/fen-xiang-gun-ti-dan-zi-fu-chuan-kmpzhan-ugt4/', desc: 'KMP、Z 函数、Manacher、字符串哈希、AC 自动机与后缀数组' },
];
