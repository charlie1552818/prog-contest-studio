# 经典算法专题刷题题单汇总：0x3F、洛谷、Codeforces 与 AtCoder

以下刷题清单全部经实测有效，适用于 **ACM-ICPC、CCPC、团体程序设计天梯赛 GPLT、百度之星 Astar** 以及 **蓝桥杯 C/C++ A 组国赛** 的统一底层算法训练。

## 一、权威算法知识百科与参考教材

| 资源名称 | 地址 | 定位与用法 |
| :--- | :--- | :--- |
| OI Wiki 中文算法百科 | `https://oi-wiki.org/` | 国内体系最全的算法与数据结构免费百科，覆盖入门到省选与 ICPC 全阶段，附带复杂度证明与模板代码 |
| CP-Algorithms 英文算法百科 | `https://cp-algorithms.com/` | 原 E-Maxx 英文重构版，数学、图论、字符串与高级数据结构推导严谨，适合直接对照英文题面学习 |
| 《算法竞赛进阶指南》配套代码与题库 | `https://github.com/lydrainbowcat/tedukuri` | 李煜东著，极适合从大一语法过渡至区域赛铜牌至银牌阶段 |
| 《算法竞赛》罗勇军配套洛谷题单 | `https://www.luogu.com.cn/training/441063` | 面向大学 ACM/ICPC 选手的系统化入门到进阶题单 |
| 洛谷能力全面提升综合题单 | `https://www.luogu.com.cn/training/9391` | 按阶段覆盖基础、普及、提高与省选全部必做经典题 |
| 洛谷官方标准模板题库 | `https://www.luogu.com.cn/problem/list?keyword=%E6%A8%A1%E6%9D%BF&page=1` | 学完每个算法后第一时间验证模板正确性的评测题库 |
| Codeforces 终极算法主题列表 | `https://blog.shahjalalshohag.com/topic-list/` | 按算法主题整理教程、模板与例题的国际知名清单 |
| 开源 C++ 现代算法模板参考 | `https://github.com/hh2048/XCPC` | 收录含 jiangly 风格在内的现代 C++ 竞赛模板，可与本地 `XCPC算法模板_完整PDF版.pdf` 对照学习 |

## 二、灵茶山艾府 0x3F 十二大核心专题题单

这套题单按难度评分递增排布，每个小节均带明确题型归类与知识点提示，是当前中文社区最高效的专题突破材料：

1. **科学刷题总方法**：`https://leetcode.cn/discuss/post/3141566/ru-he-ke-xue-shua-ti-by-endlesscheng-q3yd/`
2. **滑动窗口与双指针**，覆盖定长、不定长、单序列、双序列、三指针与分组循环：`https://leetcode.cn/discuss/post/3578981/ti-dan-hua-dong-chuang-kou-ding-chang-bu-rzz7/`
3. **二分算法**，覆盖二分答案、最小化最大值、最大化最小值与第 K 小：`https://leetcode.cn/discuss/post/3579164/ti-dan-er-fen-suan-fa-er-fen-da-an-zui-x-3rqn/`
4. **单调栈**，覆盖基础模型、矩形面积、贡献法与最小字典序：`https://leetcode.cn/discuss/post/3579480/ti-dan-dan-diao-zhan-ju-xing-xi-lie-zi-d-u4hk/`
5. **网格图搜索**，覆盖 DFS、BFS 与综合状态搜索：`https://leetcode.cn/discuss/post/3580195/fen-xiang-gun-ti-dan-wang-ge-tu-dfsbfszo-l3pa/`
6. **位运算**，覆盖基础性质、拆位技巧、试填法与异或恒等式：`https://leetcode.cn/discuss/post/3580371/fen-xiang-gun-ti-dan-wei-yun-suan-ji-chu-nth4/`
7. **图论算法**，覆盖 DFS、BFS、拓扑排序、基环树、最短路、最小生成树与网络流：`https://leetcode.cn/discuss/post/3581143/fen-xiang-gun-ti-dan-tu-lun-suan-fa-dfsb-qyux/`
8. **动态规划**，覆盖背包、划分、状态机、区间、状压、数位、数据结构优化、树形、博弈与概率期望：`https://leetcode.cn/discuss/post/3581838/fen-xiang-gun-ti-dan-dong-tai-gui-hua-ru-007o/`
9. **常用数据结构**，覆盖前缀和、差分、栈、队列、堆、字典树、并查集、树状数组与线段树：`https://leetcode.cn/discuss/post/3583665/fen-xiang-gun-ti-dan-chang-yong-shu-ju-j-bvmv/`
10. **数学算法**，覆盖数论、组合、概率期望、博弈、计算几何与随机算法：`https://leetcode.cn/discuss/post/3584388/fen-xiang-gun-ti-dan-shu-xue-suan-fa-shu-gcai/`
11. **贪心与思维**，覆盖基本贪心策略、反悔贪心、区间调度、字典序、思维观察与构造：`https://leetcode.cn/discuss/post/3091107/fen-xiang-gun-ti-dan-tan-xin-ji-ben-tan-k58yb/`
12. **链表、树与回溯**，覆盖前后指针、快慢指针、直径与最近公共祖先 LCA：`https://leetcode.cn/discuss/post/3142882/fen-xiang-gun-ti-dan-lian-biao-er-cha-sh-6srp/`
13. **字符串算法**，覆盖 KMP、Z 函数、Manacher、字符串哈希、AC 自动机、后缀数组与子序列自动机：`https://leetcode.cn/discuss/post/3144832/fen-xiang-gun-ti-dan-zi-fu-chuan-kmpzhan-ugt4/`

