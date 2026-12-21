import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  Flame,
  Keyboard,
  Layers,
  Search,
  X,
} from 'lucide-react';
import type { MockPaper } from '../types';
import type { CramCategoryId } from '../data/examCramData';
import type { StudyCardSummary, StudyProblemSummary } from '../data/studyIndex.generated';
import { expandSearchQuery, scoreSmartText } from '../utils/smartSearch';
import { stripMarkdownPlain } from '../utils/markdownPlain';

const STATIC_PAPER_SHORTCUTS: Array<{ id: number; title: string }> = [
  { id: 28, title: '★ 核心考点自动判分卷一 · 复杂度、STL 与 ICPC/CCPC 单选（30 题）' },
  { id: 29, title: '★ 核心考点自动判分卷二 · 天梯赛、百度之星与 DP/图论单选（30 题）' },
  { id: 30, title: '★ 核心考点自动判分卷三 · 华为软挑与系统能力大赛单选（30 题）' },
  { id: 31, title: '★ 核心考点自动判分卷四 · 并行计算 PAC、CTF 与软件测试单选（30 题）' },
  { id: 1, title: 'ACM-ICPC 2026 亚洲区域赛 成都站原卷真题（13 题）' },
  { id: 2, title: 'ACM-ICPC 2025 东亚区决赛 EC-Final 原卷真题（12 题）' },
  { id: 10, title: 'ACM-ICPC 2025 全球总决赛 World Finals 原卷与官方题解（12 题）' },
  { id: 18, title: '团体程序设计天梯赛 GPLT · L1 基础级真题全集（96 题）' },
  { id: 19, title: '团体程序设计天梯赛 GPLT · L2 进阶级精讲真题全集（48 题）' },
  { id: 20, title: '团体程序设计天梯赛 GPLT · L3 登顶级与 2024–2025 真题合集（77 题）' },
  { id: 21, title: '百度之星·程序设计大赛 Astar 2023–2025 真题卷（32 题）' },
  { id: 22, title: '华为软件精英挑战赛 CodeCraft 2024–2025 官方赛题卷（7 题）' },
  { id: 23, title: '全国大学生计算机系统能力大赛 NSCSCC 四大赛道真题卷（22 题）' },
  { id: 24, title: '全国并行应用挑战赛 PAC 2020–2024 高性能优化真题卷（4 题）' },
  { id: 25, title: '全国大学生信息安全竞赛 CISCN 第 17–19 届真题卷（80 题）' },
  { id: 26, title: '强网杯第 8–10 届与羊城杯 CTF 真题卷（139 题）' },
  { id: 27, title: '全国大学生软件测试大赛开发者测试 Java JUnit 真题卷（16 题）' },
];

const STATIC_CRAM_SHORTCUTS: Array<{
  cat: 'all' | CramCategoryId;
  title: string;
  meta: string;
  keywords: string;
}> = [
  {
    cat: 'all',
    title: '考前速背 · 高回报必背总库（86 条全收）',
    meta: '考前速背 · 盲背自测 + 口诀 + A4 打印',
    keywords: '考前 速背 必背 口诀 汇总 冲刺 盲背 cram 白名单',
  },
  {
    cat: 'instructor',
    title: '广工 2025 白名单选赛与避水情报（8 条）',
    meta: '考前速背 · 白名单选赛情报',
    keywords: '白名单 避水 蓝桥杯 码蹄杯 等级 特级 一级 二级 icpc ccpc gplt 规划',
  },
  {
    cat: 'units',
    title: '数据规模、整型极值与系统位宽换算（8 组）',
    meta: '考前速背 · 规模位宽换算',
    keywords: '数据规模 复杂度 整型 int long long 2的幂 sv39 缓存行 avx simd 令牌',
  },
  {
    cat: 'corollaries',
    title: '赛场 3 秒秒杀二级结论大全（12 条）',
    meta: '考前速背 · 二级结论',
    keywords: '二级结论 秒杀 欧拉路 树直径 重心 中位数 gcd 异或 逆序对 dilworth 流水线 rsa pitest',
  },
  {
    cat: 'conclusions',
    title: '算法结构与系统安全选型对照表（6 张）',
    meta: '考前速背 · 选型对照表',
    keywords: '对照表 线段树 树状数组 最短路 字符串 pwn checksec mvcc openmp',
  },
  {
    cat: 'templates',
    title: '赛场必背 C++ / Python / JUnit 核心骨架（8 套）',
    meta: '考前速背 · 必背代码骨架',
    keywords: '模板 代码 骨架 customhash dsu dijkstra bit 快速幂 tarjan pwntools junit',
  },
  {
    cat: 'playbooks',
    title: '九大赛道拿奖实战套路与节奏（8 套）',
    meta: '考前速背 · 拿奖实战套路',
    keywords: '套路 节奏 拿奖 icpc 天梯赛 百度之星 华为软挑 系统能力大赛 pac ctf 软件测试',
  },
];

