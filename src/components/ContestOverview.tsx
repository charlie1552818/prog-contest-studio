import { ArrowUpRight, Award, Calendar, Layers, ShieldAlert } from 'lucide-react';
import {
  ANNUAL_TIMELINE,
  CONTEST_CHAPTERS,
  EXCLUDED_CONTESTS,
} from '../data/contestStudyData';
import type { MockExamDataset } from '../types';

interface Props {
  dataset: MockExamDataset | null;
  onJumpToChapter: (chapterId: string) => void;
  onJumpToPaper: (paperId: number) => void;
  onGoTemplates: () => void;
  onGoReader: () => void;
}

const CHAPTER_PAPER_START: Record<string, number> = {
  ch1: 1,
  ch2: 11,
  ch3: 18,
  ch4: 21,
  ch5: 22,
  ch6: 23,
  ch7: 24,
  ch8: 25,
  ch9: 27,
};

export function ContestOverview({
  dataset,
  onJumpToChapter,
  onJumpToPaper,
  onGoTemplates,
  onGoReader,
}: Props) {
  const totalQs = dataset?.summary.totalQuestions ?? 991;
  const totalPapers = dataset?.summary.totalPapers ?? 31;
  const gradable = dataset?.summary.gradableCount ?? 120;

  return (
    <div className="workspace-page">
      <section className="surface-card" style={{ padding: '1.35rem 1.5rem', marginBottom: '1.25rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem', alignItems: 'flex-start' }}>
          <div style={{ maxWidth: '52rem' }}>
            <div style={{ fontSize: '0.78rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--color-accent)', fontWeight: 600 }}>
              GDUT 2025 修订版竞赛白名单 · 硬核编程赛事工作台
            </div>
            <h1 style={{ margin: '0.35rem 0 0.5rem', fontSize: '1.55rem', lineHeight: 1.3 }}>
              逐条筛选 190 项白名单赛事，聚焦 9 大非水赛硬核编程赛道
            </h1>
            <p style={{ margin: 0, color: 'var(--color-text-2)', lineHeight: 1.65, fontSize: '0.93rem' }}>
              全库逐条整理为 <strong>{totalPapers} 套卷、共 {totalQs} 道可交互题目</strong>，涵盖 {gradable} 道四选一自动判分核心单选与 {totalQs - gradable} 道历年官方原卷 PDF 真题、天梯赛与百度之星 AC 源码、华为软挑任务书、系统能力大赛四赛道测例、PAC 并行优化对比、CISCN 与强网杯 CTF 题目以及软件测试 Java JUnit 真题工程。
            </p>
          </div>
          <div className="btn-group">
            <button type="button" className="btn btn--primary btn--sm" onClick={() => onJumpToPaper(1)}>
              <Layers size={14} aria-hidden="true" />
              <span>直接进入全库刷题</span>
            </button>
            <button type="button" className="btn btn--secondary btn--sm" onClick={onGoTemplates}>
              <span>136 套 C++ 算法模板</span>
            </button>
            <button type="button" className="btn btn--secondary btn--sm" onClick={onGoReader}>
              <span>原卷 PDF 与备赛文档</span>
            </button>
          </div>
        </div>
      </section>

      <section style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.85rem' }}>
          <Award size={17} style={{ color: 'var(--color-accent)' }} aria-hidden="true" />
          <h2 style={{ margin: 0, fontSize: '1.1rem' }}>九大硬核编程赛道题库直达</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))', gap: '0.9rem' }}>
          {CONTEST_CHAPTERS.map((ch) => {
            const cnt = dataset?.summary.chapterCounts?.[ch.id] ?? 0;
            const startPid = CHAPTER_PAPER_START[ch.id] ?? 1;
            return (
              <article key={ch.id} className="surface-card" style={{ padding: '1rem 1.1rem', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.5rem' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--color-accent)', fontWeight: 600 }}>
                    TRACK 0{ch.num}
                  </span>
                  <span className="num" style={{ fontSize: '0.8rem', color: 'var(--color-text-3)' }}>
                    已收录 {cnt} 题
                  </span>
                </div>
                <h3 style={{ margin: 0, fontSize: '1.02rem' }}>{ch.title}</h3>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-warning)', fontWeight: 500 }}>
                  {ch.syllabusScope}
                </div>
                <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--color-text-2)', lineHeight: 1.55, flex: 1 }}>
                  {ch.summary}
                </p>
                <div style={{ fontSize: '0.78rem', color: 'var(--color-text-3)', borderTop: '1px solid var(--color-border)', paddingTop: '0.55rem' }}>
                  资料来源：{ch.pptSource}
                </div>
                <div className="btn-group" style={{ marginTop: '0.2rem' }}>
                  <button
                    type="button"
                    className="btn btn--primary btn--xs"
                    onClick={() => onJumpToPaper(startPid)}
                  >
                    <span>刷本赛道首套卷</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="btn btn--quiet btn--xs"
                    onClick={() => onJumpToChapter(ch.id)}
                  >
                    <span>全库筛选本赛道 {cnt} 题</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="surface-card" style={{ padding: '1.2rem 1.35rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.8rem' }}>
          <Calendar size={17} style={{ color: 'var(--color-accent)' }} aria-hidden="true" />
          <h2 style={{ margin: 0, fontSize: '1.08rem' }}>广工本科生全年硬核竞赛时间轴</h2>
        </div>
        <div className="exam-table-scroll">
          <table className="bundle-table exam-md-table">
            <thead>
              <tr>
                <th style={{ width: '110px' }}>月份</th>
                <th style={{ width: '36%' }}>核心赛事节点</th>
                <th>阶段主攻动作</th>
              </tr>
            </thead>
            <tbody>
              {ANNUAL_TIMELINE.map((row) => (
                <tr key={row.month}>
                  <td style={{ fontWeight: 600, fontFamily: 'var(--font-mono)' }}>{row.month}</td>
                  <td>{row.events}</td>
                  <td>{row.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="surface-card" style={{ padding: '1.2rem 1.35rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
          <ShieldAlert size={17} style={{ color: 'var(--color-warning)' }} aria-hidden="true" />
          <h2 style={{ margin: 0, fontSize: '1.08rem' }}>白名单中已剔除或仅作顺带保底的赛项说明</h2>
        </div>
        <p style={{ margin: '0 0 0.85rem', fontSize: '0.86rem', color: 'var(--color-text-2)' }}>
          以下广工 2025 白名单赛项因获奖门槛偏宽松、商业化争议大、以作品答辩为主或偏重硬件机电，未放入核心刷题主线。
        </p>
        <div className="exam-table-scroll">
          <table className="bundle-table exam-md-table">
            <thead>
              <tr>
                <th style={{ width: '120px' }}>白名单序号</th>
                <th style={{ width: '24%' }}>竞赛名称</th>
                <th style={{ width: '14%' }}>广工等级</th>
                <th style={{ width: '15%' }}>归类</th>
                <th>剔除或定位说明</th>
              </tr>
            </thead>
            <tbody>
              {EXCLUDED_CONTESTS.map((item) => (
                <tr key={item.index}>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{item.index}</td>
                  <td style={{ fontWeight: 600 }}>{item.name}</td>
                  <td>{item.tier}</td>
                  <td>{item.category}</td>
                  <td>{item.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
