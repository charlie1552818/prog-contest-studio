import { useMemo, useState } from 'react';
import { Check, Code2, Copy, ExternalLink, FileText, Search } from 'lucide-react';
import { ALGO_TEMPLATES, type AlgoTemplateItem } from '../data/templatesData';
import type { ContextDrawerTarget } from '../types';

const SHEET_LINKS_0X3F: Array<{ num: string; title: string; desc: string; url: string }> = [
  { num: '01', title: '滑动窗口与双指针', desc: '定长/不定长滑窗、单序列/双序列双指针与分组循环', url: 'https://leetcode.cn/circle/discuss/0viNMK/' },
  { num: '02', title: '二分算法与二分答案', desc: '红蓝染色法、最大化最小值、最小化最大值与第 K 小', url: 'https://leetcode.cn/circle/discuss/SqopEo/' },
  { num: '03', title: '单调栈与矩形贡献', desc: '前后最近最值、贡献拆分法与字典序最小构造', url: 'https://leetcode.cn/circle/discuss/9oZFK9/' },
  { num: '04', title: '网格图 DFS 与 BFS', desc: '连通块、多源最短路、0-1 BFS 与综合状态搜索', url: 'https://leetcode.cn/circle/discuss/YiXPXW/' },
  { num: '05', title: '位运算与异或性质', desc: '子集枚举、LogTrick 与按位贪心试填法', url: 'https://leetcode.cn/circle/discuss/dHn9Vk/' },
  { num: '06', title: '图论算法专题', desc: 'Dijkstra、Floyd、拓扑排序、最小生成树、Tarjan 与网络流', url: 'https://leetcode.cn/circle/discuss/01LUak/' },
  { num: '07', title: '动态规划专题', desc: '背包、状态机、区间、状压、树形换根、数位与数据结构优化 DP', url: 'https://leetcode.cn/circle/discuss/tXLS3i/' },
  { num: '08', title: '常用数据结构', desc: '枚举右维护左、前后缀、差分、堆、并查集、树状数组与线段树', url: 'https://leetcode.cn/circle/discuss/mOr1u6/' },
  { num: '09', title: '数学与数论组合', desc: '筛法、模逆元、ExGCD、组合容斥、博弈 SG 与概率期望', url: 'https://leetcode.cn/circle/discuss/IYT3ss/' },
  { num: '10', title: '贪心与思维构造', desc: '邻项交换、反悔堆、中位数定理与不变量构造', url: 'https://leetcode.cn/circle/discuss/g6KTKL/' },
  { num: '11', title: '链表二叉树与回溯', desc: '树直径、LCA、树上差分、DFS 序与剪枝回溯', url: 'https://leetcode.cn/circle/discuss/K0n2gO/' },
  { num: '12', title: '字符串算法专题', desc: 'KMP、Z 函数、双模哈希、Manacher、AC 自动机与后缀自动机', url: 'https://leetcode.cn/circle/discuss/SJFwQI/' },
];

type PdfOpenTarget = Extract<ContextDrawerTarget, { kind: 'pdf' }>;

interface Props {
  onOpenPdf: (target: PdfOpenTarget) => void;
}

