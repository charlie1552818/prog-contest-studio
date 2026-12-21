import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  Copy,
  Eye,
  EyeOff,
  FileDown,
  Flame,
  GitBranch,
  Printer,
  RotateCcw,
  Search,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import {
  ALL_CRAM_ITEMS,
  CRAM_CATEGORY_META,
  type CramCategoryId,
  type CramItem,
} from '../data/examCramData';
import type { CramProgressState } from '../utils/cramStore';
import { downloadTextFile } from '../utils/quizBankTools';
import { expandSearchQuery, scoreSmartText } from '../utils/smartSearch';
import { RichExamContent, RichInline } from './RichExamContent';
import { EmptyState, ScrollStrip, ToastNotice, UsageTipPopover } from './UiPrimitives';

const CHAPTER_OPTIONS: Array<{ id: string; label: string }> = [
  { id: 'all', label: '全部赛道' },
  { id: 'ch1', label: '赛道 1 · ACM-ICPC' },
  { id: 'ch2', label: '赛道 2 · CCPC 与 CF 专题' },
  { id: 'ch3', label: '赛道 3 · 天梯赛 GPLT' },
  { id: 'ch4', label: '赛道 4 · 百度之星 Astar' },
  { id: 'ch5', label: '赛道 5 · 华为软挑 CodeCraft' },
  { id: 'ch6', label: '赛道 6 · 系统能力大赛 NSCSCC' },
  { id: 'ch7', label: '赛道 7 · 并行计算 PAC' },
  { id: 'ch8', label: '赛道 8 · CISCN 与强网杯 CTF' },
  { id: 'ch9', label: '赛道 9 · 软件测试大赛' },
  { id: 'general', label: '通用白名单与规模换算' },
];

function buildCramMarkdownExport(items: CramItem[], scopeTitle: string): string {
  const today = new Date().toISOString().slice(0, 10);
  const lines: string[] = [
    `# 广工编程竞赛工作台 · 赛前高回报速背总单（${today}）`,
    '',
    `> 导出范围：${scopeTitle} · 共 **${items.length}** 条核心必背条目 · 来源：编程竞赛工作台`,
    '',
  ];

  for (const cat of CRAM_CATEGORY_META) {
    const group = items.filter((it) => it.category === cat.id);
    if (group.length === 0) continue;
    lines.push(`## ${cat.label}（${group.length} 条）`, '', `> ${cat.tagline}`, '');
    group.forEach((it, idx) => {
      lines.push(
        `### ${idx + 1}. [${it.roi}级] ${it.title}（${it.chapterLabel}）`,
        '',
        it.coreAnswer.trim(),
        '',
      );
      if (it.table) {
        lines.push(`| ${it.table.headers.join(' | ')} |`);
        lines.push(`| ${it.table.headers.map(() => '---').join(' | ')} |`);
        it.table.rows.forEach((row) => {
          lines.push(`| ${row.join(' | ')} |`);
        });
        lines.push('');
      }
      if (it.code) {
        lines.push('```c', it.code.trim(), '```', '');
      }
      lines.push(`- **背诵口诀**：${it.mnemonic}`);
      lines.push(`- **赛场易错点**：${it.pitfall}`, '', '---', '');
    });
  }
  return lines.join('\n');
}

interface ExamCramVaultProps {
  initialCategory?: 'all' | CramCategoryId;
  cramState: CramProgressState;
  onToggleMemorized: (id: string) => void;
  onToggleStarred: (id: string) => void;
  onResetCramProgress: () => void;
  onOpenContext: (corpusId: string, highlight?: string) => void;
  onJumpToProblem: (problemId: string) => void;
  onJumpToTopic: (topicId: string) => void;
}