type PaletteItem =
  | { kind: 'reader'; id: string; title: string; meta: string }
  | { kind: 'cram'; id: 'all' | CramCategoryId; title: string; meta: string }
  | { kind: 'card'; id: string; title: string; meta: string }
  | { kind: 'problem'; id: string; title: string; meta: string }
  | { kind: 'paper'; id: number; title: string; meta: string };

export function CommandPaletteModal({
  open,
  cards,
  problems,
  papers,
  onClose,
  onSelectCard,
  onSelectProblem,
  onSelectPaper,
  onSelectCram,
  onSearchReader,
}: {
  open: boolean;
  cards: StudyCardSummary[];
  problems: StudyProblemSummary[];
  papers?: MockPaper[];
  onClose: () => void;
  onSelectCard: (cardId: string) => void;
  onSelectProblem: (problemId: string) => void;
  onSelectPaper: (paperId: number) => void;
  onSelectCram?: (cat: 'all' | CramCategoryId) => void;
  onSearchReader: (query: string) => void;
}) {
  const [query, setQuery] = useState('');
  const [exactOnly, setExactOnly] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    setActiveIdx(0);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.setTimeout(() => {
      inputRef.current?.focus();
      inputRef.current?.select();
    }, 20);
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const expanded = useMemo(() => expandSearchQuery(query, { exactOnly }), [query, exactOnly]);

  const items = useMemo<PaletteItem[]>(() => {
    const out: PaletteItem[] = [];
    const q = query.trim();
    if (q) {
      out.push({
        kind: 'reader',
        id: q,
        title: `在全文检索中搜索「${q}」`,
        meta:
          expanded.expandedAliases.length > 0
            ? `已自动扩展：${expanded.expandedAliases.slice(0, 4).join(' / ')}`
            : '跨 129 段备赛指南、136 份 C++ 模板与 504 页官方真题/模板 PDF',
      });
    }

    const paperList = papers && papers.length > 0 ? papers : STATIC_PAPER_SHORTCUTS;

    if (onSelectCram) {
      STATIC_CRAM_SHORTCUTS.map((scItem) => ({
        scItem,
        sc: q ? scoreSmartText(`${scItem.title} ${scItem.meta} ${scItem.keywords}`, expanded) : 1,
      }))
        .filter((x) => x.sc > 0)
        .sort((a, b) => b.sc - a.sc)
        .slice(0, q ? 3 : 1)
        .forEach(({ scItem }) => {
          out.push({
            kind: 'cram',
            id: scItem.cat,
            title: scItem.title,
            meta: scItem.meta,
          });
        });
    }

    cards
      .map((c) => ({ c, sc: scoreSmartText(c.searchText, expanded) }))
      .filter((x) => x.sc > 0)
      .sort((a, b) => b.sc - a.sc)
      .slice(0, q ? 5 : 4)
      .forEach(({ c }) => {
        out.push({
          kind: 'card',
          id: c.id,
          title: stripMarkdownPlain(c.title),
          meta: `考点精读 · ${c.syllabusTag}`,
        });
      });

    problems
      .map((p) => ({ p, sc: scoreSmartText(p.searchText, expanded) }))
      .filter((x) => x.sc > 0)
      .sort((a, b) => b.sc - a.sc)
      .slice(0, q ? 5 : 4)
      .forEach(({ p }) => {
        out.push({
          kind: 'problem',
          id: p.id,
          title: stripMarkdownPlain(p.title),
          meta: `真题精讲 · ${p.sourceBadge} · ${p.typeLabel}`,
        });
      });

    paperList
      .map((p) => ({ p, sc: scoreSmartText(`${p.id} ${p.title}`, expanded) }))
      .filter((x) => x.sc > 0)
      .sort((a, b) => b.sc - a.sc)
      .slice(0, q ? 4 : 3)
      .forEach(({ p }) => {
        out.push({ kind: 'paper', id: p.id, title: p.title, meta: `在线刷题 · 套卷 ${p.id}` });
      });

    return out;
  }, [query, expanded, cards, problems, papers]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query, exactOnly]);

  const runItem = (item: PaletteItem) => {
    if (item.kind === 'reader') onSearchReader(item.id);
    else if (item.kind === 'cram') onSelectCram?.(item.id);
    else if (item.kind === 'card') onSelectCard(item.id);
    else if (item.kind === 'problem') onSelectProblem(item.id);
    else onSelectPaper(item.id);
    onClose();
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((i) => Math.min(items.length - 1, i + 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((i) => Math.max(0, i - 1));
      } else if (e.key === 'Enter' && items[activeIdx]) {
        e.preventDefault();
        runItem(items[activeIdx]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, items, activeIdx, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="全局快速检索与跳转"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="palette-modal">
        <div className="palette-modal__head">
          <Search size={17} className="search-field__icon" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            className="palette-modal__input"
            placeholder="搜考点、真题、套卷或缩写（如 ICPC、GPLT、Tarjan、Dinic、Sv39、ROP、JUnit）…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button
              type="button"
              className="icon-btn icon-btn--xs"
              aria-label="清空搜索"
              onClick={() => setQuery('')}
            >
              <X size={14} aria-hidden="true" />
            </button>
          )}
          <button type="button" className="btn btn--ghost btn--xs" onClick={onClose}>
            ESC
          </button>
        </div>

        {expanded.availableAliases.length > 0 && (
          <div className="palette-modal__alias">
            <span>
              {exactOnly
                ? '已开启「仅搜原词」（未展开同义词）'
                : `智能扩展同义词：${expanded.expandedAliases.slice(0, 5).join(' · ')}`}
            </span>
            <button
              type="button"
              className="btn btn--ghost btn--xs"
              onClick={() => setExactOnly((v) => !v)}
            >
              {exactOnly ? '恢复同义词扩展' : '仅搜原词'}
            </button>
          </div>
        )}

        <div className="palette-modal__list" role="listbox" aria-label="快捷跳转结果">
          {items.length === 0 ? (
            <div className="combobox__empty">未找到匹配项，按 Enter 可尝试在全文检索中查找</div>
          ) : (
            items.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={`${item.kind}-${item.id}`}
                  type="button"
                  role="option"
                  aria-selected={active}
                  className={active ? 'palette-item palette-item--active' : 'palette-item'}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => runItem(item)}
                >
                  <span className="palette-item__icon" aria-hidden="true">
                    {item.kind === 'reader' ? (
                      <Search size={15} />
                    ) : item.kind === 'cram' ? (
                      <Flame size={15} />
                    ) : item.kind === 'card' ? (
                      <BookOpen size={15} />
                    ) : item.kind === 'problem' ? (
                      <ClipboardCheck size={15} />
                    ) : (
                      <Layers size={15} />
                    )}
                  </span>
                  <span className="palette-item__body">
                    <span className="palette-item__title">{item.title}</span>
                    <span className="palette-item__meta">{stripMarkdownPlain(item.meta)}</span>
                  </span>
                  <ArrowRight size={14} className="palette-item__go" aria-hidden="true" />
                </button>
              );
            })
          )}
        </div>

        <footer className="palette-modal__foot">
          <span>↑ ↓ 选择 · Enter 跳转 · 支持赛事与算法简称（ICPC / GPLT / DSU / Tarjan / ROP / JUnit）</span>
        </footer>
      </div>
    </div>
  );
}

