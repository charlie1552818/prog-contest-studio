import { useMemo, useState } from 'react';
import { Download, Eye, FileText, Search } from 'lucide-react';
import type { ContextDrawerTarget, CorpusRecord, MaterialsManifest } from '../types';
import { RichExamContent } from './RichExamContent';

type PdfOpenTarget = Extract<ContextDrawerTarget, { kind: 'pdf' }>;

interface Props {
  corpus: CorpusRecord[] | null;
  manifest: MaterialsManifest | null;
  onOpenPdf: (target: PdfOpenTarget) => void;
}

export function ContestReader({ corpus, manifest, onOpenPdf }: Props) {
  const [tab, setTab] = useState<'materials' | 'search'>('materials');
  const [query, setQuery] = useState('');
  const [catFilter, setCatFilter] = useState('全部');

  const files = manifest?.files ?? [];
  const cats = useMemo(() => {
    const s = new Set<string>();
    for (const f of files) s.add(f.category);
    return ['全部', ...Array.from(s)];
  }, [files]);

  const filteredFiles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return files.filter((f) => {
      if (catFilter !== '全部' && f.category !== catFilter) return false;
      if (!q) return true;
      return f.title.toLowerCase().includes(q) || f.fileName.toLowerCase().includes(q) || f.category.toLowerCase().includes(q);
    });
  }, [files, catFilter, query]);

  const searchHits = useMemo(() => {
    const list = corpus ?? [];
    const q = query.trim().toLowerCase();
    if (!q) return list.slice(0, 30);
    return list
      .filter((r) =>
        r.text.toLowerCase().includes(q) ||
        r.docFile.toLowerCase().includes(q) ||
        r.section.toLowerCase().includes(q),
      )
      .slice(0, 60);
  }, [corpus, query]);

  const baseUrl = import.meta.env.BASE_URL;

  return (
    <div className="workspace-page">
      <section className="surface-card" style={{ padding: '1.15rem 1.35rem', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.85rem' }}>
          <div>
            <h1 style={{ margin: '0 0 0.25rem', fontSize: '1.3rem' }}>资料原件中心与备赛文档全文检索</h1>
            <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--color-text-2)' }}>
              收录 {manifest?.totalFiles ?? 24} 份可直接站内预览或下载的官方 PDF 与备赛文档，已全文索引 {corpus?.length ?? 129} 个文档段落。
            </p>
          </div>
          <div className="btn-group">
            <button
              type="button"
              className={`btn btn--sm ${tab === 'materials' ? 'btn--primary' : 'btn--secondary'}`}
              onClick={() => setTab('materials')}
            >
              <span>资料原件中心 {files.length}</span>
            </button>
            <button
              type="button"
              className={`btn btn--sm ${tab === 'search' ? 'btn--primary' : 'btn--secondary'}`}
              onClick={() => setTab('search')}
            >
              <span>备赛指南全文检索</span>
            </button>
          </div>
        </div>
      </section>

      <div className="surface-card" style={{ padding: '0.9rem 1.1rem', marginBottom: '1rem' }}>
        <div style={{ position: 'relative', maxWidth: '520px', marginBottom: tab === 'materials' ? '0.75rem' : 0 }}>
          <Search size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-3)' }} aria-hidden="true" />
          <input
            type="search"
            className="text-input"
            style={{ width: '100%', paddingLeft: '2rem' }}
            placeholder={tab === 'materials' ? '筛选 PDF 原卷或备赛文档文件名...' : '全文搜索白名单规则、赛制、L1/L2 过线、SysY、PAC、CISCN...'}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        {tab === 'materials' && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {cats.map((c) => (
              <button
                key={c}
                type="button"
                className={`chapter-chip ${catFilter === c ? 'is-active' : ''}`}
                onClick={() => setCatFilter(c)}
              >
                {c}
              </button>
            ))}
          </div>
        )}
      </div>

      {tab === 'materials' ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))', gap: '0.85rem' }}>
          {filteredFiles.map((f) => (
            <article key={f.id} className="surface-card" style={{ padding: '0.95rem 1.1rem', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.76rem' }}>
                <span style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                  {f.ext.toUpperCase()} · {f.category}
                </span>
                <span className="num" style={{ color: 'var(--color-text-3)' }}>
                  {f.sizeLabel}{f.pages ? ` · ${f.pages} 页` : ''}
                </span>
              </div>
              <h3 style={{ margin: 0, fontSize: '0.96rem', lineHeight: 1.4 }}>{f.title}</h3>
              <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--color-text-2)', flex: 1 }}>{f.note}</p>
              <div className="btn-group" style={{ marginTop: '0.25rem' }}>
                {f.previewPdfUrl && (
                  <button
                    type="button"
                    className="btn btn--primary btn--xs"
                    onClick={() =>
                      onOpenPdf({
                        kind: 'pdf',
                        pdfUrl: f.previewPdfUrl!,
                        title: f.title,
                        subtitle: f.fileName,
                        pageNum: 1,
                        totalPages: f.pages,
                      })
                    }
                  >
                    <Eye size={13} aria-hidden="true" />
                    <span>站内预览 PDF</span>
                  </button>
                )}
                <a
                  href={`${baseUrl}${f.urlPath}`}
                  download={f.fileName}
                  className="btn btn--secondary btn--xs"
                >
                  <Download size={13} aria-hidden="true" />
                  <span>下载原件</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {searchHits.map((rec) => (
            <article key={rec.id} className="surface-card" style={{ padding: '0.95rem 1.15rem' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', marginBottom: '0.45rem', fontSize: '0.78rem', color: 'var(--color-text-3)' }}>
                <FileText size={13} aria-hidden="true" />
                <span style={{ color: 'var(--color-accent)', fontWeight: 600 }}>{rec.docFile}</span>
                <span>·</span>
                <span>{rec.section}</span>
                {rec.subHeading && (
                  <>
                    <span>·</span>
                    <span>{rec.subHeading}</span>
                  </>
                )}
              </div>
              <RichExamContent markdown={rec.text} />
            </article>
          ))}
          {searchHits.length === 0 && (
            <div className="surface-card" style={{ padding: '2rem', textAlign: 'center', color: 'var(--color-text-3)' }}>
              未检索到匹配段落，请尝试缩短或更换关键词。
            </div>
          )}
        </div>
      )}
    </div>
  );
}
