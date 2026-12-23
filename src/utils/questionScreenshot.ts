export interface QuestionShotOption {
  displayKey: string;
  /** Already-rendered option text node (preserves live KaTeX & inline code) */
  textNode?: HTMLElement | null;
  /** Fallback HTML (e.g. from renderInlineToHtml) when live option node is not mounted */
  htmlFallback?: string;
  /** Plain-text fallback if neither textNode nor htmlFallback is provided */
  textFallback?: string;
  isSelected: boolean;
}

export interface QuestionShotPayload {
  /** Base filename used if downloading PNG */
  filenameBase: string;
  /** Clean metadata badges (paper/track, question type, score, etc.) — never includes answer key */
  badges: string[];
  /** Primary index badge shown at top-left of the question stem card */
  indexLabel?: string;
  /** Optional heading node (e.g. flagship problem title) */
  titleNode?: HTMLElement | null;
  /** Optional heading HTML fallback */
  titleHtml?: string;
  /** Live rendered stem node (.rich-exam) */
  stemNode: HTMLElement | null;
  /** Optional live errata callout node */
  errataNode?: HTMLElement | null;
  /** Optional live diagram node */
  diagramNode?: HTMLElement | null;
  /** MCQ options in current displayed order (empty array for subjective questions) */
  options: QuestionShotOption[];
  /** Selected display keys for MCQ (e.g. ['A'] or ['A', 'C']) */
  selectedLabels: string[];
  /** Subjective answer / draft text written by the user */
  subjectiveAnswer?: string;
  /** True when the question has no MCQ options */
  isSubjective: boolean;
}

export interface QuestionShotResult {
  ok: boolean;
  mode: 'clipboard' | 'download';
  blob?: Blob;
  previewUrl?: string;
  filename?: string;
  width?: number;
  height?: number;
  sizeBytes?: number;
  elapsedMs?: number;
  error?: string;
}

// Persistent session cache so each needed .woff2 font is fetched and base64-encoded at most once
const fontDataUrlCache = new Map<string, Promise<string | null>>();

function sanitizeFilename(name: string): string {
  const cleaned = name
    .replace(/[\\/:*?"<>|]+/g, '-')
    .replace(/\s+/g, '_')
    .replace(/-+/g, '-')
    .replace(/^[-_]+|[-_]+$/g, '')
    .slice(0, 72);
  return cleaned || 'question-screenshot';
}

export function triggerPngDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename.endsWith('.png') ? filename : `${filename}.png`;
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 5000);
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ''));
    reader.onerror = () => reject(reader.error ?? new Error('Failed to read font blob'));
    reader.readAsDataURL(blob);
  });
}

function fetchFontAsDataUrl(absUrl: string): Promise<string | null> {
  const cached = fontDataUrlCache.get(absUrl);
  if (cached) return cached;

  const task = fetch(absUrl, { cache: 'force-cache' })
    .then((res) => {
      if (!res.ok) return null;
      return res.blob().then(blobToDataUrl);
    })
    .catch(() => null);

  fontDataUrlCache.set(absUrl, task);
  return task;
}