export function ExamCramVault({
  initialCategory = 'all',
  cramState,
  onToggleMemorized,
  onToggleStarred,
  onResetCramProgress,
  onOpenContext,
  onJumpToProblem,
  onJumpToTopic,
}: ExamCramVaultProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | CramCategoryId>(initialCategory);

  useEffect(() => {
    setActiveCategory(initialCategory);
  }, [initialCategory]);
  const [chapterFilter, setChapterFilter] = useState<string>('all');
  const [onlyTierS, setOnlyTierS] = useState<boolean>(false);
  const [onlyUnmemorized, setOnlyUnmemorized] = useState<boolean>(false);
  const [onlyStarred, setOnlyStarred] = useState<boolean>(false);
  const [query, setQuery] = useState<string>('');
  const [blindMode, setBlindMode] = useState<boolean>(false);
  const [revealedMap, setRevealedMap] = useState<Record<string, boolean>>({});
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg(null), 2200);
  };

  const categoryCounts = useMemo(() => {
    const map: Record<'all' | CramCategoryId, number> = {
      all: ALL_CRAM_ITEMS.length,
      instructor: 0,
      formulas: 0,
      units: 0,
      corollaries: 0,
      conclusions: 0,
      templates: 0,
      playbooks: 0,
    };
    for (const it of ALL_CRAM_ITEMS) {
      map[it.category] += 1;
    }
    return map;
  }, []);

  const progressStats = useMemo(() => {
    const total = ALL_CRAM_ITEMS.length;
    const memorized = ALL_CRAM_ITEMS.filter((it) => Boolean(cramState.memorizedIds[it.id])).length;
    const tierSTotal = ALL_CRAM_ITEMS.filter((it) => it.roi === 'S').length;
    const tierSMemorized = ALL_CRAM_ITEMS.filter(
      (it) => it.roi === 'S' && Boolean(cramState.memorizedIds[it.id]),
    ).length;
    const starred = ALL_CRAM_ITEMS.filter((it) => Boolean(cramState.starredIds[it.id])).length;
    return {
      total,
      memorized,
      pct: total > 0 ? Math.round((memorized / total) * 100) : 0,
      tierSTotal,
      tierSMemorized,
      starred,
    };
  }, [cramState]);

  const expandedQuery = useMemo(() => expandSearchQuery(query), [query]);

  const filteredItems = useMemo(() => {
    const qTrim = query.trim();
    const out: Array<{ item: CramItem; score: number }> = [];
    for (const it of ALL_CRAM_ITEMS) {
      if (activeCategory !== 'all' && it.category !== activeCategory) continue;
      if (chapterFilter !== 'all') {
        if (chapterFilter === 'general') {
          if (it.chapterId !== 'all') continue;
        } else if (it.chapterId !== chapterFilter) {
          continue;
        }
      }
      if (onlyTierS && it.roi !== 'S') continue;
      if (onlyUnmemorized && cramState.memorizedIds[it.id]) continue;
      if (onlyStarred && !cramState.starredIds[it.id]) continue;

      if (!qTrim) {
        out.push({ item: it, score: 1 });
      } else {
        const tableText = it.table
          ? `${it.table.headers.join(' ')} ${it.table.rows.map((r) => r.join(' ')).join(' ')}`
          : '';
        const hay = `${it.title} ${it.chapterLabel} ${it.recallPrompt} ${it.coreAnswer} ${it.mnemonic} ${it.pitfall} ${it.code ?? ''} ${tableText} ${it.tags.join(' ')}`;
        const sc = scoreSmartText(hay, expandedQuery);
        if (sc > 0) out.push({ item: it, score: sc });
      }
    }
    if (qTrim) {
      out.sort((a, b) => b.score - a.score);
    }
    return out.map((x) => x.item);
  }, [
    activeCategory,
    chapterFilter,
    onlyTierS,
    onlyUnmemorized,
    onlyStarred,
    cramState,
    query,
    expandedQuery,
  ]);

  const groupedDisplay = useMemo(() => {
    return CRAM_CATEGORY_META.map((meta) => ({
      meta,
      items: filteredItems.filter((it) => it.category === meta.id),
    })).filter((g) => g.items.length > 0);
  }, [filteredItems]);

  const handleToggleBlindMode = () => {
    const next = !blindMode;
    setBlindMode(next);
    setRevealedMap({});
    showToast(
      next
        ? '已开启「盲背遮挡自测」：先看触发问句默背，再点卡片核对答案'
        : '已关闭盲背遮挡，恢复全文速览模式',
    );
  };

  const handleCopyCode = async (code: string, title: string) => {
    try {
      await navigator.clipboard.writeText(code);
      showToast(`已复制模板代码：${title.slice(0, 18)}`);
    } catch {
      showToast('复制失败，请检查剪贴板权限');
    }
  };

  const handleExportMd = () => {
    const scopeLabel =
      activeCategory === 'all'
        ? onlyTierS
          ? '全库 S 级必背'
          : '全库 7 大分类'
        : CRAM_CATEGORY_META.find((c) => c.id === activeCategory)?.label ?? activeCategory;
    const md = buildCramMarkdownExport(filteredItems, scopeLabel);
    const today = new Date().toISOString().slice(0, 10);
    downloadTextFile(`gdut-contest-cram-vault-${activeCategory}-${today}.md`, md);
    showToast(`已导出考前速背单（${filteredItems.length} 条 Markdown）`);
  };

  const resetFilters = () => {
    setActiveCategory('all');
    setChapterFilter('all');
    setOnlyTierS(false);
    setOnlyUnmemorized(false);
    setOnlyStarred(false);
    setQuery('');
  };

  return (
    <div className="cram-page">
      <ToastNotice message={toastMsg} />

      {/* Print-only A4 Cram Sheet Header */}
      <header className="print-only-header">
        <h1>广工编程竞赛工作台 · 赛前高回报速背总单（A4 打印版）</h1>
        <p>
          涵盖白名单选赛情报 · 36 条核心公式 · 规模位宽换算 · 二级结论 · 选型对照表 · 核心代码骨架 · 各大赛拿奖套路（共{' '}
          {filteredItems.length} 条）
        </p>
      </header>

      {/* Page Header */}
      <header className="page-header no-print" aria-label="考前速背页眉">
        <div className="page-header__main">
          <h1>考前速背 · 高回报必背总库</h1>
          <p className="page-header__sub">
            汇总广工九大硬核编程竞赛赛前必背的高回报条目：8 条白名单与避水情报 · 36 条核心公式 · 8 组规模与位宽换算 · 12 条二级结论 · 6 张选型对照表 · 8 套代码骨架 · 8 套各赛道拿奖套路。
          </p>
        </div>
        <div className="page-header__meta">
          <button
            type="button"
            className={blindMode ? 'btn btn--primary btn--sm' : 'btn btn--secondary btn--sm'}
            aria-pressed={blindMode}
            onClick={handleToggleBlindMode}
          >
            {blindMode ? <Eye size={14} aria-hidden="true" /> : <EyeOff size={14} aria-hidden="true" />}
            <span>{blindMode ? '退出盲背自测' : '开启盲背遮挡自测'}</span>
          </button>
          <button
            type="button"
            className="btn btn--secondary btn--sm"
            onClick={handleExportMd}
            title="将当前筛选结果导出为 Markdown 考前速背文档"
          >
            <FileDown size={14} aria-hidden="true" />
            <span>导出速背单 (.md)</span>
          </button>
          <button
            type="button"
            className="btn btn--secondary btn--sm"
            onClick={() => window.print()}
            title="排版为 A4 黑白考前速背单直接打印"
          >
            <Printer size={14} aria-hidden="true" />
            <span>打印 A4 速背单</span>
          </button>
          <UsageTipPopover
            summary="考前 2 小时最高效用法：① 先勾「仅看 S 级必背」+ 开启「盲背遮挡自测」；② 只看上方问句在脑中默念/默写，点「核对答案」秒对口诀与避坑；③ 背熟的点「已背会 ✓」，易混的点「★ 标星」考前 15 分钟专刷标星项！"
            showRoleLegend={false}
          />
        </div>
      </header>

      {/* Memorization Mastery Progress Banner */}
      <section className="cram-progress-banner no-print" aria-label="考前速背掌握进度">
        <div className="cram-progress-banner__top">
          <div className="cram-progress-banner__stats">
            <span className="cram-progress-banner__pill num">
              <Flame size={15} aria-hidden="true" />
              <strong>
                总背诵进度：{progressStats.memorized} / {progressStats.total}（{progressStats.pct}%）
              </strong>
            </span>
            <span className="badge badge--warning num">
              S 级必背：{progressStats.tierSMemorized} / {progressStats.tierSTotal}
            </span>
            <span className="badge num">
              <Star size={12} aria-hidden="true" />
              易忘标星：{progressStats.starred} 条
            </span>
          </div>

          <div className="btn-group">
            {blindMode && (
              <>
                <button
                  type="button"
                  className="btn btn--secondary btn--xs"
                  onClick={() => {
                    const allOpen: Record<string, boolean> = {};
                    filteredItems.forEach((it) => {
                      allOpen[it.id] = true;
                    });
                    setRevealedMap(allOpen);
                  }}
                >
                  <Eye size={13} aria-hidden="true" />
                  <span>本页全揭晓</span>
                </button>
                <button
                  type="button"
                  className="btn btn--ghost btn--xs"
                  onClick={() => setRevealedMap({})}
                >
                  <EyeOff size={13} aria-hidden="true" />
                  <span>全重新遮挡</span>
                </button>
              </>
            )}
            {progressStats.memorized > 0 && (
              <button
                type="button"
                className="btn btn--ghost btn--xs"
                onClick={() => {
                  onResetCramProgress();
                  showToast('已重置本机速背打卡进度');
                }}
                title="清空已背会打卡，重新开一轮考前速背"
              >
                <RotateCcw size={13} aria-hidden="true" />
                <span>重置打卡</span>
              </button>
            )}
          </div>
        </div>
        <div className="mini-progress mini-progress--md">
          <span className="mini-progress__fill" style={{ width: `${progressStats.pct}%` }} />
        </div>
      </section>

      {/* 7 High-ROI Category Tabs */}
      <div className="cram-cat-bar no-print">
        <ScrollStrip role="tablist" ariaLabel="考前速背七大高回报分类" className="underline-tabs-strip">
          <button
            type="button"
            role="tab"
            className="underline-tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => setActiveCategory('all')}
          >
            <span>全部速背</span>
            <span className="underline-tab__count num">{categoryCounts.all}</span>
          </button>
          {CRAM_CATEGORY_META.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              className="underline-tab"
              aria-selected={activeCategory === cat.id}
              onClick={() => setActiveCategory(cat.id)}
            >
              <span>{cat.label}</span>
              <span className="underline-tab__count num">{categoryCounts[cat.id]}</span>
            </button>
          ))}
        </ScrollStrip>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="cram-toolbar no-print" role="region" aria-label="速背筛选与搜索">
        <div className="cram-toolbar__toggles">
          <button
            type="button"
            className={onlyTierS ? 'chip chip--active chip--sm' : 'chip chip--sm'}
            aria-pressed={onlyTierS}
            onClick={() => setOnlyTierS((v) => !v)}
          >
            <Sparkles size={12} aria-hidden="true" />
            <span>仅看 S 级必背</span>
            <span className="chip__count num">{progressStats.tierSTotal}</span>
          </button>
          <button
            type="button"
            className={onlyUnmemorized ? 'chip chip--active chip--sm' : 'chip chip--sm'}
            aria-pressed={onlyUnmemorized}
            onClick={() => setOnlyUnmemorized((v) => !v)}
          >
            <span>仅看未背会</span>
            <span className="chip__count num">{progressStats.total - progressStats.memorized}</span>
          </button>
          <button
            type="button"
            className={onlyStarred ? 'chip chip--active chip--sm' : 'chip chip--sm'}
            aria-pressed={onlyStarred}
            onClick={() => setOnlyStarred((v) => !v)}
          >
            <Star size={12} aria-hidden="true" />
            <span>易忘标星</span>
            <span className="chip__count num">{progressStats.starred}</span>
          </button>
        </div>

        <div className="cram-toolbar__right">
          <select
            className="select-input"
            aria-label="按赛道筛选速背项"
            value={chapterFilter}
            onChange={(e) => setChapterFilter(e.target.value)}
          >
            {CHAPTER_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>

          <div className="search-field cram-toolbar__search">
            <Search size={14} className="search-field__icon" aria-hidden="true" />
            <input
              type="search"
              className="search-field__input"
              placeholder="搜公式 / 换算 / 二级结论 / 模板 / 口诀…"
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
                <X size={13} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results Summary Line */}
      <div className="cram-summary-line no-print">
        <span className="badge num">
          当前展示 {filteredItems.length} / {ALL_CRAM_ITEMS.length} 条高回报必背项
        </span>
        {(activeCategory !== 'all' ||
          chapterFilter !== 'all' ||
          onlyTierS ||
          onlyUnmemorized ||
          onlyStarred ||
          query.trim()) && (
          <button type="button" className="btn btn--ghost btn--xs" onClick={resetFilters}>
            重置全部筛选
          </button>
        )}
      </div>

      {/* Main Content Groups */}
      {groupedDisplay.length === 0 ? (
        <EmptyState
          icon={<CheckCircle2 size={24} />}
          title={onlyUnmemorized ? '当前筛选下的必背项已全部背完！' : '没有找到匹配的速背条目'}
          description={
            onlyUnmemorized
              ? '太稳了！可关闭「仅看未背会」或开启「盲背遮挡自测」再来一轮考前抽查。'
              : '试试清空搜索词或放宽章节、S 级与标星筛选条件。'
          }
          action={
            <button type="button" className="btn btn--primary btn--sm" onClick={resetFilters}>
              显示全部 {ALL_CRAM_ITEMS.length} 条速背项
            </button>
          }
        />
      ) : (
        <div className="cram-groups-stack">
          {groupedDisplay.map(({ meta, items }) => (
            <section
              key={meta.id}
              className="cram-group"
              aria-label={`${meta.label}（${items.length} 条）`}
            >
              <header className="cram-group__head">
                <div className="cram-group__head-left">
                  <h2 className="cram-group__title">{meta.label}</h2>
                  <span className="badge badge--accent num">{items.length} 条</span>
                  <span className="badge">{meta.roiHint}</span>
                </div>
                <p className="cram-group__tagline">{meta.tagline}</p>
              </header>

              <div
                className={
                  meta.id === 'templates' || meta.id === 'conclusions'
                    ? 'cram-grid cram-grid--wide'
                    : 'cram-grid'
                }
              >
                {items.map((item) => {
                  const isMemorized = Boolean(cramState.memorizedIds[item.id]);
                  const isStarred = Boolean(cramState.starredIds[item.id]);
                  const isMasked = blindMode && !revealedMap[item.id];
                  const catMeta = CRAM_CATEGORY_META.find((c) => c.id === item.category);

                  return (
                    <article
                      key={item.id}
                      className={
                        isMemorized ? 'cram-card cram-card--memorized' : 'cram-card'
                      }
                    >
                      <header className="cram-card__head">
                        <div className="badge-row">
                          <span
                            className={
                              item.roi === 'S'
                                ? 'badge badge--ink'
                                : 'badge badge--accent'
                            }
                          >
                            {item.roi === 'S' ? 'S 级必背' : 'A 级高频'}
                          </span>
                          <span className="badge">{item.chapterLabel}</span>
                          {activeCategory === 'all' && catMeta && (
                            <span className="badge">{catMeta.shortLabel}</span>
                          )}
                        </div>
                        <div className="cram-card__controls no-print">
                          <button
                            type="button"
                            className={isStarred ? 'icon-btn icon-btn--active' : 'icon-btn'}
                            aria-pressed={isStarred}
                            aria-label={isStarred ? '取消易忘标星' : '标星为易忘重点'}
                            title={isStarred ? '已标星为易忘重点（点击取消）' : '标星为易忘重点'}
                            onClick={() => onToggleStarred(item.id)}
                          >
                            <Star
                              size={15}
                              fill={isStarred ? 'currentColor' : 'none'}
                              aria-hidden="true"
                            />
                          </button>
                          <button
                            type="button"
                            className={
                              isMemorized
                                ? 'cram-check-pill cram-check-pill--done'
                                : 'cram-check-pill'
                            }
                            aria-pressed={isMemorized}
                            onClick={() => onToggleMemorized(item.id)}
                          >
                            <Check size={13} aria-hidden="true" />
                            <span>{isMemorized ? '已背会' : '标记背会'}</span>
                          </button>
                        </div>
                      </header>

                      <h3 className="cram-card__title">
                        <RichInline text={item.title} />
                      </h3>

                      {/* Active Recall Prompt (always visible in blind mode) */}
                      <p className="cram-card__prompt">
                        <span className="cram-card__prompt-tag">默背自测</span>
                        <RichInline text={item.recallPrompt} />
                      </p>

                      {isMasked ? (
                        <div className="cram-blind-cover no-print">
                          <div className="cram-blind-cover__meta">
                            <EyeOff size={15} aria-hidden="true" />
                            <span>
                              答案、口诀与避坑已遮挡
                              {item.table ? '（含对照表）' : ''}
                              {item.code ? '（含代码骨架）' : ''}
                            </span>
                          </div>
                          <button
                            type="button"
                            className="btn btn--primary btn--sm"
                            onClick={() =>
                              setRevealedMap((prev) => ({ ...prev, [item.id]: true }))
                            }
                          >
                            <Eye size={14} aria-hidden="true" />
                            <span>点击核对答案</span>
                          </button>
                        </div>
                      ) : (
                        <div className="cram-card__body">
                          <div className="cram-card__answer">
                            <RichExamContent markdown={item.coreAnswer} />
                          </div>

                          {item.table && (
                            <div className="table-scroll cram-table-wrap">
                              <table className="data-table">
                                {item.table.caption && (
                                  <caption className="visually-hidden">{item.table.caption}</caption>
                                )}
                                <thead>
                                  <tr>
                                    {item.table.headers.map((h, hIdx) => (
                                      <th key={hIdx}>
                                        <RichInline text={h} />
                                      </th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody>
                                  {item.table.rows.map((row, rIdx) => (
                                    <tr key={rIdx}>
                                      {row.map((cell, cIdx) => (
                                        <td key={cIdx}>
                                          <RichInline text={cell} />
                                        </td>
                                      ))}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          )}

                          {item.code && (
                            <div className="cram-code-wrap">
                              <div className="cram-code-wrap__head">
                                <span className="cram-code-wrap__lang">
                                  <Code2 size={13} aria-hidden="true" />
                                  <span>赛场核心代码骨架</span>
                                </span>
                                <button
                                  type="button"
                                  className="btn btn--ghost btn--xs no-print"
                                  onClick={() => void handleCopyCode(item.code!, item.title)}
                                >
                                  <Copy size={12} aria-hidden="true" />
                                  <span>复制代码</span>
                                </button>
                              </div>
                              <pre className="cram-code">
                                <code>{item.code}</code>
                              </pre>
                            </div>
                          )}

                          <div className="cram-mnemonic-box">
                            <span className="cram-mnemonic-box__label">速记口诀</span>
                            <span className="cram-mnemonic-box__text">
                              <RichInline text={item.mnemonic} />
                            </span>
                          </div>

                          <div className="cram-pitfall-box">
                            <AlertTriangle size={14} aria-hidden="true" />
                            <span>
                              <strong>赛场易错点：</strong>
                              <RichInline text={item.pitfall} />
                            </span>
                          </div>

                          {blindMode && revealedMap[item.id] && (
                            <div className="cram-blind-revealed-bar no-print">
                              <button
                                type="button"
                                className="btn btn--ghost btn--xs"
                                onClick={() =>
                                  setRevealedMap((prev) => ({ ...prev, [item.id]: false }))
                                }
                              >
                                <EyeOff size={13} aria-hidden="true" />
                                <span>重新遮挡</span>
                              </button>
                              {!isMemorized && (
                                <button
                                  type="button"
                                  className="btn btn--primary btn--xs"
                                  onClick={() => onToggleMemorized(item.id)}
                                >
                                  <Check size={13} aria-hidden="true" />
                                  <span>核对无误，标记已背会</span>
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      )}

                      {(item.corpusId || item.problemId || item.topicId) && (
                        <footer className="cram-card__footer no-print">
                          {item.corpusId && (
                            <button
                              type="button"
                              className="source-chip source-chip--muted"
                              onClick={() => onOpenContext(item.corpusId!)}
                            >
                              <BookOpen size={12} aria-hidden="true" />
                              <span>核对指南原文</span>
                            </button>
                          )}
                          {item.problemId && (
                            <button
                              type="button"
                              className="source-chip"
                              onClick={() => onJumpToProblem(item.problemId!)}
                            >
                              <ClipboardCheck size={12} aria-hidden="true" />
                              <span>真题精讲验证</span>
                              <ArrowUpRight size={12} aria-hidden="true" />
                            </button>
                          )}
                          {item.topicId && (
                            <button
                              type="button"
                              className="source-chip source-chip--muted"
                              onClick={() => onJumpToTopic(item.topicId!)}
                            >
                              <GitBranch size={12} aria-hidden="true" />
                              <span>进入专题挖空</span>
                            </button>
                          )}
                        </footer>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
