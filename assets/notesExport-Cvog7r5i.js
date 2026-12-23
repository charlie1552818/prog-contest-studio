import{s as p}from"./markdownPlain-DoPawjk4.js";function z({chapters:l,cards:r,problems:h,userState:n,wrongQuestions:o}){const k=new Date().toISOString().slice(0,10);let d=0,f=0;const g=["# 广工编程竞赛工作台 · 个人备赛笔记与错题汇编","",`> 导出自「编程竞赛工作台」 · 日期：${k}`,""];for(const m of l){const w=`赛道 ${m.num} · ${m.title}`,y=r.filter(t=>t.chapterId===m.id),B=h.filter(t=>t.chapterId===m.id),$=o.filter(t=>t.chapterId===m.id),i=[];for(const t of y){const c=[];t.anchors.forEach((s,a)=>{const e=`${t.id}-a-${a}`,x=!!n.checkedIds[e],b=(n.customNotes[e]??"").trim();x&&(f+=1),b&&(d+=1),(x||b)&&c.push(`- [${x?"x":" "}] **${p(s.marginNote)}**（${s.docFile} · ${s.page}）${b?`
  - 个人笔记：${b}`:""}`)}),c.length>0&&i.push(`### 考点卡：${p(t.title)}`,...c,"")}const u=[];for(const t of B){const c=!!n.solvedProblems[t.id],s=(n.problemDrafts[t.id]??"").trim(),a=t.annotationBundle.map(e=>({label:e.note,checked:!!n.checkedIds[e.id],custom:(n.customNotes[e.id]??"").trim()})).filter(e=>e.checked||e.custom);c&&(f+=1),a.forEach(e=>{e.custom&&(d+=1)}),s&&(d+=1),(c||s||a.length>0)&&(u.push(`- [${c?"x":" "}] **${t.sourceBadge} · ${p(t.title)}**`),s&&u.push(`  - 作答草稿：${s}`),a.forEach(e=>{u.push(`  - ${e.checked?"✓ ":""}${p(e.label)}${e.custom?` — 笔记：${e.custom}`:""}`)}))}u.length>0&&i.push("### 真题精讲记录",...u,""),$.length>0&&(i.push(`### 错题本待消灭（${$.length} 题）`),$.forEach((t,c)=>{var e;const s=p(t.stemMarkdown).slice(0,140),a=((e=t.answerKeys)==null?void 0:e.join(""))||"见解析";i.push(`${c+1}. **[${t.sourceLabel??t.id} · ${t.type}]** ${s}`),i.push(`   - 参考答案：\`${a}\``),t.answerMarkdown&&i.push(`   - 解析要点：${p(t.answerMarkdown).slice(0,180)}`)}),i.push("")),i.length>0&&g.push(`## ${w}`,"",...i)}return d===0&&f===0&&o.length===0?g.push("暂无已填写的个人笔记、打卡掌握记录或错题。","","提示：在「考点精读」中勾选掌握或填写个人笔记，或在「在线刷题」中记录错题后，再次点击导出即可自动按章汇总。"):g.splice(3,0,`- 汇总统计：已打卡/掌握 **${f}** 项 · 个人笔记 **${d}** 条 · 当前错题 **${o.length}** 题`,""),{markdown:g.join(`
`),stats:{notes:d,mastered:f,wrongs:o.length}}}function C(l,r){const h=new Blob([r],{type:"text/markdown;charset=utf-8"}),n=URL.createObjectURL(h),o=document.createElement("a");o.href=n,o.download=l,o.click(),URL.revokeObjectURL(n)}function F(l){const r=o=>o.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),h=l.split(`
`).map(o=>o.startsWith("# ")?`<h1>${r(o.slice(2))}</h1>`:o.startsWith("## ")?`<h2>${r(o.slice(3))}</h2>`:o.startsWith("### ")?`<h3>${r(o.slice(4))}</h3>`:o.startsWith("> ")?`<blockquote>${r(o.slice(2))}</blockquote>`:o.trim()?`<p>${r(o).replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/`([^`]+)`/g,"<code>$1</code>")}</p>`:"").join(`
`),n=window.open("","_blank");n&&(n.document.write(`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<title>个人复习笔记与错题汇编 · 打印版</title>
<style>
  @page { size: A4 portrait; margin: 14mm; }
  body { font-family: "PingFang SC", "Microsoft YaHei", sans-serif; color: #1B1A17; line-height: 1.65; max-width: 780px; margin: 0 auto; padding: 16px; }
  h1 { font-size: 18pt; border-bottom: 2px solid #1B1A17; padding-bottom: 6px; margin-bottom: 10px; }
  h2 { font-size: 13pt; border-bottom: 1px solid #999; padding-bottom: 3px; margin-top: 18px; page-break-after: avoid; }
  h3 { font-size: 10.5pt; margin-top: 12px; margin-bottom: 4px; }
  p { margin: 4px 0; font-size: 9.5pt; }
  blockquote { margin: 6px 0 12px; padding: 6px 10px; border-left: 3px solid #1B1A17; background: #F5F2EB; font-size: 9pt; }
  code { font-family: Consolas, monospace; background: #EFECE4; padding: 1px 4px; font-size: 9pt; }
  .bar { display: flex; justify-content: flex-end; gap: 8px; margin-bottom: 14px; }
  .bar button { padding: 6px 14px; border: 1px solid #1B1A17; background: #1B1A17; color: #fff; cursor: pointer; font-size: 13px; }
  @media print { .bar { display: none; } body { padding: 0; } }
</style>
</head>
<body>
  <div class="bar"><button onclick="window.print()">打印 / 另存为 PDF</button></div>
  ${h}
</body>
</html>`),n.document.close())}export{z as buildPersonalNotesMarkdown,C as downloadMarkdownFile,F as openPrintableNotesWindow};
