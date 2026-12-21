import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  ClipboardCheck,
  Clock,
  Code2,
  FileArchive,
  FileText,
  Flame,
  Layers,
  Network,
  Play,
  Printer,
  Search,
  Sigma,
  Target,
  Trash2,
  Zap,
} from 'lucide-react';
import type {
  Chapter,
  ContextDrawerTarget,
  MaterialsManifest,
  MockPracticeState,
  UserAnnotationState,
} from '../types';
import type { StudyCardSummary, StudyProblemSummary } from '../data/studyIndex.generated';
import { MIND_MAP_HOTSPOTS } from '../data/mindMapLinks.generated';
import type { CramCategoryId } from '../data/examCramData';
import type { MindMapHotspot } from '../data/mindMapLinks.generated';
import type { FormulasSubTab } from './FormulasTopicsHub';
import {
  RENDERED_CHAPTER_BLUEPRINTS,
  RENDERED_SORT_COMPARE_ROWS,
  RENDERED_STRUCTURE_COMPARE_ROWS,
} from '../data/blueprintHtml.generated';
import { formatRelativeTime } from '../utils/resumeStore';
import type { ResumeState } from '../utils/resumeStore';
import { stripMarkdownPlain } from '../utils/markdownPlain';
import { InteractiveMindMapStage } from './InteractiveMindMapStage';
import { ScrollStrip, UsageTipPopover } from './UiPrimitives';

type PdfOpenTarget = Extract<ContextDrawerTarget, { kind: 'pdf' }>;

interface MindMapItem {
  id: string;
  label: string;
  file: string;
  chapterId: string;
  caption: string;
}

const MIND_MAPS: MindMapItem[] = [
  {
    id: 'overview',
    label: '白名单总纲',
    file: 'overview-mindmap.svg',
    chapterId: 'all',
    caption: '广工 2025 修订版竞赛白名单 190 项中精选 10 项硬核编程赛 · 九大备赛轨道全景导图',
  },
  {
    id: 'ch1',
    label: '1 · ICPC',
    file: 'ch1-mindmap.svg',
    chapterId: 'ch1',
    caption: '赛道 1：ACM-ICPC 特级/一级定位、5 小时罚时机制、四梯度题型与 2024–2026 官方原卷',
  },
  {
    id: 'ch2',
    label: '2 · CCPC/CF',
    file: 'ch2-mindmap.svg',
    chapterId: 'ch2',
    caption: '赛道 2：CCPC 与 Codeforces 1200–2400 七大算法专题、101 场 Gym 重现与随机对拍',
  },
  {
    id: 'ch3',
    label: '3 · 天梯赛',
    file: 'ch3-mindmap.svg',
    chapterId: 'ch3',
    caption: '赛道 3：团体程序设计天梯赛 GPLT 60/25 过线解锁规则、L2 高频模板与 L3 部分分策略',
  },
  {
    id: 'ch4',
    label: '4 · 百度之星',
    file: 'ch4-mindmap.svg',
    chapterId: 'ch4',
    caption: '赛道 4：百度之星 Astar 3 小时 8 题单兵 ACM 赛制、贪心构造与码蹄集历年真题',
  },
  {
    id: 'ch5',
    label: '5 · 华为软挑',
    file: 'ch5-mindmap.svg',
    chapterId: 'ch5',
    caption: '赛道 5：华为软件精英挑战赛逐帧交互、2025 磁盘对象存储调度与 2024 智能港口寻路',
  },
  {
    id: 'ch6',
    label: '6 · 系统能力',
    file: 'ch6-mindmap.svg',
    chapterId: 'ch6',
    caption: '赛道 6：全国大学生计算机系统能力大赛 OS / SysY 编译 / Rucbase 数据库 / CPU 龙芯杯',
  },
  {
    id: 'ch7',
    label: '7 · 并行PAC',
    file: 'ch7-mindmap.svg',
    chapterId: 'ch7',
    caption: '赛道 7：全国并行应用挑战赛算法去冗余、SoA 缓存分块、AVX 向量化与 OpenMP/MPI 五层优化',
  },
  {
    id: 'ch8',
    label: '8 · 网安CTF',
    file: 'ch8-mindmap.svg',
    chapterId: 'ch8',
    caption: '赛道 8：CISCN 创新实践能力赛与广东省强网杯 Pwn / Reverse / Crypto / Web 实战路线',
  },
  {
    id: 'ch9',
    label: '9 · 软件测试',
    file: 'ch9-mindmap.svg',
    chapterId: 'ch9',
    caption: '赛道 9：全国大学生软件测试大赛开发者测试 Java JUnit 分支覆盖率与 PITest 变异杀伤',
  },
];

interface KnowledgeFrameworkProps {
  chapters: Chapter[];
  cardIndex: StudyCardSummary[];
  problemIndex: StudyProblemSummary[];
  userState: UserAnnotationState;
  mockPractice: MockPracticeState;
  resumeState: ResumeState;
  dueSrsCount: number;
  manifest: MaterialsManifest | null;
  initialMindMapId?: string;
  mindMapReturnNonce?: number;
  onClearResume: () => void;
  onExportNotesMd: () => void;
  onSwitchView: (
    view: 'framework' | 'knowledge' | 'formulas' | 'cram' | 'problems' | 'mockbank' | 'reader',
  ) => void;
  onOpenFormulasView: (sub: FormulasSubTab, topicId?: string) => void;
  onOpenCramView: (cat?: 'all' | CramCategoryId) => void;
  cramMemorizedCount: number;
  cramTotalCount: number;
  onLaunchTreeGraph65: () => void;
  onJumpToCard: (cardId: string) => void;
  onJumpToProblem: (problemId: string) => void;
  onJumpToChapterCards: (chapterId: string) => void;
  onJumpToChapterProblems: (chapterId: string) => void;
  onJumpToChapterQuiz: (chapterId: string) => void;
  onJumpToPaper: (paperId: number, questionIdx?: number) => void;
  onJumpToSrsReview: () => void;
  onJumpToReaderDoc: (docFile: string, isPpt: boolean) => void;
  onJumpToMaterials: () => void;
  onJumpToTeacherPicked: () => void;
  onSelectMindMapNode: (hotspot: MindMapHotspot) => void;
  onOpenPptRef: (docFile: string, slideNum: number) => void;
  onOpenPdf: (target: PdfOpenTarget) => void;
}