export function ShortcutsHelpModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const rows: Array<[string, string]> = [
    ['Ctrl / ⌘ + K', '打开全局快搜与直达面板（支持同义词与拼音首字母）'],
    ['?', '打开 / 关闭本快捷键速查弹窗'],
    ['A – D 或 1 – 4', '在线刷题视图中快速选择当前题选项'],
    ['← / →', '在线刷题切换上一题 / 下一题；文档预览弹窗内上下翻页'],
    ['Esc', '关闭当前弹窗、抽屉或退出全屏思维导图'],
    ['滚轮 / 双击 / 拖拽', '思维导图 60%–800% 原生矢量缩放、定点放大与平移'],
  ];

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="键盘快捷键速查"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="shortcuts-modal">
        <header className="shortcuts-modal__head">
          <div className="btn-group">
            <Keyboard size={17} aria-hidden="true" />
            <strong>键盘快捷键速查</strong>
          </div>
          <button
            type="button"
            className="icon-btn icon-btn--sm"
            aria-label="关闭快捷键弹窗"
            onClick={onClose}
          >
            <X size={16} aria-hidden="true" />
          </button>
        </header>
        <div className="shortcuts-modal__body">
          {rows.map(([keys, desc]) => (
            <div key={keys} className="shortcut-row">
              <kbd className="kbd-hint shortcut-row__key">{keys}</kbd>
              <span className="shortcut-row__desc">{desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