export function TemplatesHub({ onOpenPdf }: Props) {
  const [subTab, setSubTab] = useState<'templates' | 'sheets'>('templates');
  const [selectedCat, setSelectedCat] = useState<string>('全部');
  const [query, setQuery] = useState('');
  const [activeId, setActiveId] = useState<string>(ALGO_TEMPLATES[0]?.id ?? '');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of ALGO_TEMPLATES) {
      counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
    }
    return [['全部', ALGO_TEMPLATES.length] as const, ...Array.from(counts.entries())];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALGO_TEMPLATES.filter((t) => {
      if (selectedCat !== '全部' && t.category !== selectedCat) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.fileName.toLowerCase().includes(q) ||
        t.code.toLowerCase().includes(q)
      );
    });
  }, [selectedCat, query]);

  const activeTemplate: AlgoTemplateItem | undefined = useMemo(() => {
    return filtered.find((t) => t.id === activeId) ?? filtered[0];
  }, [filtered, activeId]);

  const handleCopy = async (item: AlgoTemplateItem) => {
    try {
      await navigator.clipboard.writeText(item.code);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = item.code;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedId(item.id);
    window.setTimeout(() => setCopiedId(null), 1600);
  };

  return (
    <div className="workspace-page">
      <section className="surface-card" style={{ padding: '1.15rem 1.35rem', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.85rem' }}>
          <div>
            <h1 style={{ margin: '0 0 0.3rem', fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <Code2 size={18} style={{ color: 'var(--color-accent)' }} aria-hidden="true" />
              <span>C++ 竞赛算法模板库与 0x3F 分类刷题题单</span>
            </h1>
            <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--color-text-2)' }}>
              完整收录 {ALGO_TEMPLATES.length} 份竞赛实测源码（含 C++20 起始脚手架、Python 自动对拍脚本与 12 大算法模块模板），支持全文检索与一键复制。
            </p>
          </div>
          <div className="btn-group">
            <button
              type="button"
              className={`btn btn--sm ${subTab === 'templates' ? 'btn--primary' : 'btn--secondary'}`}
              onClick={() => setSubTab('templates')}
            >
              <span>模板源码库 {ALGO_TEMPLATES.length}</span>
            </button>
            <button
              type="button"
              className={`btn btn--sm ${subTab === 'sheets' ? 'btn--primary' : 'btn--secondary'}`}
              onClick={() => setSubTab('sheets')}
            >
              <span>0x3F 专题与外部 OJ</span>
            </button>
            <button
              type="button"
              className="btn btn--secondary btn--sm"
              onClick={() =>
                onOpenPdf({
                  kind: 'pdf',
                  pdfUrl: 'materials/pdfs/XCPC_Algorithm_Templates_Full.pdf',
                  title: 'XCPC 完整 C++ 算法模板 PDF 手册',
                  subtitle: 'XCPC_Algorithm_Templates_Full.pdf',
                  pageNum: 1,
                })
              }
            >
              <FileText size={14} aria-hidden="true" />
              <span>预览完整模板 PDF</span>
            </button>
          </div>
        </div>
      </section>

      {subTab === 'templates' ? (
        <>
          <div className="surface-card" style={{ padding: '0.9rem 1.1rem', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', marginBottom: '0.75rem' }}>
              <div style={{ position: 'relative', flex: '1 1 260px', maxWidth: '420px' }}>
                <Search size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-3)' }} aria-hidden="true" />
                <input
                  type="search"
                  className="text-input"
                  style={{ width: '100%', paddingLeft: '2rem' }}
                  placeholder="搜索模板名或代码关键词，如 线段树 / Dinic / KMP / NTT / 对拍..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              <span className="num" style={{ fontSize: '0.82rem', color: 'var(--color-text-3)' }}>
                匹配 {filtered.length} / {ALGO_TEMPLATES.length} 份模板
              </span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {categories.map(([cat, cnt]) => (
                <button
                  key={cat}
                  type="button"
                  className={`chip chip--sm ${selectedCat === cat ? 'chip--active' : ''}`}
                  onClick={() => setSelectedCat(cat)}
                >
                  <span>{cat}</span>
                  <span className="num" style={{ opacity: 0.72, marginLeft: '0.3rem' }}>{cnt}</span>
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(240px, 310px) minmax(0, 1fr)', gap: '1rem', alignItems: 'start' }}>
            <aside className="surface-card" style={{ maxHeight: '72vh', overflowY: 'auto', padding: '0.55rem' }}>
              {filtered.map((item) => {
                const isAct = activeTemplate?.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    style={{
                      display: 'block',
                      width: '100%',
                      textAlign: 'left',
                      padding: '0.55rem 0.7rem',
                      marginBottom: '0.25rem',
                      borderRadius: '4px',
                      border: isAct ? '1px solid var(--color-accent)' : '1px solid transparent',
                      background: isAct ? 'var(--color-surface-2)' : 'transparent',
                      color: 'var(--color-text)',
                      cursor: 'pointer',
                    }}
                  >
                    <div style={{ fontSize: '0.72rem', color: 'var(--color-accent)', fontFamily: 'var(--font-mono)' }}>
                      {item.category}
                    </div>
                    <div style={{ fontSize: '0.86rem', fontWeight: isAct ? 600 : 500, marginTop: '0.12rem' }}>
                      {item.title}
                    </div>
                  </button>
                );
              })}
              {filtered.length === 0 && (
                <div style={{ padding: '1.5rem', textAlign: 'center', color: 'var(--color-text-3)', fontSize: '0.86rem' }}>
                  没有匹配的模板，请更换关键词。
                </div>
              )}
            </aside>

            <section className="surface-card" style={{ padding: '1rem 1.2rem', minWidth: 0 }}>
              {activeTemplate ? (
                <>
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                    <div>
                      <span style={{ fontSize: '0.76rem', color: 'var(--color-accent)', fontFamily: 'var(--font-mono)' }}>
                        {activeTemplate.category} · {activeTemplate.fileName}
                      </span>
                      <h2 style={{ margin: '0.2rem 0 0', fontSize: '1.12rem' }}>{activeTemplate.title}</h2>
                    </div>
                    <button
                      type="button"
                      className="btn btn--primary btn--sm"
                      onClick={() => handleCopy(activeTemplate)}
                    >
                      {copiedId === activeTemplate.id ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                      <span>{copiedId === activeTemplate.id ? '已复制完整代码' : '复制模板代码'}</span>
                    </button>
                  </div>
                  <p style={{ margin: '0 0 0.85rem', fontSize: '0.85rem', color: 'var(--color-text-2)' }}>
                    {activeTemplate.summary}
                  </p>
                  <div className="code-card">
                    <div className="code-card__head">
                      <span className="code-card__lang">{activeTemplate.lang.toUpperCase()}</span>
                      <span className="num" style={{ fontSize: '0.75rem', color: 'var(--color-text-3)' }}>
                        {activeTemplate.code.split('\n').length} 行
                      </span>
                    </div>
                    <pre className="exam-code-block" style={{ maxHeight: '62vh', overflow: 'auto' }}>
                      <code>
                        {activeTemplate.code.split('\n').map((line, idx) => (
                          <span key={idx} className="code-line">
                            <span className="code-line__num num" aria-hidden="true">{idx + 1}</span>
                            <span className="code-line__text">{line || ' '}</span>
                          </span>
                        ))}
                      </code>
                    </pre>
                  </div>
                </>
              ) : null}
            </section>
          </div>
        </>
      ) : (
        <section className="surface-card" style={{ padding: '1.2rem 1.35rem' }}>
          <h2 style={{ margin: '0 0 0.75rem', fontSize: '1.08rem' }}>灵茶山艾府 0x3F 十二大算法专题题单直链</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: '0.75rem', marginBottom: '1.35rem' }}>
            {SHEET_LINKS_0X3F.map((s) => (
              <a
                key={s.num}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-card"
                style={{ padding: '0.85rem 1rem', textDecoration: 'none', color: 'inherit', display: 'block' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--color-accent)', fontWeight: 600 }}>
                    SHEET {s.num}
                  </span>
                  <ExternalLink size={13} style={{ color: 'var(--color-text-3)' }} aria-hidden="true" />
                </div>
                <div style={{ fontWeight: 600, fontSize: '0.94rem', marginBottom: '0.25rem' }}>{s.title}</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--color-text-2)', lineHeight: 1.5 }}>{s.desc}</div>
              </a>
            ))}
          </div>

          <h2 style={{ margin: '0 0 0.65rem', fontSize: '1.05rem' }}>权威在线评测与知识百科直链</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
            {[
              ['OI Wiki 中文算法百科', 'https://oi-wiki.org/'],
              ['CP-Algorithms 英文百科', 'https://cp-algorithms.com/'],
              ['QOJ 区域赛补题站', 'https://qoj.ac/'],
              ['Codeforces Gym', 'https://codeforces.com/gyms'],
              ['PTA 天梯赛官方练习集', 'https://pintia.cn/problem-sets/994805046380707840/problems'],
              ['码蹄集百度之星专区', 'https://matiji.net/astar'],
              ['AtCoder Problems 进度表', 'https://kenkoooo.com/atcoder/#/table/'],
              ['AtCoder 启发式 AHC', 'https://atcoder.jp/contests/archive?ratedType=2'],
              ['洛谷能力全面提升题单', 'https://www.luogu.com.cn/training/9391'],
              ['HPC101 浙大超算手册', 'https://hpc101.zjusct.io/'],
              ['Hello CTF 教程', 'https://hello-ctf.com/'],
              ['BUUCTF 在线靶场', 'https://buuoj.cn/'],
              ['慕测软件测试平台', 'https://www.mooctest.net'],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary btn--sm"
              >
                <span>{label}</span>
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
