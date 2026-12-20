import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Code2, Keyboard, Layers, Search, X } from 'lucide-react';
import type { MockPaper } from '../types';
import { ALGO_TEMPLATES } from '../data/templatesData';

type PaletteItem =
  | { kind: 'paper'; id: number; title: string; meta: string }
  | { kind: 'template'; id: string; title: string; meta: string }
  | { kind: 'reader'; query: string; title: string; meta: string };

export function CommandPaletteModal({
  open,
  papers,
  onClose,
  onSelectPaper,
  onSelectTemplate,
  onSearchReader,
}: {
  open: boolean;
  papers: MockPaper[];
  onClose: () => void;
  onSelectPaper: (paperId: number) => void;
  onSelectTemplate: () => void;
  onSearchReader: (q: string) => void;
}) {
  const [query, setQuery] = useState('');
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setCursor(0);
    window.setTimeout(() => inputRef.current?.focus(), 20);
  }, [open]);

  const results = useMemo<PaletteItem[]>(() => {
    const q = query.trim().toLowerCase();
    const out: PaletteItem[] = [];
    for (const p of papers) {
      if (!q || p.title.toLowerCase().includes(q) || `paper ${p.id}`.includes(q) || p.typeSummary.toLowerCase().includes(q)) {
        out.push({
          kind: 'paper',
          id: p.id,
          title: `PAPER ${String(p.id).padStart(2, '0')} · ${p.title}`,
          meta: `${p.questionCount} 题 · ${p.typeSummary}`,
        });
      }
    }
    if (q) {
      for (const t of ALGO_TEMPLATES) {
        if (t.title.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)) {
          out.push({
            kind: 'template',
            id: t.id,
            title: `模板 · ${t.title}`,
            meta: `${t.category} · ${t.fileName}`,
          });
        }
        if (out.length >= 24) break;
      }
      out.push({
        kind: 'reader',
        query: query.trim(),
        title: `在备赛文档中全文搜索「${query.trim()}」`,
        meta: '跳转到资料中心检索',
      });
    }
    return out.slice(0, 20);
  }, [papers, query]);

  useEffect(() => {
    setCursor(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setCursor((c) => (results.length ? (c + 1) % results.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setCursor((c) => (results.length ? (c - 1 + results.length) % results.length : 0));
      } else if (e.key === 'Enter' && results[cursor]) {
        e.preventDefault();
        const item = results[cursor];
        if (item.kind === 'paper') onSelectPaper(item.id);
        else if (item.kind === 'template') onSelectTemplate();
        else onSearchReader(item.query);
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, results, cursor, onClose, onSelectPaper, onSelectTemplate, onSearchReader]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="快捷跳转与检索" onClick={onClose}>
      <div className="palette-modal surface-card" onClick={(e) => e.stopPropagation()}>
        <div className="palette-modal__head">
          <Search size={16} aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            className="palette-modal__input"
            placeholder="搜索 31 套赛事真题卷或 136 套 C++ 算法模板，例如 ICPC / 天梯赛 / 强网杯 / 线段树..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="button" className="icon-btn icon-btn--sm" onClick={onClose} aria-label="关闭">
            <X size={16} aria-hidden="true" />
          </button>
        </div>
        <div className="palette-modal__list">
          {results.map((item, idx) => (
            <button
              key={`${item.kind}-${idx}`}
              type="button"
              className={`palette-item ${idx === cursor ? 'is-active' : ''}`}
              onMouseEnter={() => setCursor(idx)}
              onClick={() => {
                if (item.kind === 'paper') onSelectPaper(item.id);
                else if (item.kind === 'template') onSelectTemplate();
                else onSearchReader(item.query);
                onClose();
              }}
            >
              <span className="palette-item__icon" aria-hidden="true">
                {item.kind === 'paper' ? <Layers size={14} /> : item.kind === 'template' ? <Code2 size={14} /> : <Search size={14} />}
              </span>
              <span className="palette-item__body">
                <strong>{item.title}</strong>
                <span>{item.meta}</span>
              </span>
              <ArrowRight size={13} aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ShortcutsHelpModal({ open, onClose }: { open: boolean; onClose: () => void }) {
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
    ['Ctrl + K / Cmd + K', '打开全站快捷搜索，直达 31 套卷与 136 套算法模板'],
    ['A / B / C / D 或 1–4', '在选择题作答区快速选择对应选项'],
    ['← / →', '切换上一题 / 下一题'],
    ['?', '打开或关闭当前快捷键说明'],
    ['Esc', '关闭弹窗、PDF 抽屉或图片放大预览'],
  ];

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="键盘快捷键说明" onClick={onClose}>
      <div className="surface-card" style={{ width: 'min(520px, 92vw)', padding: '1.2rem 1.35rem' }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
          <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '1.05rem' }}>
            <Keyboard size={16} aria-hidden="true" />
            <span>工作台键盘快捷键</span>
          </h3>
          <button type="button" className="icon-btn icon-btn--sm" onClick={onClose} aria-label="关闭">
            <X size={16} aria-hidden="true" />
          </button>
        </div>
        <table className="bundle-table">
          <tbody>
            {rows.map(([k, desc]) => (
              <tr key={k}>
                <td style={{ width: '165px', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{k}</td>
                <td>{desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