export function KnowledgeFramework({
  chapters,
  cardIndex,
  problemIndex,
  userState,
  mockPractice,
  resumeState,
  dueSrsCount,
  manifest,
  initialMindMapId,
  mindMapReturnNonce,
  onClearResume,
  onExportNotesMd,
  onSwitchView,
  onOpenFormulasView,
  onOpenCramView,
  cramMemorizedCount,
  cramTotalCount,
  onLaunchTreeGraph65,
  onJumpToCard,
  onJumpToProblem,
  onJumpToChapterCards,
  onJumpToChapterProblems,
  onJumpToChapterQuiz,
  onJumpToPaper,
  onJumpToSrsReview,
  onJumpToReaderDoc,
  onJumpToMaterials,
  onJumpToTeacherPicked,
  onSelectMindMapNode,
  onOpenPdf,
}: KnowledgeFrameworkProps) {
  const [activeMapId, setActiveMapId] = useState<string>(() => initialMindMapId || 'overview');
  const [showCollectionDetails, setShowCollectionDetails] = useState(false);
  const baseUrl = import.meta.env.BASE_URL;

  useEffect(() => {
    if (!mindMapReturnNonce) return;
    if (initialMindMapId) setActiveMapId(initialMindMapId);
    window.setTimeout(() => {
      document.getElementById('mindmap-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  }, [initialMindMapId, mindMapReturnNonce]);

  const activeMap = MIND_MAPS.find((m) => m.id === activeMapId) ?? MIND_MAPS[0];
  const activeHotspots = useMemo(() => {
    const key = activeMap.file.replace('-mindmap.svg', '');
    return MIND_MAP_HOTSPOTS[key] ?? [];
  }, [activeMap.file]);
  const totalBookHighlights = useMemo(
    () => cardIndex.reduce((acc, c) => acc + c.anchorCount, 0),
    [cardIndex],
  );

  const chapterStats = useMemo(() => {
    const map: Record<string, { cards: number; problems: number }> = {};
    chapters.forEach((ch) => {
      map[ch.id] = {
        cards: cardIndex.filter((c) => c.chapterId === ch.id).length,
        problems: problemIndex.filter((p) => p.chapterId === ch.id).length,
      };
    });
    return map;
  }, [chapters, cardIndex, problemIndex]);

  const chapterMasteryRows = useMemo(() => {
    const subs = mockPractice.paperSubmissions;
    const latestQuizAcc = subs.length > 0 ? subs[0].accuracyPct : null;
    const rows = chapters.map((ch) => {
      const chCards = cardIndex.filter((c) => c.chapterId === ch.id);
      let anchorsTotal = 0;
      let anchorsDone = 0;
      for (const c of chCards) {
        anchorsTotal += c.anchorCount;
        for (let idx = 0; idx < c.anchorCount; idx += 1) {
          if (userState.checkedIds[`${c.id}-a-${idx}`]) anchorsDone += 1;
        }
      }
      const cardPct = anchorsTotal > 0 ? Math.round((anchorsDone / anchorsTotal) * 100) : 0;

      const chProbs = problemIndex.filter((p) => p.chapterId === ch.id);
      const probsDone = chProbs.filter((p) => Boolean(userState.solvedProblems[p.id])).length;
      const probPct = chProbs.length > 0 ? Math.round((probsDone / chProbs.length) * 100) : null;

      const chTitleShort = ch.title.slice(0, 3);
      const chSubs = subs.filter(
        (s) =>
          s.paperTitle?.includes(chTitleShort) ||
          s.paperTitle?.toLowerCase().includes(ch.id),
      );
      const quizPct =
        chSubs.length > 0
          ? Math.round(chSubs.reduce((sum, s) => sum + s.accuracyPct, 0) / chSubs.length)
          : null;

      const parts = [cardPct];
      if (probPct !== null) parts.push(probPct);
      if (quizPct !== null) parts.push(quizPct);
      const overallPct = Math.round(parts.reduce((a, b) => a + b, 0) / parts.length);
      const started = anchorsDone > 0 || probsDone > 0 || quizPct !== null;

      let weakestKind: 'cards' | 'problems' | 'quiz' = 'cards';
      let weakestLabel = '精读赛道考点';
      if (probPct !== null && probPct <= cardPct) {
        weakestKind = 'problems';
        weakestLabel = '练赛道真题';
      } else if (quizPct !== null && quizPct < 80) {
        weakestKind = 'quiz';
        weakestLabel = '刷赛道题库';
      } else if (cardPct === 100 && (probPct === null || probPct === 100)) {
        weakestKind = 'quiz';
        weakestLabel = '冲刺赛道刷题';
      }

      return {
        ch,
        anchorsDone,
        anchorsTotal,
        cardPct,
        probsDone,
        probsTotal: chProbs.length,
        probPct,
        quizPct: quizPct ?? latestQuizAcc,
        hasDirectQuiz: quizPct !== null,
        started,
        overallPct,
        weakestKind,
        weakestLabel,
      };
    });

    const anyStarted = rows.some((r) => r.started);
    if (anyStarted) {
      return [...rows].sort((a, b) => a.overallPct - b.overallPct || a.ch.num - b.ch.num);
    }
    return rows;
  }, [chapters, cardIndex, problemIndex, userState, mockPractice.paperSubmissions]);

  const hasAnyMasteryData = useMemo(
    () => chapterMasteryRows.some((r) => r.started),
    [chapterMasteryRows],
  );

  const hasResume = Boolean(
    resumeState.knowledgeCardId || resumeState.problemId || resumeState.paperId || dueSrsCount > 0,
  );
  const resumeRelTime = formatRelativeTime(resumeState.updatedAt);

  return (
    <div className="framework-page">
      {/* Print-only A4 Header */}
      <header className="print-only-header">
        <h1>广工 2025 白名单硬核编程竞赛九赛道速查纸（A4 打印版）</h1>
        <p>覆盖白名单筛选定级、九大硬核赛道高频公式、防错清单与算法复杂度速查 · 编程竞赛工作台</p>
      </header>

      {/* Hero Panel (Suncoast Coastal Stationery Card + 4 KPI Tiles) */}
      <section className="hero-panel no-print" aria-label="编程竞赛备赛总览">
        <div className="hero-panel__top hero-panel__note">
          <span className="hero-panel__tape" aria-hidden="true" />
          <div className="hero-panel__copy">
            <div className="hero-panel__eyebrow">
              <span className="badge badge--accent">广工 2025 白名单硬核编程竞赛工作台</span>
              <div className="btn-group">
                <button
                  type="button"
                  className="btn btn--secondary btn--sm"
                  onClick={() => window.print()}
                  title="将九大赛道蓝图、白名单对比表与算法复杂度速查表排成 A4 黑白打印版"
                >
                  <Printer size={14} aria-hidden="true" />
                  <span>打印 A4 速查纸</span>
                </button>
                <button
                  type="button"
                  className="btn btn--secondary btn--sm"
                  onClick={onExportNotesMd}
                  title="汇总导出所有考点个人笔记、已掌握打卡与错题本（Markdown）"
                >
                  <FileText size={14} aria-hidden="true" />
                  <span>导出我的笔记</span>
                </button>
                <UsageTipPopover
                  label="使用说明"
                  summary="集成 10 张可点击框格的矢量竞赛导图（点任意节点直达对应考点精读与原文）、九赛道蓝图、36 条公式与 11 专题挖空、136 份 C++ 模板、86 条速背、18 道旗舰精讲、31 套卷 991 题在线刷题以及 24 份官方 PDF 与指南全文检索。按 Ctrl/⌘ K 全局快搜，按 ? 查看快捷键。"
                />
              </div>
            </div>
            <h1 className="hero-panel__title">
              导图与竞赛体系<span className="hero-panel__hl">总览</span>
            </h1>
            <p className="hero-panel__lead">
              基于《广东工业大学大学生竞赛级别细则》2025 修订版 190 项白名单筛选全部 10 项机器评测硬核编程赛事，一站汇聚 991 道历年真题与自动判分单选、136 份可复制 C++ 模板、504 页官方原卷与手册 PDF。
            </p>
            <button
              type="button"
              className="btn btn--ghost btn--xs hero-expander-btn"
              aria-expanded={showCollectionDetails}
              onClick={() => setShowCollectionDetails((v) => !v)}
            >
              <span>{showCollectionDetails ? '收起收录详情' : '查看收录详情'}</span>
              <ChevronDown
                size={14}
                aria-hidden="true"
                style={{
                  transform: showCollectionDetails ? 'rotate(180deg)' : 'none',
                  transition: 'transform 160ms var(--ease-out)',
                }}
              />
            </button>
            {showCollectionDetails && (
              <p className="hero-panel__details">
                完整覆盖第一类纯算法机试四赛：ACM-ICPC（白名单 #4 特级/一级，收录 2024–2026 全球总决赛、EC-Final 与成都/南京/上海/杭州/香港官方 PDF 与 126 道原题）、CCPC 与 Codeforces（白名单 #127，收录 224 道 1200–2400 分层专题题与 101 场 Gym 重现索引）、天梯赛 GPLT（白名单 #27-② 一级/二级，221 道 L1–L3 真题与 C++ 题解）、百度之星 Astar（白名单 #57 一级/二级，2023–2025 共 32 题）；以及第二类硬核工程系统并行安全测试六赛：华为软挑 CodeCraft（#86，2024–2025 全部 5 份官方 PDF 与调度源码）、系统能力大赛 NSCSCC（#62，OS/编译/DB/CPU 四赛道真题）、并行应用挑战赛 PAC（#100，2020–2024 优化源码与报告）、CISCN 创新实践能力赛（#34）与广东省强网杯（#128，7 场 219 道 CTF 真题）、全国大学生软件测试大赛开发者测试（#105，16 套 Java JUnit 真题），外加 4 套共 120 道自动判分核心考点单选与 136 份模块化 C++ 模板。
              </p>
            )}
          </div>
        </div>

        <div className="kpi-grid" aria-label="题库与资料统计">
          <div className="kpi-tile">
            <span className="kpi-tile__icon kpi-tile__icon--accent" aria-hidden="true">
              <Network size={18} />
            </span>
            <div className="kpi-tile__body">
              <span className="kpi-tile__val num">10</span>
              <span className="kpi-tile__label">张矢量竞赛导图</span>
            </div>
          </div>
          <div className="kpi-tile">
            <span className="kpi-tile__icon kpi-tile__icon--success" aria-hidden="true">
              <Layers size={18} />
            </span>
            <div className="kpi-tile__body">
              <span className="kpi-tile__val num">991</span>
              <span className="kpi-tile__label">题库总题（120 自动判分）</span>
            </div>
          </div>
          <div className="kpi-tile">
            <span className="kpi-tile__icon kpi-tile__icon--info" aria-hidden="true">
              <Code2 size={18} />
            </span>
            <div className="kpi-tile__body">
              <span className="kpi-tile__val num">136</span>
              <span className="kpi-tile__label">份模板 · 504 页 PDF</span>
            </div>
          </div>
          <button
            type="button"
            className="kpi-tile kpi-tile--interactive"
            onClick={onJumpToMaterials}
            title="前往「检索与资料」板块打开 24 份原件资料中心"
          >
            <span className="kpi-tile__icon kpi-tile__icon--warn" aria-hidden="true">
              <FileArchive size={18} />
            </span>
            <div className="kpi-tile__body">
              <span className="kpi-tile__val num">{manifest?.totalFiles ?? 24}</span>
              <span className="kpi-tile__label">份可查可下原件 ↗</span>
            </div>
          </button>
        </div>
      </section>

      {/* Continue Learning Strip */}
      {hasResume && (
        <section className="resume-strip no-print" aria-label="继续上次学习">
          <div className="resume-strip__head">
            <Clock size={15} aria-hidden="true" />
            <strong>继续学习</strong>
            {resumeRelTime && <span className="resume-strip__time">{resumeRelTime}</span>}
          </div>
          <div className="resume-strip__actions">
            {dueSrsCount > 0 && (
              <button type="button" className="btn btn--primary btn--sm" onClick={onJumpToSrsReview}>
                <Play size={13} aria-hidden="true" />
                <span>今日错题待复习（{dueSrsCount} 题）</span>
              </button>
            )}
            {resumeState.paperId && (
              <button
                type="button"
                className="btn btn--secondary btn--sm"
                onClick={() => onJumpToPaper(resumeState.paperId!, resumeState.questionIdx)}
              >
                <Layers size={13} aria-hidden="true" />
                <span>
                  续刷：{resumeState.paperTitle?.slice(0, 14) ?? `套卷 ${resumeState.paperId}`} 第{' '}
                  {(resumeState.questionIdx ?? 0) + 1} 题
                  {resumeState.paperUpdatedAt ? ` · ${formatRelativeTime(resumeState.paperUpdatedAt)}` : ''}
                </span>
              </button>
            )}
            {resumeState.problemId && (
              <button
                type="button"
                className="btn btn--secondary btn--sm"
                onClick={() => onJumpToProblem(resumeState.problemId!)}
              >
                <ClipboardCheck size={13} aria-hidden="true" />
                <span>
                  续看精讲：{stripMarkdownPlain(resumeState.problemTitle ?? '').slice(0, 14)}
                  {resumeState.problemUpdatedAt ? ` · ${formatRelativeTime(resumeState.problemUpdatedAt)}` : ''}
                </span>
              </button>
            )}
            {resumeState.knowledgeCardId && (
              <button
                type="button"
                className="btn btn--secondary btn--sm"
                onClick={() => onJumpToCard(resumeState.knowledgeCardId!)}
              >
                <BookOpen size={13} aria-hidden="true" />
                <span>
                  续读考点：{stripMarkdownPlain(resumeState.knowledgeCardTitle ?? '').slice(0, 14)}
                  {resumeState.knowledgeCardUpdatedAt
                    ? ` · ${formatRelativeTime(resumeState.knowledgeCardUpdatedAt)}`
                    : ''}
                </span>
              </button>
            )}
            {(resumeState.paperId || resumeState.problemId || resumeState.knowledgeCardId) && (
              <button
                type="button"
                className="btn btn--ghost btn--xs"
                onClick={onClearResume}
                title="清除最近学习记录"
              >
                <Trash2 size={13} aria-hidden="true" />
                <span>清除</span>
              </button>
            )}
          </div>
        </section>
      )}

      {/* 4 Balanced Module Entry Cards */}
      <section className="module-grid no-print" aria-label="四大工作区模块入口">
        <a
          href="?view=knowledge"
          className="module-card"
          onClick={(e) => {
            e.preventDefault();
            onSwitchView('knowledge');
          }}
        >
          <div className="module-card__top">
            <span className="module-card__icon">
              <BookOpen size={18} aria-hidden="true" />
            </span>
            <span className="badge num">{cardIndex.length} 卡 · {totalBookHighlights} 处高亮</span>
          </div>
          <h3 className="module-card__title">考点精读 · 备赛原文</h3>
          <p className="module-card__desc">九大赛道赛制细则、避水清单、金橙高亮要点与个人批注打卡</p>
          <span className="module-card__go">
            进入考点精读 <ArrowRight size={14} aria-hidden="true" />
          </span>
        </a>

        <a
          href="?view=problems"
          className="module-card"
          onClick={(e) => {
            e.preventDefault();
            onSwitchView('problems');
          }}
        >
          <div className="module-card__top">
            <span className="module-card__icon">
              <ClipboardCheck size={18} aria-hidden="true" />
            </span>
            <span className="badge num">{problemIndex.length} 道旗舰精讲</span>
          </div>
          <h3 className="module-card__title">真题精讲</h3>
          <p className="module-card__desc">九赛道典型真题分步推导、实战自测、盲测遮挡与标准答案</p>
          <span className="module-card__go">
            看真题精讲 <ArrowRight size={14} aria-hidden="true" />
          </span>
        </a>

        <a
          href="?view=mockbank"
          className="module-card"
          onClick={(e) => {
            e.preventDefault();
            onSwitchView('mockbank');
          }}
        >
          <div className="module-card__top">
            <span className="module-card__icon">
              <Layers size={18} aria-hidden="true" />
            </span>
            <span className="badge num">31 卷 · 991 题</span>
          </div>
          <h3 className="module-card__title">在线刷题</h3>
          <p className="module-card__desc">即时判分、综合组卷、错题间隔复习、强化重刷与正确率曲线</p>
          <span className="module-card__go">
            开始刷题 <ArrowRight size={14} aria-hidden="true" />
          </span>
        </a>

        <a
          href="?view=reader"
          className="module-card"
          onClick={(e) => {
            e.preventDefault();
            onSwitchView('reader');
          }}
        >
          <div className="module-card__top">
            <span className="module-card__icon">
              <Search size={18} aria-hidden="true" />
            </span>
            <span className="badge num">769 检索单元 · 24 份原件</span>
          </div>
          <h3 className="module-card__title">检索与资料中心</h3>
          <p className="module-card__desc">跨 129 段备赛指南、136 份 C++ 模板与 504 页官方 PDF 全文秒搜与下载</p>
          <span className="module-card__go">
            打开检索与资料 <ArrowRight size={14} aria-hidden="true" />
          </span>
        </a>
      </section>

      {/* High-ROI Pre-Contest Cram Vault Banner */}
      <section className="cram-home-banner no-print" aria-label="赛前高回报速背总库入口">
        <div className="cram-home-banner__copy">
          <div className="badge-row">
            <span className="eyebrow">赛前突击 · 高回报必背条目</span>
            <span className="badge badge--accent num">
              已背会 {cramMemorizedCount} / {cramTotalCount} 条
            </span>
          </div>
          <h2 className="cram-home-banner__title">
            考前速背总库：白名单避水情报 · 36 条核心公式 · 规模位宽换算 · 二级结论 · 对照总表 · 代码骨架 · 拿奖套路
          </h2>
          <p className="cram-home-banner__desc">
            汇总广工九大赛道赛前直接换分的核心知识（共 {cramTotalCount} 条），支持一键开启「盲背遮挡自测」、已背会与易忘标星打卡、S 级必背筛选、A4 打印与 Markdown 导出。
          </p>
        </div>
        <div className="cram-home-banner__actions">
          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={() => onOpenCramView('all')}
          >
            <Flame size={14} aria-hidden="true" />
            <span>进入考前速背总库</span>
          </button>
          <button
            type="button"
            className="btn btn--secondary btn--sm"
            onClick={() => onOpenCramView('instructor')}
          >
            <span>白名单与避水（8）</span>
          </button>
          <button
            type="button"
            className="btn btn--secondary btn--sm"
            onClick={() => onOpenCramView('units')}
          >
            <span>规模与位宽换算</span>
          </button>
          <button
            type="button"
            className="btn btn--secondary btn--sm"
            onClick={() => onOpenCramView('corollaries')}
          >
            <span>12 条二级结论</span>
          </button>
          <button
            type="button"
            className="btn btn--secondary btn--sm"
            onClick={() => onOpenCramView('templates')}
          >
            <span>8 套必背代码骨架</span>
          </button>
          <button
            type="button"
            className="btn btn--secondary btn--sm"
            onClick={() => onOpenCramView('playbooks')}
          >
            <span>8 套拿奖套路</span>
          </button>
        </div>
      </section>

      {/* Featured Formulas, 11 Special Topics & 136 Templates Banner */}
      <section className="ft-home-banner no-print" aria-label="核心公式专题与模板库入口">
        <div className="ft-home-banner__copy">
          <span className="eyebrow">双线专训 · 算法主线 + 系统并行安全副线</span>
          <h2 className="ft-home-banner__title">
            36 条核心公式总览 · 11 大独立专题代码挖空 · 136 份可复制 C++ 算法模板库
          </h2>
          <p className="ft-home-banner__desc">
            独立整理复杂度与规模估算、位运算与虚存换算、数论与 Roofline 公式；设 11 大高频专题覆盖二分贪心、Dijkstra/Tarjan、线段树双标记、KMP/ExGCD、软挑寻路、Sv39/COW、OpenMP 归约、Pwn/JUnit 关键代码挖空，并内置全部 136 份模块化 C++ 源码一键复制。
          </p>
        </div>
        <div className="ft-home-banner__actions">
          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={() => onOpenFormulasView('topics')}
          >
            <Sigma size={14} aria-hidden="true" />
            <span>进入 11 大专题</span>
          </button>
          <button
            type="button"
            className="btn btn--secondary btn--sm"
            onClick={() => onOpenFormulasView('formulas')}
          >
            <span>查看 36 条公式总览</span>
          </button>
          <button
            type="button"
            className="btn btn--secondary btn--sm"
            onClick={() => onOpenFormulasView('templates')}
          >
            <Code2 size={14} aria-hidden="true" />
            <span>136 份 C++ 模板库</span>
          </button>
          <button
            type="button"
            className="btn btn--secondary btn--sm"
            onClick={onLaunchTreeGraph65}
          >
            <Target size={14} aria-hidden="true" />
            <span>纯算法四赛专练</span>
          </button>
        </div>
      </section>

      {/* Quick Start Shortcuts + Official PDF Links */}
      <section className="quick-start-panel no-print" aria-label="快速开始">
        <div className="quick-start-panel__head">
          <h2 className="section-label">快速开始</h2>
          <span className="section-hint">一键进入自动判分核心单选、近年区域赛原卷与热门赛道</span>
        </div>

        <div className="shortcut-grid">
          <button type="button" className="shortcut-card" onClick={() => onJumpToPaper(28)}>
            <div className="shortcut-card__top">
              <span className="badge badge--success">自动判分</span>
              <ArrowUpRight size={15} className="shortcut-card__arrow" aria-hidden="true" />
            </div>
            <strong className="shortcut-card__title">核心考点自动判分卷一（ICPC/STL）</strong>
            <span className="shortcut-card__meta num">30 题单选 · 即时判分 · 含详细解析</span>
          </button>

          <button type="button" className="shortcut-card" onClick={() => onJumpToPaper(1)}>
            <div className="shortcut-card__top">
              <span className="badge badge--accent">ICPC 原卷</span>
              <ArrowUpRight size={15} className="shortcut-card__arrow" aria-hidden="true" />
            </div>
            <strong className="shortcut-card__title">2026 ICPC 亚洲区域赛成都站</strong>
            <span className="shortcut-card__meta num">13 题原卷 · 配 58 页官方中文题解 PDF</span>
          </button>

          <button type="button" className="shortcut-card" onClick={() => onJumpToPaper(19)}>
            <div className="shortcut-card__top">
              <span className="badge badge--accent">天梯赛 L2</span>
              <ArrowUpRight size={15} className="shortcut-card__arrow" aria-hidden="true" />
            </div>
            <strong className="shortcut-card__title">团体程序设计天梯赛 GPLT L2 精讲</strong>
            <span className="shortcut-card__meta num">48 题全集 · 含完整 C++ 参考实现</span>
          </button>

          <button type="button" className="shortcut-card" onClick={() => onJumpToPaper(22)}>
            <div className="shortcut-card__top">
              <span className="badge badge--info">工程打榜</span>
              <ArrowUpRight size={15} className="shortcut-card__arrow" aria-hidden="true" />
            </div>
            <strong className="shortcut-card__title">华为软件精英挑战赛 2024–2025</strong>
            <span className="shortcut-card__meta num">7 题架构卷 · 附 5 份官方任务书 PDF</span>
          </button>
        </div>

        <div className="quick-resources-row" aria-label="常用官方原件直达">
          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={onJumpToTeacherPicked}
          >
            <Zap size={14} aria-hidden="true" />
            <span>★ 核心必刷精选（120 自动判分 + 代表真题）</span>
          </button>
          <button
            type="button"
            className="btn btn--secondary btn--sm"
            onClick={() => onSwitchView('knowledge')}
          >
            <BookOpen size={14} aria-hidden="true" />
            <span>金橙高亮精读九赛道（{totalBookHighlights} 处）</span>
          </button>
          <button
            type="button"
            className="btn btn--secondary btn--sm"
            onClick={onJumpToMaterials}
          >
            <FileArchive size={14} aria-hidden="true" />
            <span>资料中心（{manifest?.totalFiles ?? 24} 份原件预览下载）</span>
          </button>
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={() =>
              onOpenPdf({
                kind: 'pdf',
                pdfUrl: 'materials/pdfs/XCPC_Algorithm_Templates_Full.pdf',
                title: 'XCPC 完整 C++ 算法模板 PDF 手册',
                subtitle: '307 页完整模板 PDF',
                pageNum: 1,
                totalPages: 307,
                docKey: 'xcpc_tpl',
              })
            }
          >
            <FileText size={14} aria-hidden="true" />
            <span>XCPC 307 页模板 PDF</span>
          </button>
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={() =>
              onOpenPdf({
                kind: 'pdf',
                pdfUrl: 'materials/pdfs/ICPC_2026_Chengdu_Tutorial_ZH.pdf',
                title: '2026 ICPC 成都区域赛官方中文题解 PDF',
                subtitle: '58 页官方题解 PDF',
                pageNum: 1,
                totalPages: 58,
                docKey: 'cd26_tut',
              })
            }
          >
            <FileText size={14} aria-hidden="true" />
            <span>ICPC 2026 成都题解 PDF</span>
          </button>
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={() =>
              onOpenPdf({
                kind: 'pdf',
                pdfUrl: 'materials/pdfs/CodeCraft_2025_Prelim_Task_v1.pdf',
                title: '2025 华为软件精英挑战赛初赛官方任务书 PDF',
                subtitle: '17 页官方任务书 PDF',
                pageNum: 1,
                totalPages: 17,
                docKey: 'cc25_task',
              })
            }
          >
            <FileText size={14} aria-hidden="true" />
            <span>华为软挑 2025 任务书 PDF</span>
          </button>
        </div>
      </section>

      {/* Section 1: 10 Vector SVG Mind Maps */}
      <section id="mindmap-section" className="fw-section no-print" aria-label="竞赛总纲与九赛道矢量思维导图">
        <div className="fw-section__head">
          <div>
            <h2 className="fw-section__title">白名单总纲与九大赛道矢量思维导图</h2>
            <p className="fw-section__sub">
              10 张纯矢量直角架构导图，每个框格均为可点击超链接，点进任意节点直达对应考点精读与备赛原文；支持 800% 滚轮无损缩放与拖拽平移。
            </p>
          </div>
          <span className="badge badge--accent num">10 张纯矢量 · {activeHotspots.length} 框可点</span>
        </div>

        <ScrollStrip role="tablist" ariaLabel="切换竞赛矢量导图" className="fw-strip">
          {MIND_MAPS.map((m) => (
            <button
              key={m.id}
              type="button"
              role="tab"
              className={activeMapId === m.id ? 'chip chip--active' : 'chip'}
              aria-selected={activeMapId === m.id}
              onClick={() => setActiveMapId(m.id)}
            >
              {m.label}
            </button>
          ))}
        </ScrollStrip>

        <InteractiveMindMapStage
          src={`${baseUrl}mindmaps/${activeMap.file}`}
          alt={activeMap.caption}
          downloadName={activeMap.file}
          title={activeMap.label}
          subtitle={activeMap.caption}
          hotspots={activeHotspots}
          onSelectHotspot={onSelectMindMapNode}
        />

        <div className="mindmap-caption">
          <span>{activeMap.caption}</span>
          {activeMap.chapterId !== 'all' && (
            <div className="btn-group">
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => onJumpToChapterCards(activeMap.chapterId)}
              >
                <BookOpen size={14} aria-hidden="true" />
                <span>本赛道精读</span>
              </button>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => onJumpToChapterProblems(activeMap.chapterId)}
              >
                <ClipboardCheck size={14} aria-hidden="true" />
                <span>本赛道精讲</span>
              </button>
              <button
                type="button"
                className="btn btn--primary btn--sm"
                onClick={() => onJumpToChapterQuiz(activeMap.chapterId)}
              >
                <Layers size={14} aria-hidden="true" />
                <span>本赛道刷题</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Nine-Track Mastery Heatmap */}
      <section className="fw-section no-print" aria-label="九大赛道掌握度分布">
        <div className="fw-section__head">
          <div>
            <h2 className="fw-section__title">九大赛道备赛掌握热力图</h2>
            <p className="fw-section__sub">
              {hasAnyMasteryData
                ? '已按薄弱程度从低到高排序，优先补强排在最前的赛道。'
                : '尚未记录备赛进度，推荐从赛道 1 考点卡起步，或直接刷一套核心考点自动判分单选摸底。'}
            </p>
          </div>
          {!hasAnyMasteryData && (
            <div className="btn-group">
              <button
                type="button"
                className="btn btn--primary btn--sm"
                onClick={() => onJumpToChapterCards('ch1')}
              >
                <span>从赛道 1 考点卡开始</span>
                <ArrowRight size={14} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="btn btn--secondary btn--sm"
                onClick={() => onJumpToPaper(28)}
              >
                <span>刷自动判分卷一摸底</span>
              </button>
            </div>
          )}
        </div>

        <div className="mastery-map">
          {chapterMasteryRows.map((row, idx) => {
            const tone = !row.started
              ? 'mastery-row__pct--idle'
              : row.overallPct >= 80
                ? 'mastery-row__pct--ok'
                : row.overallPct >= 40
                  ? 'mastery-row__pct--mid'
                  : 'mastery-row__pct--low';
            const isPriorityWeak = hasAnyMasteryData && idx === 0 && row.overallPct < 80;
            return (
              <div key={row.ch.id} className="mastery-row">
                <div className="mastery-row__name">
                  <div className="mastery-row__title-line">
                    <strong>
                      赛道 {row.ch.num} · {row.ch.title}
                    </strong>
                    {isPriorityWeak && <span className="badge badge--warning">优先补强</span>}
                  </div>
                  <span className="mastery-row__stats num">
                    要点 {row.anchorsDone}/{row.anchorsTotal}
                    {row.probsTotal > 0 ? ` · 精讲 ${row.probsDone}/${row.probsTotal}` : ''}
                    {row.hasDirectQuiz && row.quizPct !== null ? ` · 刷题 ${row.quizPct}%` : ''}
                  </span>
                </div>
                <div className="mastery-row__bar-wrap">
                  <div className="mini-progress mini-progress--md">
                    <span
                      className={`mini-progress__fill ${tone}`}
                      style={{ width: row.started ? `${Math.max(4, row.overallPct)}%` : '0%' }}
                    />
                  </div>
                  <span className={`mastery-row__pct num ${tone}`}>
                    {row.started ? `${row.overallPct}%` : '未开始'}
                  </span>
                </div>
                <button
                  type="button"
                  className="btn btn--secondary btn--xs"
                  onClick={() => {
                    if (!row.started) onJumpToChapterCards(row.ch.id);
                    else if (row.weakestKind === 'cards') onJumpToChapterCards(row.ch.id);
                    else if (row.weakestKind === 'problems') onJumpToChapterProblems(row.ch.id);
                    else onJumpToChapterQuiz(row.ch.id);
                  }}
                >
                  <span>{row.started ? row.weakestLabel : '开始赛道'}</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 2: Nine-Track Blueprint Cards (Printable A4) */}
      <section className="fw-section print-section" aria-label="九大赛道知识框架蓝图">
        <div className="fw-section__head">
          <div>
            <h2 className="fw-section__title">九大赛道备赛蓝图与核心公式</h2>
            <p className="fw-section__sub">
              每条赛道汇总白名单定级、核心公式与高频易错点，一键联动精读、真题、刷题、模板与备赛原文。
            </p>
          </div>
        </div>

        <div className="blueprint-grid">
          {RENDERED_CHAPTER_BLUEPRINTS.map((bp) => {
            const ch = chapters.find((c) => c.id === bp.chapterId);
            const st = chapterStats[bp.chapterId] ?? { cards: 0, problems: 0 };
            return (
              <article key={bp.chapterId} className="blueprint-card">
                <header className="blueprint-card__head">
                  <div className="blueprint-card__title-group">
                    <span className="blueprint-card__eyebrow">{bp.layerTag}</span>
                    <h3 className="blueprint-card__title">
                      赛道 {ch?.num} · {ch?.title}
                    </h3>
                  </div>
                  <span className="badge num">
                    {st.cards} 卡 · {st.problems} 精讲
                  </span>
                </header>

                <ul className="blueprint-list">
                  {bp.sectionsHtml.map((html, idx) => (
                    <li key={idx} dangerouslySetInnerHTML={{ __html: html }} />
                  ))}
                </ul>

                <div className="blueprint-formulas">
                  <div className="blueprint-formulas__label">高频公式与关键指标</div>
                  {bp.formulasHtml.map((html, idx) => (
                    <div
                      key={idx}
                      className="blueprint-formula-line"
                      dangerouslySetInnerHTML={{ __html: html }}
                    />
                  ))}
                </div>

                <div className="callout callout--warning">
                  <AlertTriangle size={15} className="callout__icon" aria-hidden="true" />
                  <div className="callout__body">
                    <strong>赛场易错点：</strong>
                    <span dangerouslySetInnerHTML={{ __html: bp.examTrapsHtml }} />
                  </div>
                </div>

                <footer className="blueprint-actions">
                  <button
                    type="button"
                    className="btn btn--ghost btn--xs"
                    onClick={() => onJumpToChapterCards(bp.chapterId)}
                  >
                    <BookOpen size={13} aria-hidden="true" />
                    <span>考点精读</span>
                  </button>
                  {st.problems > 0 && (
                    <button
                      type="button"
                      className="btn btn--ghost btn--xs"
                      onClick={() => onJumpToChapterProblems(bp.chapterId)}
                    >
                      <ClipboardCheck size={13} aria-hidden="true" />
                      <span>真题精讲</span>
                    </button>
                  )}
                  <button
                    type="button"
                    className="btn btn--ghost btn--xs btn--ghost-accent"
                    onClick={() => onJumpToChapterQuiz(bp.chapterId)}
                  >
                    <Layers size={13} aria-hidden="true" />
                    <span>赛道刷题</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn--ghost btn--xs"
                    onClick={() => onJumpToReaderDoc(bp.textbookDoc, false)}
                  >
                    <Search size={13} aria-hidden="true" />
                    <span>查指南</span>
                  </button>
                </footer>
              </article>
            );
          })}
        </div>
      </section>

      {/* Section 3: Printable Reference Tables */}
      <section className="fw-section print-section" aria-label="白名单对比与算法复杂度速查表">
        <div className="fw-section__head">
          <div>
            <h2 className="fw-section__title">白名单硬核赛事对照与算法复杂度速查表</h2>
            <p className="fw-section__sub">赛前 3 分钟速览：九大赛道白名单等级定位与十大主力算法时空复杂度。</p>
          </div>
          <button
            type="button"
            className="btn btn--secondary btn--sm no-print"
            onClick={() => window.print()}
          >
            <Printer size={14} aria-hidden="true" />
            <span>打印 A4 速查纸</span>
          </button>
        </div>

        <div className="table-card">
          <div className="table-card__head">
            <h3>广工 2025 白名单硬核编程九大赛道总览</h3>
          </div>
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>竞赛赛道</th>
                  <th>广工白名单等级</th>
                  <th>赛制与时长</th>
                  <th>评测机制</th>
                  <th>主力技术栈</th>
                  <th>参赛节奏建议</th>
                </tr>
              </thead>
              <tbody>
                {RENDERED_STRUCTURE_COMPARE_ROWS.map((r) => (
                  <tr key={r.struct}>
                    <td>
                      <strong>{r.struct}</strong>
                    </td>
                    <td dangerouslySetInnerHTML={{ __html: r.relationHtml }} />
                    <td dangerouslySetInnerHTML={{ __html: r.storageHtml }} />
                    <td dangerouslySetInnerHTML={{ __html: r.accessHtml }} />
                    <td dangerouslySetInnerHTML={{ __html: r.mutateHtml }} />
                    <td dangerouslySetInnerHTML={{ __html: r.examUseHtml }} />
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="table-card" style={{ marginTop: 'var(--space-5)' }}>
          <div className="table-card__head">
            <h3>竞赛十大主力算法与数据结构复杂度速查</h3>
          </div>
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>算法 / 数据结构</th>
                  <th>典型复杂度</th>
                  <th>最优表现</th>
                  <th>最坏复杂度</th>
                  <th>空间开销</th>
                  <th>适用性</th>
                  <th>关键防错细节</th>
                </tr>
              </thead>
              <tbody>
                {RENDERED_SORT_COMPARE_ROWS.map((r) => (
                  <tr key={r.name}>
                    <td>
                      <strong>{r.name}</strong>
                    </td>
                    <td dangerouslySetInnerHTML={{ __html: r.avgHtml }} />
                    <td dangerouslySetInnerHTML={{ __html: r.bestHtml }} />
                    <td dangerouslySetInnerHTML={{ __html: r.worstHtml }} />
                    <td dangerouslySetInnerHTML={{ __html: r.spaceHtml }} />
                    <td>
                      <span
                        className={
                          r.stable === '稳定' ? 'badge badge--success' : 'badge badge--accent'
                        }
                      >
                        {r.stable === '稳定' ? '必背主力' : '小规模专用'}
                      </span>
                    </td>
                    <td dangerouslySetInnerHTML={{ __html: r.noteHtml }} />
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
