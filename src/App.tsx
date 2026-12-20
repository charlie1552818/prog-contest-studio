import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import { Code2, Compass, Keyboard, Layers, Moon, Search, Sun } from 'lucide-react';
import { CONTEST_CHAPTERS } from './data/contestStudyData';
import type {
  ContextDrawerTarget,
  CorpusRecord,
  MaterialsManifest,
  MockAttemptRecord,
  MockExamDataset,
  MockPaperSubmission,
  MockPracticeState,
  MockQuestion,
  UserAnnotationState,
} from './types';
import { SkeletonCards, ToastNotice } from './components/UiPrimitives';
import { WeChatNoticeBanner } from './components/WeChatNoticeBanner';
import { fetchJsonCached } from './utils/corpusCache';
import { applySrsOutcome, isSrsDue, loadSrsState, saveSrsState } from './utils/srsStore';
import type { SrsStateMap } from './utils/srsStore';
import { loadResumeState, saveResumeState } from './utils/resumeStore';
import type { ResumeState } from './utils/resumeStore';
import {
  BACKUP_SCHEMA_VERSION,
  loadBackupMeta,
  saveBackupMeta,
  validateBackupJson,
} from './utils/backupMeta';
import type { BackupMetaState } from './utils/backupMeta';
import { isWeChatBrowser } from './utils/wechat';
import {
  cycleThemeManually,
  loadEffectiveTheme,
  type EffectiveThemeResult,
} from './utils/themeSchedule';

const MockExamBank = lazy(() =>
  import('./components/MockExamBank').then((m) => ({ default: m.MockExamBank })),
);
const ContestOverview = lazy(() =>
  import('./components/ContestOverview').then((m) => ({ default: m.ContestOverview })),
);
const TemplatesHub = lazy(() =>
  import('./components/TemplatesHub').then((m) => ({ default: m.TemplatesHub })),
);
const ContestReader = lazy(() =>
  import('./components/ContestReader').then((m) => ({ default: m.ContestReader })),
);
const ContextDrawer = lazy(() =>
  import('./components/ContextDrawer').then((m) => ({ default: m.ContextDrawer })),
);
const CommandPaletteModal = lazy(() =>
  import('./components/StudyOverlays').then((m) => ({ default: m.CommandPaletteModal })),
);
const ShortcutsHelpModal = lazy(() =>
  import('./components/StudyOverlays').then((m) => ({ default: m.ShortcutsHelpModal })),
);

const STORAGE_KEY = 'prog-contest-studio-annotations-v1';
const MOCK_STORAGE_KEY = 'prog-contest-studio-quiz-v1';

type WorkspaceView = 'mockbank' | 'overview' | 'templates' | 'reader';

const NAV_ITEMS: Array<{
  id: WorkspaceView;
  label: string;
  shortLabel: string;
  title: string;
  icon: typeof Layers;
}> = [
  {
    id: 'mockbank',
    label: '全库刷题',
    shortLabel: '刷题',
    title: '31 套卷 991 题覆盖广工白名单全部硬核编程竞赛，支持自动判分、错题本与 SRS 复习',
    icon: Layers,
  },
  {
    id: 'overview',
    label: '白名单总览',
    shortLabel: '总览',
    title: '广工 2025 修订版白名单筛选说明、九大硬核编程赛道直达与全年备赛时间轴',
    icon: Compass,
  },
  {
    id: 'templates',
    label: '算法模板',
    shortLabel: '模板',
    title: '136 套 C++ 算法模板源码一键复制、完整模板 PDF 预览与 0x3F 专题题单',
    icon: Code2,
  },
  {
    id: 'reader',
    label: '资料检索',
    shortLabel: '资料',
    title: '14 份备赛指南全文检索与 10 份官方真题任务书 PDF 站内预览下载',
    icon: Search,
  },
];

