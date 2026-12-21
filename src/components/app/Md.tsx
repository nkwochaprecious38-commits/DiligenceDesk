import { Fragment } from 'react';
// Minimal, safe markdown renderer (headings, lists, bold/italic, inline code). Output is React text nodes only — no HTML injection.
function inline(s: string) {
  const parts = s.split(/(\*\*[^*]+\*\*|_[^_]+_|`[^`]+`|\[\d+\])/g);
  return parts.map((p, i) => p.startsWith('**') ? <strong key={i}>{p.slice(2, -2)}</strong> : p.startsWith('_') && p.endsWith('_') && p.length > 2 ? <em key={i}>{p.slice(1, -1)}</em> : p.startsWith('`') ? <code key={i} className="rounded bg-white/10 px-1">{p.slice(1, -1)}</code> : /^\[\d+\]$/.test(p) ? <sup key={i} className="text-[#8ea1ff]">{p}</sup> : <Fragment key={i}>{p}</Fragment>);
}
export function Md({ text }: { text: string }) {
  const out: React.ReactNode[] = []; let list: string[] = [];
  const flush = (k: number) => { if (list.length) { out.push(<ul key={`l${k}`}>{list.map((l, i) => <li key={i}>{inline(l)}</li>)}</ul>); list = []; } };
  text.split('\n').forEach((line, i) => {
    const t = line.trim();
    if (/^[-*•]\s+/.test(t)) { list.push(t.replace(/^[-*•]\s+/, '')); return; }
    flush(i);
    if (!t) return;
    if (/^#{1,4}\s/.test(t)) out.push(<h3 key={i}>{inline(t.replace(/^#{1,4}\s/, ''))}</h3>); else out.push(<p key={i}>{inline(t)}</p>);
  });
  flush(9999);
  return <div className="prose-ai text-[.95rem] leading-relaxed">{out}</div>;
}