## 三、Codeforces 按分数段定向提分刷题法

直接配合本地文件 `01_ACM-ICPC_与_CCPC/刷题资料_CF与专题题单/Codeforces_1200-2400_经典高频分层题单.md` 使用：

### 1. Rating 低于 1600 阶段

- 核心任务是熟练基本实现、减少低级错误并建立二分、贪心与基础 DP 直觉。
- 每次挑当前评分加 100 至 200 分段的题目，按过题人数降序练习。每周保证参加 1 至 2 场实时 Div.2 或 Div.3 与 AtCoder Beginner Contest。

### 2. Rating 1600 至 2000 阶段

- 重点通过大量 **构造题** 提升观察问题性质的能力：
  `https://codeforces.com/problemset?order=BY_SOLVED_DESC&tags=constructive+algorithms%2C1700-1900`
- 同步补齐线段树、Tarjan、树上倍增与树形 DP 等标准中等模板，确保在正式区域赛中能稳定解出 4 至 6 题。

### 3. Rating 2100 及以上冲金阶段

- 不设难度上限，按通过人数降序刷 2200 及以上高口碑专题题，避免错过经典思维题：
  - 构造 2200+：`https://codeforces.com/problemset?order=BY_SOLVED_DESC&tags=constructive+algorithms%2C2200-`
  - 动态规划 2200+：`https://codeforces.com/problemset?order=BY_SOLVED_DESC&tags=dp%2C2200-`
  - 数学综合 2200+：`https://codeforces.com/problemset?order=BY_SOLVED_DESC&tags=combine-tags-by-or%2Ccombinatorics%2Cfft%2Cmatrices%2Cnumber+theory%2Cprobabilities%2Cchinese+remainder+theorem%2C2200-`
  - 图论与树 2200+：`https://codeforces.com/problemset?order=BY_SOLVED_DESC&tags=combine-tags-by-or%2C2-sat%2Cdsu%2Cflows%2Cgraph+matchings%2Cgraphs%2Cshortest+paths%2Ctrees%2C2200-`
  - 交互 2200+：`https://codeforces.com/problemset?order=BY_SOLVED_DESC&tags=interactive%2C2200-`
  - 博弈 2000+：`https://codeforces.com/problemset?order=BY_SOLVED_DESC&tags=games%2C2000-`

## 四、AtCoder 高质量训练入口

- **AtCoder Problems 进度追踪表**：`https://kenkoooo.com/atcoder/#/table/`，可视化追踪全部 ABC、ARC、AGC 与 AHC 题目难度与个人通过记录。
- **AtCoder 分类题单**：`https://atcoder-categories.github.io/`
- **AtCoder Heuristic Contest 启发式最优化专场**：`https://atcoder.jp/contests/archive?ratedType=2`，直接对标华为软件精英挑战赛题风。
- **动态可视化辅助工具**：
  - VisuAlgo 数据结构与算法动画：`https://visualgo.net/zh`
  - 图论画图器：`https://csacademy.com/app/graph_editor/`
  - 计算几何画图器：`https://csacademy.com/app/geometry_widget/`
  - 整数数列查询 OEIS：`https://oeis.org/`