function readUrlParams() {
  const params = new URLSearchParams(window.location.search);
  const rawView = params.get('view');
  const view: WorkspaceView =
    rawView === 'overview' || rawView === 'templates' || rawView === 'reader' || rawView === 'mockbank'
      ? rawView
      : 'mockbank';
  const rawTab = params.get('tab');
  const mockTab:
    | 'paper'
    | 'teacher'
    | 'exam100'
    | 'custom'
    | 'srs'
    | 'wrong'
    | 'bookmark'
    | 'browse'
    | undefined =
    rawTab === 'paper' ||
    rawTab === 'teacher' ||
    rawTab === 'exam100' ||
    rawTab === 'custom' ||
    rawTab === 'srs' ||
    rawTab === 'wrong' ||
    rawTab === 'bookmark' ||
    rawTab === 'browse'
      ? rawTab
      : undefined;
  return { view, mockTab };
}

function loadUserState(): UserAnnotationState {
  const empty: UserAnnotationState = {
    checkedIds: {},
    customNotes: {},
    solvedProblems: {},
    problemDrafts: {},
    problemMcqPicks: {},
    problemRatings: {},
    problemAttempts: {},
  };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as Partial<UserAnnotationState>;
    return { ...empty, ...parsed };
  } catch {
    return empty;
  }
}

