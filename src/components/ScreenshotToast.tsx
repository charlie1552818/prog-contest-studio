import { useEffect, useState } from 'react';
import { Check, Copy, Download, Eye, X } from 'lucide-react';
import {
  copyPngBlobToClipboard,
  triggerPngDownload,
  type QuestionShotResult,
} from '../utils/questionScreenshot';

export interface ScreenshotToastProps {
  shot: QuestionShotResult | null;
  onDismiss: () => void;
}

export function ScreenshotToast({ shot, onDismiss }: ScreenshotToastProps) {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [recopied, setRecopied] = useState(false);

  useEffect(() => {
    setPreviewOpen(false);
    setRecopied(false);
  }, [shot?.previewUrl]);

  useEffect(() => {
    if (!shot || previewOpen) return;
    const id = window.setTimeout(() => onDismiss(), 5200);
    return () => window.clearTimeout(id);
  }, [shot, previewOpen, onDismiss]);

  useEffect(() => {
    if (!previewOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPreviewOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewOpen]);

  if (!shot || !shot.ok || !shot.previewUrl) return null;

  const sizeKb = shot.sizeBytes ? `${Math.max(1, Math.round(shot.sizeBytes / 1024))} KB` : '';
  const dimText = shot.width && shot.height ? `${shot.width}×${shot.height}` : '';

  const handleRecopy = async () => {
    if (!shot.blob) return;
    const ok = await copyPngBlobToClipboard(shot.blob);
    if (ok) {
      setRecopied(true);
      window.setTimeout(() => setRecopied(false), 1800);
    }
  };

  return (
    <>
      {!previewOpen && (
        <div className="qshot-toast" role="status" aria-live="polite">
          <span className="qshot-toast__msg">
            <Check size={15} aria-hidden="true" />
            <span>
              {shot.mode === 'clipboard'
                ? '已复制题目与作答截图到剪贴板，可直接 Ctrl+V 粘贴'
                : '浏览器限制剪贴板写入图片，已自动下载 PNG 截图'}
            </span>
          </span>
          <div className="qshot-toast__actions">
            <button
              type="button"
              className="qshot-toast__btn"
              onClick={() => setPreviewOpen(true)}
            >
              <Eye size={13} aria-hidden="true" />
              <span>预览截图</span>
            </button>
            {shot.blob && (
              <button
                type="button"
                className="qshot-toast__btn"
                onClick={() => triggerPngDownload(shot.blob!, shot.filename ?? 'question.png')}
              >
                <Download size={13} aria-hidden="true" />
                <span>保存 PNG</span>
              </button>
            )}
            <button
              type="button"
              className="qshot-toast__close"
              aria-label="关闭截图提示"
              onClick={onDismiss}
            >
              <X size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {previewOpen && (
        <div
          className="img-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="已复制的题目与作答截图预览"
          onClick={() => setPreviewOpen(false)}
        >
          <div className="img-lightbox-card qshot-preview-modal" onClick={(e) => e.stopPropagation()}>
            <div className="img-lightbox-card__head">
              <div className="qshot-preview-modal__meta">
                <span className="img-lightbox-card__title">已复制的题目与作答截图（不含解析）</span>
                {(dimText || sizeKb) && (
                  <span className="badge badge--xs num">
                    {[dimText, sizeKb].filter(Boolean).join(' · ')}
                  </span>
                )}
              </div>
              <div className="btn-group">
                {shot.blob && (
                  <button
                    type="button"
                    className={recopied ? 'btn btn--success btn--xs' : 'btn btn--secondary btn--xs'}
                    onClick={() => void handleRecopy()}
                  >
                    {recopied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
                    <span>{recopied ? '已重新复制' : '再复制一次'}</span>
                  </button>
                )}
                {shot.blob && (
                  <button
                    type="button"
                    className="btn btn--secondary btn--xs"
                    onClick={() => triggerPngDownload(shot.blob!, shot.filename ?? 'question.png')}
                  >
                    <Download size={13} aria-hidden="true" />
                    <span>下载 PNG</span>
                  </button>
                )}
                <button
                  type="button"
                  className="icon-btn icon-btn--sm"
                  onClick={() => setPreviewOpen(false)}
                  aria-label="关闭截图预览"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="img-lightbox-card__body qshot-preview-modal__body">
              <img
                src={shot.previewUrl}
                alt="题目选项与我的作答截图预览"
                className="img-lightbox-card__img qshot-preview-modal__img"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