function pickPreferredFontSource(srcValue: string): { rawUrl: string; format: string } | null {
  // Match url("...") format("...") pairs and prefer woff2 > woff > truetype
  const entries: Array<{ rawUrl: string; format: string; rank: number }> = [];
  const pairRe = /url\(\s*(['"]?)([^'")]+)\1\s*\)(?:\s*format\(\s*(['"]?)([^'")]+)\3\s*\))?/gi;
  let m: RegExpExecArray | null;
  while ((m = pairRe.exec(srcValue)) !== null) {
    const rawUrl = m[2].trim();
    if (!rawUrl || rawUrl.startsWith('data:')) continue;
    const fmt = (m[4] || '').trim().toLowerCase();
    const isWoff2 = fmt === 'woff2' || rawUrl.toLowerCase().includes('.woff2');
    const isWoff = !isWoff2 && (fmt === 'woff' || rawUrl.toLowerCase().includes('.woff'));
    const isTtf = fmt === 'truetype' || rawUrl.toLowerCase().includes('.ttf');
    const rank = isWoff2 ? 1 : isWoff ? 2 : isTtf ? 3 : 4;
    entries.push({
      rawUrl,
      format: isWoff2 ? 'woff2' : isWoff ? 'woff' : isTtf ? 'truetype' : fmt || 'woff2',
      rank,
    });
  }
  if (entries.length === 0) return null;
  entries.sort((a, b) => a.rank - b.rank);
  return { rawUrl: entries[0].rawUrl, format: entries[0].format };
}

function collectFontFaceRules(rules: CSSRuleList, sheetHref: string | null, out: Array<{ rule: CSSFontFaceRule; baseHref: string }>): void {
  for (let i = 0; i < rules.length; i += 1) {
    const r = rules[i];
    if (r.constructor?.name === 'CSSFontFaceRule') {
      out.push({ rule: r as CSSFontFaceRule, baseHref: sheetHref || window.location.href });
    } else if ('cssRules' in r) {
      try {
        collectFontFaceRules((r as CSSGroupingRule).cssRules, sheetHref, out);
      } catch {
        // ignore cross-origin or restricted rules
      }
    }
  }
}

/**
 * Builds a minimal, cached @font-face CSS string containing ONLY the .woff2 fonts
 * actually required by this screenshot card (KaTeX math fonts when .katex is present,
 * JetBrains Mono when code/monospace is present). Explicitly skips the 120+ ZCOOL KuaiLe
 * display-font subset files and redundant .woff/.ttf fallbacks, cutting capture time
 * from ~18s down to ~150-300ms.
 */
async function buildFastEmbeddedFontCss(card: HTMLElement): Promise<string> {
  const needsKatex = Boolean(card.querySelector('.katex'));
  const needsMono = Boolean(card.querySelector('code, pre, .exam-code-block, .inline-code'));
  if (!needsKatex && !needsMono) return '';

  const loadedFamilies = new Set<string>();
  if (document.fonts) {
    document.fonts.forEach((ff) => {
      if (ff.status === 'loaded') {
        const fam = ff.family.replace(/^['"]|['"]$/g, '').trim().toLowerCase();
        if (fam) loadedFamilies.add(fam);
      }
    });
  }

  const allFontRules: Array<{ rule: CSSFontFaceRule; baseHref: string }> = [];
  for (const sheet of Array.from(document.styleSheets)) {
    try {
      if (sheet.cssRules && sheet.cssRules.length > 0) {
        collectFontFaceRules(sheet.cssRules, sheet.href, allFontRules);
      }
    } catch {
      // ignore cross-origin stylesheets
    }
  }

  const neededRules: Array<{
    family: string;
    weight: string;
    style: string;
    unicodeRange: string;
    absUrl: string;
    format: string;
  }> = [];

  for (const { rule, baseHref } of allFontRules) {
    const rawFamily = rule.style.getPropertyValue('font-family').trim();
    const famNorm = rawFamily.replace(/^['"]|['"]$/g, '').trim().toLowerCase();
    if (!famNorm) continue;

    // Never pull display / CJK webfont subsets (card uses crisp system sans/serif)
    if (famNorm.includes('zcool') || famNorm.includes('jiangxi')) continue;

    const isKatex = famNorm.startsWith('katex');
    const isMono = famNorm.includes('jetbrains mono');

    if (isKatex) {
      if (!needsKatex) continue;
      // Include loaded KaTeX families, always guaranteeing Main & Math when formulas exist
      if (
        loadedFamilies.size > 0 &&
        !loadedFamilies.has(famNorm) &&
        famNorm !== 'katex_main' &&
        famNorm !== 'katex_math'
      ) {
        continue;
      }
    } else if (isMono) {
      if (!needsMono) continue;
      // Only embed latin subset for JetBrains Mono (skip cyrillic/greek/vietnamese subsets)
      const ur = rule.style.getPropertyValue('unicode-range').toLowerCase();
      if (ur && !ur.includes('u+0000') && !ur.includes('u+0020')) continue;
    } else {
      continue;
    }

    const srcVal = rule.style.getPropertyValue('src');
    const picked = pickPreferredFontSource(srcVal);
    if (!picked) continue;

    let absUrl: string;
    try {
      absUrl = new URL(picked.rawUrl, baseHref).href;
    } catch {
      continue;
    }

    neededRules.push({
      family: rawFamily,
      weight: rule.style.getPropertyValue('font-weight').trim() || '400',
      style: rule.style.getPropertyValue('font-style').trim() || 'normal',
      unicodeRange: rule.style.getPropertyValue('unicode-range').trim(),
      absUrl,
      format: picked.format,
    });
  }

  if (neededRules.length === 0) return '';

  const blocks = await Promise.all(
    neededRules.map(async (item) => {
      const dataUrl = await fetchFontAsDataUrl(item.absUrl);
      if (!dataUrl) return '';
      const urLine = item.unicodeRange ? `unicode-range:${item.unicodeRange};` : '';
      return `@font-face{font-family:${item.family};font-style:${item.style};font-weight:${item.weight};src:url("${dataUrl}") format("${item.format}");${urLine}}`;
    }),
  );

  return blocks.filter(Boolean).join('\n');
}

function stripInteractiveNoise(root: HTMLElement): void {
  root
    .querySelectorAll(
      '.code-card__head button, .mermaid-box__head button, .rich-exam__zoom-hint, .source-chip-row, [data-shot-exclude="true"]',
    )
    .forEach((el) => el.remove());

  root.querySelectorAll('button.rich-exam__img-btn').forEach((btn) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'qshot-img-wrap';
    while (btn.firstChild) {
      wrapper.appendChild(btn.firstChild);
    }
    btn.replaceWith(wrapper);
  });

  root.querySelectorAll('svg').forEach((svg) => {
    const w = svg.getAttribute('width');
    const h = svg.getAttribute('height');
    if (!w || !h) {
      const vb = svg.getAttribute('viewBox');
      if (vb) {
        const parts = vb.trim().split(/[\s,]+/).map(Number);
        if (parts.length === 4 && parts[2] > 0 && parts[3] > 0) {
          svg.style.width = '100%';
          svg.style.height = 'auto';
          svg.style.aspectRatio = `${parts[2]} / ${parts[3]}`;
        }
      }
    }
  });
}

function buildCaptureStage(payload: QuestionShotPayload): {
  host: HTMLDivElement;
  card: HTMLDivElement;
} {
  const host = document.createElement('div');
  host.className = 'qshot-host';
  host.setAttribute('aria-hidden', 'true');

  const card = document.createElement('div');
  card.className = 'qshot-card';

  const sheet = document.createElement('div');
  sheet.className = 'qshot-sheet';

  // 1. Metadata Badges & Optional Title
  const head = document.createElement('div');
  head.className = 'qshot-head';

  const badgeRow = document.createElement('div');
  badgeRow.className = 'badge-row';

  if (payload.indexLabel) {
    const idxBadge = document.createElement('span');
    idxBadge.className = 'badge badge--ink';
    idxBadge.textContent = payload.indexLabel;
    badgeRow.appendChild(idxBadge);
  }

  payload.badges
    .map((b) => b.trim())
    .filter(Boolean)
    .forEach((text, i) => {
      const span = document.createElement('span');
      span.className = i === 0 ? 'badge badge--accent' : 'badge';
      span.textContent = text;
      badgeRow.appendChild(span);
    });

  if (badgeRow.childElementCount > 0) {
    head.appendChild(badgeRow);
  }

  if (payload.titleNode) {
    const titleEl = document.createElement('h2');
    titleEl.className = 'qshot-title';
    titleEl.innerHTML = payload.titleNode.innerHTML;
    head.appendChild(titleEl);
  } else if (payload.titleHtml) {
    const titleEl = document.createElement('h2');
    titleEl.className = 'qshot-title';
    titleEl.innerHTML = payload.titleHtml;
    head.appendChild(titleEl);
  }

  if (head.childElementCount > 0) {
    sheet.appendChild(head);
  }

  // 2. Question Stem (cloned directly from rendered DOM to keep KaTeX & code blocks intact)
  if (payload.stemNode) {
    const stemBox = document.createElement('div');
    stemBox.className = 'role-card role-card--question qshot-stem-card';
    const stemClone = payload.stemNode.cloneNode(true) as HTMLElement;
    stripInteractiveNoise(stemClone);
    stemBox.appendChild(stemClone);
    sheet.appendChild(stemBox);
  }

  // 3. Errata Notice (if any)
  if (payload.errataNode) {
    const errataClone = payload.errataNode.cloneNode(true) as HTMLElement;
    stripInteractiveNoise(errataClone);
    sheet.appendChild(errataClone);
  }

  // 4. Diagram (if any)
  if (payload.diagramNode && payload.diagramNode.childElementCount > 0) {
    const diagClone = payload.diagramNode.cloneNode(true) as HTMLElement;
    stripInteractiveNoise(diagClone);
    sheet.appendChild(diagClone);
  }

  // 5. Options (MCQ) OR Subjective Answer Box
  if (!payload.isSubjective && payload.options.length > 0) {
    const optList = document.createElement('div');
    optList.className = 'option-list qshot-options';

    for (const opt of payload.options) {
      const row = document.createElement('div');
      row.className = opt.isSelected
        ? 'option-card option-card--selected qshot-option qshot-option--picked'
        : 'option-card qshot-option';

      const bubble = document.createElement('span');
      bubble.className = 'option-card__bubble';
      bubble.textContent = opt.displayKey;
      row.appendChild(bubble);

      const textWrap = document.createElement('span');
      textWrap.className = 'option-card__text';
      if (opt.textNode) {
        const textClone = opt.textNode.cloneNode(true) as HTMLElement;
        stripInteractiveNoise(textClone);
        while (textClone.firstChild) {
          textWrap.appendChild(textClone.firstChild);
        }
      } else if (opt.htmlFallback) {
        textWrap.innerHTML = opt.htmlFallback;
      } else {
        textWrap.textContent = opt.textFallback ?? '';
      }
      row.appendChild(textWrap);

      if (opt.isSelected) {
        const pickedTag = document.createElement('span');
        pickedTag.className = 'qshot-picked-tag';
        pickedTag.textContent = '我的作答';
        row.appendChild(pickedTag);
      }

      optList.appendChild(row);
    }

    sheet.appendChild(optList);
  } else if (payload.isSubjective) {
    const answerBox = document.createElement('div');
    answerBox.className = 'qshot-answer-box';

    const labelRow = document.createElement('div');
    labelRow.className = 'qshot-answer-box__head';
    const label = document.createElement('span');
    label.className = 'qshot-answer-box__label';
    label.textContent = '我的作答';
    labelRow.appendChild(label);
    answerBox.appendChild(labelRow);

    const trimmed = (payload.subjectiveAnswer ?? '').trim();
    if (trimmed) {
      const pre = document.createElement('pre');
      pre.className = 'qshot-answer-box__text';
      pre.textContent = payload.subjectiveAnswer ?? '';
      answerBox.appendChild(pre);
    } else {
      const empty = document.createElement('p');
      empty.className = 'qshot-answer-box__empty';
      empty.textContent = '暂未填写作答';
      answerBox.appendChild(empty);
    }

    sheet.appendChild(answerBox);
  }

  // 6. Clean Footer Summary (My Answer only — zero explanation or standard answer key)
  const footer = document.createElement('div');
  footer.className = 'qshot-footer';

  const myAnsWrap = document.createElement('div');
  myAnsWrap.className = 'qshot-footer__answer';
  const myAnsLbl = document.createElement('span');
  myAnsLbl.className = 'qshot-footer__label';
  myAnsLbl.textContent = '我的作答：';
  const myAnsVal = document.createElement('strong');
  myAnsVal.className = 'qshot-footer__val';
  if (!payload.isSubjective) {
    myAnsVal.textContent =
      payload.selectedLabels.length > 0 ? payload.selectedLabels.join('、') : '暂未作答';
  } else {
    myAnsVal.textContent = (payload.subjectiveAnswer ?? '').trim() ? '已填写' : '暂未填写';
  }
  myAnsWrap.appendChild(myAnsLbl);
  myAnsWrap.appendChild(myAnsVal);

  const brand = document.createElement('span');
  brand.className = 'qshot-footer__brand';
  brand.textContent = '编程竞赛工作台 · 题目与作答截图';

  footer.appendChild(myAnsWrap);
  footer.appendChild(brand);
  sheet.appendChild(footer);

  card.appendChild(sheet);
  host.appendChild(card);

  return { host, card };
}

function waitForImages(root: HTMLElement): Promise<void> {
  const imgs = Array.from(root.querySelectorAll('img'));
  if (imgs.length === 0) return Promise.resolve();
  return Promise.all(
    imgs.map((img) => {
      if (img.complete && img.naturalWidth > 0) return Promise.resolve();
      return new Promise<void>((resolve) => {
        const done = () => resolve();
        img.addEventListener('load', done, { once: true });
        img.addEventListener('error', done, { once: true });
        window.setTimeout(done, 2500);
      });
    }),
  ).then(() => undefined);
}

interface RenderedShotData {
  blob: Blob;
  width: number;
  height: number;
  elapsedMs: number;
}

function renderStageToPng(host: HTMLDivElement, card: HTMLDivElement): Promise<RenderedShotData> {
  const t0 = performance.now();
  return (async () => {
    try {
      document.body.appendChild(host);

      if (document.fonts?.ready) {
        await document.fonts.ready;
      }
      await waitForImages(card);
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
      );

      const [{ domToBlob }, embeddedFontCss] = await Promise.all([
        import('modern-screenshot'),
        buildFastEmbeddedFontCss(card),
      ]);

      const canvasBg =
        getComputedStyle(document.documentElement).getPropertyValue('--color-canvas').trim() ||
        getComputedStyle(document.body).backgroundColor ||
        '#FFF6E6';

      const rect = card.getBoundingClientRect();
      const cssWidth = Math.ceil(rect.width || card.scrollWidth || 760);
      const cssHeight = Math.ceil(rect.height || card.scrollHeight || 400);
      const scale = Math.min(2, Math.max(1.5, window.devicePixelRatio || 2));

      const blob = await domToBlob(card, {
        scale,
        type: 'image/png',
        width: cssWidth,
        height: cssHeight,
        backgroundColor: canvasBg,
        features: {
          removeControlCharacter: true,
          copyScrollbar: false,
        },
        font: embeddedFontCss ? { cssText: embeddedFontCss } : false,
      });

      if (!blob || blob.size === 0) {
        throw new Error('生成的截图为空');
      }
      return {
        blob,
        width: Math.round(cssWidth * scale),
        height: Math.round(cssHeight * scale),
        elapsedMs: Math.round(performance.now() - t0),
      };
    } finally {
      if (host.parentNode) {
        host.parentNode.removeChild(host);
      }
    }
  })();
}

export async function copyPngBlobToClipboard(blob: Blob): Promise<boolean> {
  if (typeof ClipboardItem === 'undefined' || !navigator.clipboard?.write) {
    return false;
  }
  try {
    await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
    return true;
  } catch {
    return false;
  }
}

/**
 * Captures the question stem, options (if MCQ), diagrams, and user's current answer
 * — strictly excluding any answer keys or explanations — and copies the PNG directly
 * to the system clipboard so the user can paste it immediately anywhere.
 */
export async function copyQuestionScreenshotToClipboard(
  payload: QuestionShotPayload,
): Promise<QuestionShotResult> {
  const filename = `${sanitizeFilename(payload.filenameBase)}.png`;
  // Clone synchronously inside the click handler so rapid navigation never captures a stale DOM
  const { host, card } = buildCaptureStage(payload);
  const renderedPromise = renderStageToPng(host, card);
  const blobPromise = renderedPromise.then((r) => r.blob);

  // Prevent unhandled rejection warnings if ClipboardItem rejects before blobPromise settles
  blobPromise.catch(() => undefined);

  if (typeof ClipboardItem !== 'undefined' && navigator.clipboard?.write) {
    try {
      // Pass Promise<Blob> directly within the user gesture (required by Safari & safest in Chromium)
      await navigator.clipboard.write([
        new ClipboardItem({ 'image/png': blobPromise }),
      ]);
      const data = await renderedPromise;
      return {
        ok: true,
        mode: 'clipboard',
        blob: data.blob,
        previewUrl: URL.createObjectURL(data.blob),
        filename,
        width: data.width,
        height: data.height,
        sizeBytes: data.blob.size,
        elapsedMs: data.elapsedMs,
      };
    } catch {
      try {
        const data = await renderedPromise;
        await navigator.clipboard.write([
          new ClipboardItem({ 'image/png': data.blob }),
        ]);
        return {
          ok: true,
          mode: 'clipboard',
          blob: data.blob,
          previewUrl: URL.createObjectURL(data.blob),
          filename,
          width: data.width,
          height: data.height,
          sizeBytes: data.blob.size,
          elapsedMs: data.elapsedMs,
        };
      } catch (err2) {
        try {
          const data = await renderedPromise;
          triggerPngDownload(data.blob, filename);
          return {
            ok: true,
            mode: 'download',
            blob: data.blob,
            previewUrl: URL.createObjectURL(data.blob),
            filename,
            width: data.width,
            height: data.height,
            sizeBytes: data.blob.size,
            elapsedMs: data.elapsedMs,
            error: err2 instanceof Error ? err2.message : String(err2),
          };
        } catch (renderErr) {
          return {
            ok: false,
            mode: 'download',
            error: renderErr instanceof Error ? renderErr.message : String(renderErr),
          };
        }
      }
    }
  }

  try {
    const data = await renderedPromise;
    triggerPngDownload(data.blob, filename);
    return {
      ok: true,
      mode: 'download',
      blob: data.blob,
      previewUrl: URL.createObjectURL(data.blob),
      filename,
      width: data.width,
      height: data.height,
      sizeBytes: data.blob.size,
      elapsedMs: data.elapsedMs,
    };
  } catch (err) {
    return {
      ok: false,
      mode: 'download',
      error: err instanceof Error ? err.message : String(err),
    };
  }
}