function loadMockPracticeState(): MockPracticeState {
  const empty: MockPracticeState = {
    doneKeys: {},
    bookmarkedKeys: {},
    selectedOptions: {},
    submittedKeys: {},
    selfNotes: {},
    selfRatings: {},
    attemptHistory: {},
    paperRounds: {},
    paperSubmissions: [],
  };
  try {
    const raw = window.localStorage.getItem(MOCK_STORAGE_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as Partial<MockPracticeState>;
    return {
      doneKeys: parsed.doneKeys ?? {},
      bookmarkedKeys: parsed.bookmarkedKeys ?? {},
      selectedOptions: parsed.selectedOptions ?? {},
      submittedKeys: parsed.submittedKeys ?? {},
      selfNotes: parsed.selfNotes ?? {},
      selfRatings: parsed.selfRatings ?? {},
      attemptHistory: parsed.attemptHistory ?? {},
      paperRounds: parsed.paperRounds ?? {},
      paperSubmissions: parsed.paperSubmissions ?? [],
    };
  } catch {
    return empty;
  }
}

export default function App() {
  const initial = useMemo(() => readUrlParams(), []);
  const [activeView, setActiveView] = useState<WorkspaceView>(initial.view);
  const [userState, setUserState] = useState<UserAnnotationState>(() => loadUserState());
  const [mockPractice, setMockPractice] = useState<MockPracticeState>(() => loadMockPracticeState());
  const [srsState, setSrsState] = useState<SrsStateMap>(() => loadSrsState());
  const [resumeState, setResumeState] = useState<ResumeState>(() => loadResumeState());
  const [backupMeta, setBackupMeta] = useState<BackupMetaState>(() => loadBackupMeta());
  const [globalToast, setGlobalToast] = useState<string | null>(null);
  const [wechatDismissed, setWechatDismissed] = useState<boolean>(false);

  const [mockSeedChapter, setMockSeedChapter] = useState<string | undefined>(undefined);
  const [mockSeedPaperId, setMockSeedPaperId] = useState<number | undefined>(undefined);
  const [mockSeedQuestionIdx, setMockSeedQuestionIdx] = useState<number | undefined>(undefined);
  const [mockSeedTab, setMockSeedTab] = useState<
    'paper' | 'teacher' | 'exam100' | 'custom' | 'srs' | 'wrong' | 'bookmark' | 'browse' | undefined
  >(initial.mockTab);
  const [mockJumpNonce, setMockJumpNonce] = useState<number>(0);

  const [mockDataset, setMockDataset] = useState<MockExamDataset | null>(null);
  const [mockLoading, setMockLoading] = useState<boolean>(true);
  const [mockError, setMockError] = useState<string | null>(null);

  const [corpus, setCorpus] = useState<CorpusRecord[] | null>(null);
  const [corpusLoading, setCorpusLoading] = useState<boolean>(false);
  const [corpusError, setCorpusError] = useState<string | null>(null);

  const [manifest, setManifest] = useState<MaterialsManifest | null>(null);
  const [drawerTarget, setDrawerTarget] = useState<ContextDrawerTarget | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);

  const [effectiveTheme, setEffectiveTheme] = useState<EffectiveThemeResult>(() => loadEffectiveTheme());
  const wechat = useMemo(() => isWeChatBrowser(), []);

  const flashToast = useCallback((msg: string) => {
    setGlobalToast(msg);
    window.setTimeout(() => setGlobalToast(null), 2600);
  }, []);

  useEffect(() => {
    const theme = effectiveTheme.theme;
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#141311' : '#ECE4D2');
  }, [effectiveTheme]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(userState));
    } catch {
      // ignore
    }
  }, [userState]);

  useEffect(() => {
    try {
      window.localStorage.setItem(MOCK_STORAGE_KEY, JSON.stringify(mockPractice));
    } catch {
      // ignore
    }
  }, [mockPractice]);

  useEffect(() => {
    saveSrsState(srsState);
  }, [srsState]);

  useEffect(() => {
    saveBackupMeta(backupMeta);
  }, [backupMeta]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('view') !== activeView) {
      params.set('view', activeView);
      const nextUrl = `${window.location.pathname}?${params.toString()}`;
      window.history.replaceState(null, '', nextUrl);
    }
  }, [activeView]);

  const loadMockDataset = useCallback(async () => {
    setMockLoading(true);
    setMockError(null);
    try {
      const data = await fetchJsonCached<MockExamDataset>(
        'mock-exams',
        `${import.meta.env.BASE_URL}mock-exams.json`,
      );
      setMockDataset(data);
    } catch (e) {
      setMockError(e instanceof Error ? e.message : '题库加载失败');
    } finally {
      setMockLoading(false);
    }
  }, []);

  const loadCorpus = useCallback(async () => {
    if (corpus || corpusLoading) return;
    setCorpusLoading(true);
    setCorpusError(null);
    try {
      const [c, m] = await Promise.all([
        fetchJsonCached<CorpusRecord[]>(
          'textbook-corpus',
          `${import.meta.env.BASE_URL}textbook-corpus.json`,
        ),
        fetchJsonCached<MaterialsManifest>(
          'materials-manifest',
          `${import.meta.env.BASE_URL}materials-manifest.json`,
        ),
      ]);
      setCorpus(c);
      setManifest(m);
    } catch (e) {
      setCorpusError(e instanceof Error ? e.message : '文档加载失败');
    } finally {
      setCorpusLoading(false);
    }
  }, [corpus, corpusLoading]);

  useEffect(() => {
    void loadMockDataset();
  }, [loadMockDataset]);

  useEffect(() => {
    if (activeView === 'reader' || drawerTarget?.kind === 'textbook') {
      void loadCorpus();
    }
  }, [activeView, drawerTarget, loadCorpus]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      const editing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      } else if (!editing && e.key === '?') {
        e.preventDefault();
        setShortcutsOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const bumpBackupCounter = useCallback(() => {
    setBackupMeta((prev) => ({
      ...prev,
      firstActivityAt: prev.firstActivityAt ?? Date.now(),
      answersSinceBackup: prev.answersSinceBackup + 1,
    }));
  }, []);

  const handleTrackQuizProgress = useCallback(
    (paperId: number, paperTitle: string, questionIdx: number) => {
      setResumeState((prev) => {
        const next: ResumeState = {
          ...prev,
          lastView: 'mockbank',
          paperId,
          paperTitle,
          questionIdx,
          paperUpdatedAt: Date.now(),
        };
        saveResumeState(next);
        return next;
      });
    },
    [],
  );

  const handleToggleChecked = useCallback(
    (key: string) => {
      setUserState((prev) => ({
        ...prev,
        checkedIds: { ...prev.checkedIds, [key]: !prev.checkedIds[key] },
      }));
      bumpBackupCounter();
    },
    [bumpBackupCounter],
  );

  const handleUpdateCustomNote = useCallback((key: string, note: string) => {
    setUserState((prev) => ({
      ...prev,
      customNotes: { ...prev.customNotes, [key]: note },
    }));
  }, []);

  const handleToggleMockDone = useCallback((dedupeKey: string) => {
    setMockPractice((prev) => ({
      ...prev,
      doneKeys: { ...prev.doneKeys, [dedupeKey]: !prev.doneKeys[dedupeKey] },
    }));
  }, []);

  const handleToggleMockBookmark = useCallback((dedupeKey: string) => {
    setMockPractice((prev) => ({
      ...prev,
      bookmarkedKeys: { ...prev.bookmarkedKeys, [dedupeKey]: !prev.bookmarkedKeys[dedupeKey] },
    }));
  }, []);

  const handleRecordOptionSelect = useCallback(
    (
      dedupeKey: string,
      optionKey: string,
      isMulti: boolean,
      instantGrade: boolean,
      answerKeys: string[] | undefined,
      round: number,
      allowOverwrite = false,
    ) => {
      if (mockPractice.submittedKeys[dedupeKey] && !allowOverwrite) return;
      const curNow =
        mockPractice.submittedKeys[dedupeKey] && allowOverwrite
          ? []
          : mockPractice.selectedOptions[dedupeKey] ?? [];
      const nextNow = isMulti
        ? curNow.includes(optionKey)
          ? curNow.filter((k) => k !== optionKey)
          : [...curNow, optionKey].sort()
        : [optionKey];

      const srsGrade =
        !isMulti && instantGrade && answerKeys && answerKeys.length > 0
          ? [...nextNow].sort().join('') === [...answerKeys].sort().join('')
          : undefined;

      setMockPractice((prev) => {
        if (prev.submittedKeys[dedupeKey] && !allowOverwrite) return prev;
        const cur =
          prev.submittedKeys[dedupeKey] && allowOverwrite
            ? []
            : prev.selectedOptions[dedupeKey] ?? [];
        const next = isMulti
          ? cur.includes(optionKey)
            ? cur.filter((k) => k !== optionKey)
            : [...cur, optionKey].sort()
          : [optionKey];

        if (!isMulti && instantGrade) {
          const ok =
            answerKeys && answerKeys.length > 0
              ? [...next].sort().join('') === [...answerKeys].sort().join('')
              : undefined;
          const rec: MockAttemptRecord = {
            ts: Date.now(),
            mode: 'instant',
            round,
            selected: next,
            isCorrect: ok,
          };
          return {
            ...prev,
            selectedOptions: { ...prev.selectedOptions, [dedupeKey]: next },
            submittedKeys: { ...prev.submittedKeys, [dedupeKey]: true },
            doneKeys: { ...prev.doneKeys, [dedupeKey]: true },
            attemptHistory: {
              ...prev.attemptHistory,
              [dedupeKey]: [rec, ...(prev.attemptHistory[dedupeKey] ?? [])].slice(0, 30),
            },
          };
        }

        return {
          ...prev,
          selectedOptions: { ...prev.selectedOptions, [dedupeKey]: next },
          submittedKeys: { ...prev.submittedKeys, [dedupeKey]: false },
        };
      });

      if (srsGrade !== undefined) {
        setSrsState((prev) => applySrsOutcome(prev, dedupeKey, srsGrade));
      }
      bumpBackupCounter();
    },
    [bumpBackupCounter, mockPractice.selectedOptions, mockPractice.submittedKeys],
  );

  const handleSubmitMultiOption = useCallback(
    (
      dedupeKey: string,
      answerKeys: string[] | undefined,
      round: number,
      allowOverwrite = false,
    ) => {
      if (mockPractice.submittedKeys[dedupeKey] && !allowOverwrite) return;
      const selNow = mockPractice.selectedOptions[dedupeKey] ?? [];
      if (selNow.length === 0) return;

      const srsGrade =
        answerKeys && answerKeys.length > 0
          ? [...selNow].sort().join('') === [...answerKeys].sort().join('')
          : undefined;

      setMockPractice((prev) => {
        if (prev.submittedKeys[dedupeKey] && !allowOverwrite) return prev;
        const sel = prev.selectedOptions[dedupeKey] ?? [];
        if (sel.length === 0) return prev;
        const ok =
          answerKeys && answerKeys.length > 0
            ? [...sel].sort().join('') === [...answerKeys].sort().join('')
            : undefined;
        const rec: MockAttemptRecord = {
          ts: Date.now(),
          mode: 'instant',
          round,
          selected: sel,
          isCorrect: ok,
        };
        return {
          ...prev,
          submittedKeys: { ...prev.submittedKeys, [dedupeKey]: true },
          doneKeys: { ...prev.doneKeys, [dedupeKey]: true },
          attemptHistory: {
            ...prev.attemptHistory,
            [dedupeKey]: [rec, ...(prev.attemptHistory[dedupeKey] ?? [])].slice(0, 30),
          },
        };
      });

      if (srsGrade !== undefined) {
        setSrsState((prev) => applySrsOutcome(prev, dedupeKey, srsGrade));
      }
      bumpBackupCounter();
    },
    [bumpBackupCounter, mockPractice.selectedOptions, mockPractice.submittedKeys],
  );

  const handleRecordSubjective = useCallback(
    (
      dedupeKey: string,
      rating: 'mastered' | 'fuzzy' | 'missed',
      mode: 'exam' | 'instant',
      round: number,
    ) => {
      setMockPractice((prev) => {
        const noteText = prev.selfNotes[dedupeKey]?.trim();
        const rec: MockAttemptRecord = {
          ts: Date.now(),
          mode,
          round,
          selfRating: rating,
          note: noteText ? noteText.slice(0, 80) : undefined,
        };
        return {
          ...prev,
          selfRatings: { ...prev.selfRatings, [dedupeKey]: rating },
          submittedKeys: { ...prev.submittedKeys, [dedupeKey]: true },
          doneKeys: { ...prev.doneKeys, [dedupeKey]: true },
          attemptHistory: {
            ...prev.attemptHistory,
            [dedupeKey]: [rec, ...(prev.attemptHistory[dedupeKey] ?? [])].slice(0, 30),
          },
        };
      });
      if (rating === 'missed') {
        setSrsState((prev) => applySrsOutcome(prev, dedupeKey, false));
      } else if (rating === 'mastered') {
        setSrsState((prev) => applySrsOutcome(prev, dedupeKey, true));
      }
      bumpBackupCounter();
    },
    [bumpBackupCounter],
  );

  const handleMarkSubjectiveDone = useCallback((dedupeKey: string) => {
    setMockPractice((prev) => {
      if (prev.doneKeys[dedupeKey] && prev.submittedKeys[dedupeKey]) return prev;
      return {
        ...prev,
        doneKeys: { ...prev.doneKeys, [dedupeKey]: true },
        submittedKeys: { ...prev.submittedKeys, [dedupeKey]: true },
      };
    });
  }, []);

  const handleResetQuestionRound = useCallback((dedupeKey: string) => {
    setMockPractice((prev) => {
      const nextSel = { ...prev.selectedOptions };
      const nextSub = { ...prev.submittedKeys };
      const nextRate = { ...prev.selfRatings };
      const nextDone = { ...prev.doneKeys };
      delete nextSel[dedupeKey];
      delete nextSub[dedupeKey];
      delete nextRate[dedupeKey];
      delete nextDone[dedupeKey];
      return {
        ...prev,
        selectedOptions: nextSel,
        submittedKeys: nextSub,
        selfRatings: nextRate,
        doneKeys: nextDone,
      };
    });
  }, []);

  const handleSubmitExamRound = useCallback(
    (
      paperId: number,
      paperTitle: string,
      round: number,
      questions: MockQuestion[],
    ): MockPaperSubmission => {
      const now = Date.now();
      let answeredCount = 0;
      let objectiveCorrect = 0;
      let objectiveTotal = 0;
      let subjectiveMastered = 0;
      let subjectiveRated = 0;
      let subjectiveTotal = 0;
      const wrongQuestionIds: string[] = [];
      const answersSnapshot: Record<string, string[]> = {};
      const srsBatch: Array<{ key: string; ok: boolean }> = [];

      for (const q of questions) {
        const sel = mockPractice.selectedOptions[q.dedupeKey] ?? [];
        const note = mockPractice.selfNotes[q.dedupeKey]?.trim() ?? '';
        const rating = mockPractice.selfRatings[q.dedupeKey];
        const hasObj = Boolean(q.answerKeys && q.answerKeys.length > 0);
        if (hasObj) {
          objectiveTotal += 1;
          if (sel.length > 0) {
            answeredCount += 1;
            answersSnapshot[q.id] = sel;
            const ok = [...sel].sort().join('') === [...(q.answerKeys ?? [])].sort().join('');
            srsBatch.push({ key: q.dedupeKey, ok });
            if (ok) objectiveCorrect += 1;
            else wrongQuestionIds.push(q.id);
          } else {
            wrongQuestionIds.push(q.id);
          }
        } else {
          subjectiveTotal += 1;
          if (rating || note.length > 0 || mockPractice.doneKeys[q.dedupeKey]) answeredCount += 1;
          if (rating) subjectiveRated += 1;
          if (rating === 'mastered') subjectiveMastered += 1;
          else if (rating === 'missed') wrongQuestionIds.push(q.id);
        }
      }

      const denom =
        objectiveTotal > 0
          ? objectiveTotal + subjectiveRated
          : Math.max(1, subjectiveRated > 0 ? subjectiveRated : subjectiveTotal);
      const numer = objectiveTotal > 0 ? objectiveCorrect + subjectiveMastered : subjectiveMastered;
      const accuracyPct = Math.round((numer / denom) * 100);

      const submission: MockPaperSubmission = {
        id: `sub-${paperId}-r${round}-${now}`,
        paperId,
        paperTitle,
        round,
        ts: now,
        answeredCount,
        totalQuestions: questions.length,
        objectiveCorrect,
        objectiveTotal,
        subjectiveMastered,
        subjectiveRated,
        subjectiveTotal,
        accuracyPct,
        wrongQuestionIds,
        answersSnapshot,
      };

      setMockPractice((prev) => {
        const nextSub = { ...prev.submittedKeys };
        const nextDone = { ...prev.doneKeys };
        for (const q of questions) {
          if (prev.selectedOptions[q.dedupeKey]?.length) {
            nextSub[q.dedupeKey] = true;
            nextDone[q.dedupeKey] = true;
          }
        }
        return {
          ...prev,
          submittedKeys: nextSub,
          doneKeys: nextDone,
          paperSubmissions: [submission, ...prev.paperSubmissions].slice(0, 80),
        };
      });

      if (srsBatch.length > 0) {
        setSrsState((prev) => {
          let next = prev;
          for (const item of srsBatch) {
            next = applySrsOutcome(next, item.key, item.ok, now);
          }
          return next;
        });
      }
      bumpBackupCounter();
      return submission;
    },
    [mockPractice, bumpBackupCounter],
  );

  const handleStartNewMockRound = useCallback((paperId: number, dedupeKeys: string[]) => {
    setMockPractice((prev) => {
      const nextSel = { ...prev.selectedOptions };
      const nextSub = { ...prev.submittedKeys };
      const nextRate = { ...prev.selfRatings };
      for (const dk of dedupeKeys) {
        delete nextSel[dk];
        delete nextSub[dk];
        delete nextRate[dk];
      }
      return {
        ...prev,
        selectedOptions: nextSel,
        submittedKeys: nextSub,
        selfRatings: nextRate,
        paperRounds: { ...prev.paperRounds, [paperId]: (prev.paperRounds[paperId] ?? 1) + 1 },
      };
    });
  }, []);

  const handleUpdateSelfNote = useCallback((dedupeKey: string, note: string) => {
    setMockPractice((prev) => ({
      ...prev,
      selfNotes: { ...prev.selfNotes, [dedupeKey]: note },
    }));
  }, []);

  const handleExportUnifiedBackup = useCallback(() => {
    const payload = {
      schemaVersion: BACKUP_SCHEMA_VERSION,
      app: 'prog-contest-studio',
      exportedAt: new Date().toISOString(),
      userState,
      practiceState: mockPractice,
      srsState,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `prog-contest-studio-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupMeta((prev) => ({ ...prev, lastBackupAt: Date.now(), answersSinceBackup: 0 }));
    flashToast('已导出当前做题进度与错题本备份 JSON');
  }, [userState, mockPractice, srsState, flashToast]);

  const handleImportUnifiedBackup = useCallback((rawText: string): { ok: boolean; message: string } => {
    const res = validateBackupJson(rawText);
    if (!res.ok) {
      return { ok: false, message: res.error };
    }
    const data = res.data;
    if (data.userState) setUserState((prev) => ({ ...prev, ...data.userState }));
    if (data.practiceState) setMockPractice(data.practiceState);
    if (data.srsState) setSrsState(data.srsState);
    return { ok: true, message: '已恢复备份进度与错题记录' };
  }, []);

  const srsDueCount = useMemo(() => {
    const now = Date.now();
    return Object.values(srsState).filter((card) => isSrsDue(card, now)).length;
  }, [srsState]);

  const doneCount = useMemo(
    () => Object.values(mockPractice.doneKeys).filter(Boolean).length,
    [mockPractice.doneKeys],
  );
  const totalCount = mockDataset?.summary.totalQuestions ?? 991;
  const pct = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;

  const jumpToPaper = useCallback((paperId: number) => {
    setMockSeedTab('paper');
    setMockSeedPaperId(paperId);
    setMockSeedChapter(undefined);
    setMockSeedQuestionIdx(0);
    setMockJumpNonce((n) => n + 1);
    setActiveView('mockbank');
  }, []);

  const jumpToChapter = useCallback((chapterId: string) => {
    setMockSeedTab('browse');
    setMockSeedChapter(chapterId);
    setMockSeedPaperId(undefined);
    setMockJumpNonce((n) => n + 1);
    setActiveView('mockbank');
  }, []);

  const handleCycleTheme = () => {
    setEffectiveTheme(cycleThemeManually(effectiveTheme.theme));
  };

  const nextThemeLabel = effectiveTheme.theme === 'dark' ? '切换浅色纸面模式' : '切换深色炭纸模式';

  return (
    <div className="app-shell">
      <WeChatNoticeBanner
        visible={wechat && !wechatDismissed}
        onDismiss={() => setWechatDismissed(true)}
        onExportBackup={handleExportUnifiedBackup}
      />

      <header className="topbar" role="banner">
        <div className="topbar__inner">
          <a
            href="?view=overview"
            className="brand"
            onClick={(e) => {
              e.preventDefault();
              setActiveView('overview');
            }}
            title="回到白名单赛事总览"
          >
            <span className="brand-stamp" aria-hidden="true">PC</span>
            <span className="brand-copy">
              <span className="brand__name">编程竞赛工作台</span>
              <span className="brand-sub">Contest Studio · GDUT</span>
            </span>
          </a>

          <nav className="primary-tabs" role="tablist" aria-label="主功能导航">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isAct = activeView === item.id;
              return (
                <button
                  key={item.id}
                  id={`tab-${item.id}`}
                  type="button"
                  role="tab"
                  className="primary-tab"
                  aria-selected={isAct}
                  title={item.title}
                  onClick={() => setActiveView(item.id)}
                >
                  <Icon size={16} aria-hidden="true" />
                  <span className="primary-tab__full">{item.label}</span>
                  <span className="primary-tab__short">{item.shortLabel}</span>
                </button>
              );
            })}
          </nav>

          <div className="topbar__actions">
            <button
              type="button"
              className="topbar-search-btn"
              onClick={() => setPaletteOpen(true)}
              aria-label="打开快捷检索（Ctrl+K）"
              title="快捷检索 31 套卷与 136 套算法模板 (Ctrl+K)"
            >
              <Search size={15} aria-hidden="true" />
              <span className="topbar-search-btn__label">搜索</span>
              <kbd className="kbd-hint">Ctrl K</kbd>
            </button>

            {srsDueCount > 0 && (
              <button
                type="button"
                className="srs-due-pill num"
                onClick={() => {
                  setMockSeedTab('srs');
                  setMockJumpNonce((n) => n + 1);
                  setActiveView('mockbank');
                }}
                title="进入 SRS 间隔复习队列"
              >
                今日待复习 {srsDueCount} 题
              </button>
            )}

            <span
              className="srs-due-pill num"
              style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-2)', background: 'var(--color-surface-2)' }}
              title="全库已完成题目占比"
            >
              {doneCount}/{totalCount} · {pct}%
            </span>

            <button
              type="button"
              className="icon-btn topbar-help-btn"
              onClick={() => setShortcutsOpen(true)}
              aria-label="键盘快捷键帮助"
              title="快捷键说明 (?)"
            >
              <Keyboard size={16} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={handleCycleTheme}
              aria-label={nextThemeLabel}
              title={nextThemeLabel}
            >
              {effectiveTheme.theme === 'dark' ? (
                <Sun size={16} aria-hidden="true" />
              ) : (
                <Moon size={16} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="main-content" id="main">
        <Suspense fallback={<SkeletonCards count={4} label="正在加载工作台模块..." />}>
          {activeView === 'mockbank' && (
            <MockExamBank
              dataset={mockDataset}
              loading={mockLoading}
              error={mockError}
              onRetryLoad={loadMockDataset}
              chapters={CONTEST_CHAPTERS}
              cards={[]}
              userState={userState}
              initialChapterFilter={mockSeedChapter}
              initialPaperId={mockSeedPaperId}
              initialQuestionIdx={mockSeedQuestionIdx}
              initialTab={mockSeedTab}
              initialJumpNonce={mockJumpNonce}
              externalDrill={null}
              practiceState={mockPractice}
              srsState={srsState}
              resumeState={resumeState}
              onTrackQuizProgress={handleTrackQuizProgress}
              onQuizFocusChange={() => undefined}
              onToggleChecked={handleToggleChecked}
              onUpdateCustomNote={handleUpdateCustomNote}
              onToggleDone={handleToggleMockDone}
              onToggleBookmark={handleToggleMockBookmark}
              onRecordOptionSelect={handleRecordOptionSelect}
              onSubmitMultiOption={handleSubmitMultiOption}
              onRecordSubjective={handleRecordSubjective}
              onMarkSubjectiveDone={handleMarkSubjectiveDone}
              onResetQuestionRound={handleResetQuestionRound}
              onSubmitExamRound={handleSubmitExamRound}
              onStartNewRound={handleStartNewMockRound}
              onUpdateSelfNote={handleUpdateSelfNote}
              onExportUnifiedBackup={handleExportUnifiedBackup}
              onImportUnifiedBackup={handleImportUnifiedBackup}
              onOpenContext={(corpusId: string, highlight?: string) =>
                setDrawerTarget({ kind: 'textbook', corpusId, highlight })
              }
              onOpenPptRef={(docFile: string, slideNum: number, highlight?: string) =>
                setDrawerTarget({ kind: 'ppt', docFile, slideNum, highlight })
              }
              onOpenPdf={(pdfTarget) => setDrawerTarget(pdfTarget)}
              onJumpToDeepProblem={() => setActiveView('templates')}
            />
          )}

          {activeView === 'overview' && (
            <ContestOverview
              dataset={mockDataset}
              onJumpToChapter={jumpToChapter}
              onJumpToPaper={jumpToPaper}
              onGoTemplates={() => setActiveView('templates')}
              onGoReader={() => setActiveView('reader')}
            />
          )}

          {activeView === 'templates' && (
            <TemplatesHub onOpenPdf={(t) => setDrawerTarget(t)} />
          )}

          {activeView === 'reader' && (
            <ContestReader
              corpus={corpus}
              manifest={manifest}
              onOpenPdf={(t) => setDrawerTarget(t)}
            />
          )}
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <ContextDrawer
          target={drawerTarget}
          corpus={corpus}
          corpusLoading={corpusLoading}
          corpusError={corpusError}
          onRetryCorpus={loadCorpus}
          pptCorpus={null}
          pptLoading={false}
          pptError={null}
          onRetryPpt={() => undefined}
          notesCorpus={null}
          onClose={() => setDrawerTarget(null)}
        />

        <CommandPaletteModal
          open={paletteOpen}
          papers={mockDataset?.papers ?? []}
          onClose={() => setPaletteOpen(false)}
          onSelectPaper={jumpToPaper}
          onSelectTemplate={() => setActiveView('templates')}
          onSearchReader={() => setActiveView('reader')}
        />

        <ShortcutsHelpModal open={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />
      </Suspense>

      {globalToast && <ToastNotice message={globalToast} />}
    </div>
  );
}
